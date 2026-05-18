from pydantic import BaseModel
from typing import List, Optional

class AnalyzeResponse(BaseModel):
    job_id: str
    status: str

class ClauseOut(BaseModel):
    id: str
    title: str
    section: str
    page: int
    original_text: str
    risk_level: str
    risk_score: int
    explanation: str
    recommendation: str

class ResultOut(BaseModel):
    job_id: str
    status: str
    document_name: Optional[str]
    risk_score: Optional[int]
    clauses: Optional[List[ClauseOut]]
    summary: Optional[str]
    recommendations: Optional[List[str]]
    metadata: Optional[dict]
    error: Optional[str]