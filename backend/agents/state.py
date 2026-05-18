from typing import TypedDict, List, Optional, Annotated
import operator

class ClauseResult(TypedDict):
    id: str
    title: str
    section: str
    page: int
    original_text: str
    risk_level: str
    risk_score: int
    explanation: str
    recommendation: str

class AnalysisState(TypedDict):
    document_bytes: bytes
    document_text: str
    document_name: str
    options: dict
    clauses: List[dict]
    risk_score: Optional[int]
    summary: Optional[str]
    recommendations: List[str]
    agent_events: Annotated[List[dict], operator.add]