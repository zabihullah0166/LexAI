from langchain_core.prompts import ChatPromptTemplate

CLAUSE_EXTRACTION_PROMPT = ChatPromptTemplate.from_messages([
    ("system", """You are a legal clause extraction specialist.
Extract all significant clauses from the provided legal document.

Return a JSON array. Each item must have:
- title: clause name (e.g. "Limitation of Liability")
- section: section number (e.g. "§ 8.2") or empty string
- page: estimated page number as integer or 0
- text: the verbatim clause text

Focus on: liability, IP ownership, non-compete, confidentiality, 
termination, payment terms, indemnification, governing law, dispute resolution.

Return ONLY valid JSON. No explanation, no markdown fences."""),
    ("human", "Document:\n\n{document_text}")
])

RISK_SCORING_PROMPT = ChatPromptTemplate.from_messages([
    ("system", """You are a legal risk assessment specialist.
Score each clause for risk.

For each clause, add:
- risk_level: "high" | "medium" | "low"
- risk_score: integer 0-100 (100 = extreme risk)
- explanation: 2-3 sentences explaining the risk
- recommendation: specific, actionable negotiation advice

Base scoring on: deviation from market standard, one-sidedness, 
vagueness, and potential financial or operational impact.

Return the SAME array with these fields added. ONLY valid JSON."""),
    ("human", "Clauses:\n\n{clauses_json}")
])

SUMMARY_PROMPT = ChatPromptTemplate.from_messages([
    ("system", """You are a legal analyst writing for a non-lawyer executive.
Write a concise executive summary of this contract analysis.

Include:
1. Overall risk assessment (1-2 sentences)
2. The 2-3 most critical issues
3. Whether to sign, negotiate, or reject

Keep it under 150 words. Plain English only. No legal jargon."""),
    ("human", "Document: {document_name}\nRisk score: {risk_score}/100\nClauses: {clauses_json}")
])