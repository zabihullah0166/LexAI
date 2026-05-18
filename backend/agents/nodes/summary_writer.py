import json
from langchain_groq import ChatGroq
from langchain_core.output_parsers import StrOutputParser
from agents.state import AnalysisState
from agents.prompts.templates import SUMMARY_PROMPT

from config import settings

async def run(state: AnalysisState) -> dict:
    llm = ChatGroq(model=settings.default_model, temperature=0.3)
    chain = SUMMARY_PROMPT | llm | StrOutputParser()

    # Build top recommendations from high-risk clauses
    high_risk = [c for c in state["clauses"] if c.get("risk_level") == "high"]
    recommendations = [c["recommendation"] for c in high_risk if c.get("recommendation")]

    summary = await chain.ainvoke({
        "document_name": state["document_name"],
        "risk_score": state["risk_score"],
        "clauses_json": json.dumps(state["clauses"][:8], indent=2)  # top 8 to stay in context
    })

    return {
        "summary": summary,
        "recommendations": recommendations,
        "agent_events": [{"agent": "summary_writer", "status": "done", "meta": "Summary complete"}]
    }