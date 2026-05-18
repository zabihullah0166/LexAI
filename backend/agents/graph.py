import os
from langgraph.graph import StateGraph, END
from agents.state import AnalysisState
from agents.nodes import parser, clause_extractor, risk_scorer, summary_writer
from config import settings

# Set LangSmith env vars from config
if settings.langsmith_api_key:
    os.environ["LANGCHAIN_API_KEY"] = settings.langsmith_api_key
os.environ["LANGCHAIN_TRACING_V2"] = settings.langchain_tracing_v2
os.environ["LANGCHAIN_PROJECT"] = settings.langchain_project
if settings.groq_api_key:
    os.environ["OPENAI_API_KEY"] = settings.groq_api_key
    os.environ["GROQ_API_KEY"] = settings.groq_api_key

def should_write_summary(state: AnalysisState) -> str:
    return "write_summary" if state["options"].get("summary", True) else END

def build_graph():
    graph = StateGraph(AnalysisState)

    graph.add_node("parse",            parser.run)
    graph.add_node("extract_clauses",  clause_extractor.run)
    graph.add_node("score_risks",      risk_scorer.run)
    graph.add_node("write_summary",    summary_writer.run)

    graph.set_entry_point("parse")
    graph.add_edge("parse",           "extract_clauses")
    graph.add_edge("extract_clauses", "score_risks")
    graph.add_conditional_edges("score_risks", should_write_summary)
    graph.add_edge("write_summary",   END)

    return graph.compile()

analysis_graph = build_graph()