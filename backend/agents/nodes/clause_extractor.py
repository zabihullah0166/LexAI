import json
from langchain_groq import ChatGroq
from langchain_core.output_parsers import StrOutputParser
from agents.state import AnalysisState
from agents.prompts.templates import CLAUSE_EXTRACTION_PROMPT

from config import settings

async def run(state: AnalysisState) -> dict:
    llm = ChatGroq(model=settings.default_model, temperature=0)
    chain = CLAUSE_EXTRACTION_PROMPT | llm | StrOutputParser()

    raw = await chain.ainvoke({"document_text": state["document_text"]})

    # Clean response and parse JSON safely
    raw = raw.strip().removeprefix("```json").removeprefix("```").removesuffix("```")
    clauses_raw = json.loads(raw)

    clauses = [
        {
            "id": f"clause_{i:03d}",
            "title": c.get("title", "Untitled"),
            "section": c.get("section", ""),
            "page": c.get("page", 0),
            "original_text": c.get("text", ""),
            "risk_level": "",
            "risk_score": 0,
            "explanation": "",
            "recommendation": ""
        }
        for i, c in enumerate(clauses_raw)
    ]

    return {
        "clauses": clauses,
        "agent_events": [{"agent": "clause_extractor", "status": "done",
                          "meta": f"{len(clauses)} clauses extracted"}]
    }