import json
from langchain_groq import ChatGroq
from langchain_core.output_parsers import StrOutputParser
from agents.state import AnalysisState
from agents.prompts.templates import RISK_SCORING_PROMPT

from config import settings

async def run(state: AnalysisState) -> dict:
    llm = ChatGroq(model=settings.default_model, temperature=0)
    chain = RISK_SCORING_PROMPT | llm | StrOutputParser()

    raw = await chain.ainvoke({"clauses_json": json.dumps(state["clauses"], indent=2)})
    raw = raw.strip().removeprefix("```json").removeprefix("```").removesuffix("```")
    scored_clauses = json.loads(raw)

    # Compute overall risk score as weighted average
    if scored_clauses:
        overall = int(sum(c.get("risk_score", 0) for c in scored_clauses) / len(scored_clauses))
    else:
        overall = 0

    return {
        "clauses": scored_clauses,
        "risk_score": overall,
        "agent_events": [{"agent": "risk_scorer", "status": "done",
                          "meta": f"Overall risk: {overall}/100"}]
    }