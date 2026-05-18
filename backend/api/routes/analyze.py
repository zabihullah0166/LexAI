import time
import asyncio
from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
import json

from models.database import get_db
from models.job import Job
from schemas.analyze import AnalyzeResponse, ResultOut
from agents.graph import analysis_graph

router = APIRouter()

@router.post("/analyze", response_model=AnalyzeResponse)
async def create_analysis(
    file: UploadFile = File(...),
    options: str = Form(default='{"clause_extraction":true,"risk_scoring":true,"summary":true}'),
    db: AsyncSession = Depends(get_db)
):
    # Validate file type
    if not file.filename.endswith((".pdf", ".docx", ".txt")):
        raise HTTPException(400, "Only PDF, DOCX, and TXT files are supported")

    content = await file.read()
    parsed_options = json.loads(options)

    # Create job record
    job = Job(status="processing", document_name=file.filename)
    db.add(job)
    await db.commit()
    await db.refresh(job)

    # Run agents synchronously in background task
    asyncio.create_task(run_analysis(job.id, content, file.filename, parsed_options))

    return AnalyzeResponse(job_id=job.id, status="processing")


async def run_analysis(job_id: str, content: bytes, filename: str, options: dict):
    """Background task: runs the LangGraph pipeline and saves results."""
    from models.database import AsyncSessionLocal
    
    start = time.time()
    initial_state = {
        "document_bytes": content,
        "document_name": filename,
        "options": options,
        "clauses": [],
        "risk_score": None,
        "summary": None,
        "recommendations": [],
        "agent_events": []
    }

    try:
        result = await analysis_graph.ainvoke(initial_state)
        latency_ms = int((time.time() - start) * 1000)

        async with AsyncSessionLocal() as db:
            job = await db.get(Job, job_id)
            job.status = "complete"
            job.risk_score = result.get("risk_score")
            job.clauses = result.get("clauses", [])
            job.summary = result.get("summary")
            job.recommendations = result.get("recommendations", [])
            job.metadata_ = {
                "latency_ms": latency_ms,
                "total_clauses": len(result.get("clauses", [])),
                "agent_events": result.get("agent_events", [])
            }
            await db.commit()

    except Exception as e:
        import traceback
        traceback.print_exc()
        async with AsyncSessionLocal() as db:
            job = await db.get(Job, job_id)
            job.status = "failed"
            job.error = str(e)
            await db.commit()


@router.get("/results/{job_id}", response_model=ResultOut)
async def get_result(job_id: str, db: AsyncSession = Depends(get_db)):
    job = await db.get(Job, job_id)
    if not job:
        raise HTTPException(404, "Job not found")

    return ResultOut(
        job_id=job.id,
        status=job.status,
        document_name=job.document_name,
        risk_score=job.risk_score,
        clauses=job.clauses,
        summary=job.summary,
        recommendations=job.recommendations,
        metadata=job.metadata_,
        error=job.error
    )


@router.get("/analyze/{job_id}/status")
async def get_status(job_id: str, db: AsyncSession = Depends(get_db)):
    """Simple polling endpoint — frontend polls every 2s until complete."""
    job = await db.get(Job, job_id)
    if not job:
        raise HTTPException(404, "Job not found")
    return {"job_id": job.id, "status": job.status}


@router.get("/documents")
async def list_documents(
    skip: int = 0,
    limit: int = 50,
    db: AsyncSession = Depends(get_db),
):
    """Paginated history of analysis jobs for dashboard."""
    total = (await db.execute(select(func.count()).select_from(Job))).scalar_one()
    result = await db.execute(
        select(Job).order_by(Job.created_at.desc()).offset(skip).limit(limit)
    )
    jobs = result.scalars().all()
    return {
        "items": [
            {
                "job_id": j.id,
                "document_name": j.document_name,
                "status": j.status,
                "risk_score": j.risk_score,
                "created_at": j.created_at.isoformat() if j.created_at else None,
            }
            for j in jobs
        ],
        "total": total,
        "skip": skip,
        "limit": limit,
    }