import fitz   # PyMuPDF
import io
from agents.state import AnalysisState

async def run(state: AnalysisState) -> dict:
    """Extract text from document bytes stored in state."""
    doc_bytes = state.get("document_bytes", b"")
    document_name = state.get("document_name", "")

    if document_name.endswith(".pdf"):
        doc = fitz.open(stream=doc_bytes, filetype="pdf")
        text = "\n\n".join(page.get_text() for page in doc)
    elif document_name.endswith(".docx"):
        from docx import Document
        doc = Document(io.BytesIO(doc_bytes))
        text = "\n\n".join(p.text for p in doc.paragraphs if p.text.strip())
    else:
        text = doc_bytes.decode("utf-8", errors="ignore")

    # Truncate to ~12k tokens to stay within context limits
    text = text[:48000]

    return {
        "document_text": text,
        "agent_events": [{"agent": "parser", "status": "done",
                          "meta": f"Extracted {len(text)} characters"}]
    }