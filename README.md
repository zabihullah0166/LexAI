# ContractLens

ContractLens is a multi-agent legal document analyzer for contracts and agreements. Upload a PDF, DOCX, or TXT file, and ContractLens extracts key clauses, scores clause-level risk, writes a plain-English executive summary, and stores the analysis history for review in a dashboard.

> This project is an AI-assisted legal analysis tool. It is not a replacement for qualified legal advice.

## Features

- Upload legal documents in PDF, DOCX, or TXT format
- Extract important clauses such as liability, IP ownership, confidentiality, payment terms, termination, indemnification, governing law, and dispute resolution
- Score each clause from 0 to 100 with risk level, explanation, and negotiation recommendation
- Generate a plain-English summary for business users
- Track recent analyses in a dashboard
- Poll background analysis jobs and display agent pipeline progress
- Store analysis jobs in SQLite
- Optional LangSmith tracing support

## Tech Stack

**Frontend**

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- TanStack Query
- Zustand
- Framer Motion
- Radix UI
- Lucide React

**Backend**

- FastAPI
- SQLAlchemy async ORM
- SQLite with `aiosqlite`
- LangGraph
- LangChain
- Groq LLM integration
- PyMuPDF for PDF parsing
- python-docx for DOCX parsing

## Project Structure

```text
ContractLens/
|-- backend/
|   |-- agents/              # LangGraph state, graph, prompts, and agent nodes
|   |-- api/routes/          # FastAPI routes
|   |-- models/              # SQLAlchemy models and database setup
|   |-- schemas/             # Pydantic response schemas
|   |-- main.py              # FastAPI app entry point
|   `-- requirements.txt     # Backend dependencies
|-- frontend/
|   |-- app/                 # Next.js app routes
|   |-- components/          # UI, dashboard, analyze, and results components
|   |-- lib/                 # API client, query hooks, utilities
|   |-- stores/              # Zustand UI stores
|   `-- package.json         # Frontend dependencies and scripts
|-- sample_legal_contract.pdf
|-- Example-Partnership-Agreement-2.pdf
`-- README.md
```

## Prerequisites

- Python 3.10+
- Node.js 18+
- npm
- A Groq API key

## Environment Variables

Create a `.env` file inside `backend/`:

```env
GROQ_API_KEY=your_groq_api_key
DEFAULT_MODEL=llama-3.1-8b-instant
DATABASE_URL=sqlite+aiosqlite:///./ContractLens.db

# Optional LangSmith tracing
LANGSMITH_API_KEY=your_langsmith_api_key
LANGCHAIN_PROJECT=ContractLens-dev
LANGCHAIN_TRACING_V2=true
```

Create `frontend/.env.local` if your backend API is not running on the default URL:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ContractLens.git
cd ContractLens
```

### 2. Set up the backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at:

```text
http://localhost:8000
```

Health check:

```text
GET http://localhost:8000/health
```

### 3. Set up the frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The app will be available at:

```text
http://localhost:3000
```

## How It Works

ContractLens runs uploaded documents through a LangGraph pipeline:

1. **Parser** extracts text from PDF, DOCX, or TXT files.
2. **Clause Extraction Agent** identifies significant legal clauses and returns structured JSON.
3. **Risk Scoring Agent** scores each clause and adds explanations plus negotiation recommendations.
4. **Summary Writer Agent** creates a short executive summary and highlights top recommendations.

The backend creates an analysis job immediately, runs the pipeline in the background, and stores the completed result in SQLite. The frontend polls the job status until the report is ready.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | API health check |
| `POST` | `/api/v1/analyze` | Upload a document and start analysis |
| `GET` | `/api/v1/analyze/{job_id}/status` | Poll analysis job status |
| `GET` | `/api/v1/results/{job_id}` | Fetch completed analysis report |
| `GET` | `/api/v1/documents` | List recent analysis jobs |

## Supported Files

- PDF
- DOCX
- TXT

The frontend accepts files up to 50 MB. The backend currently validates by file extension.

## Useful Commands

Frontend:

```bash
cd frontend
npm run dev
npm run build
npm run lint
```

Backend:

```bash
cd backend
uvicorn main:app --reload
```

## Notes for Deployment

- Update CORS origins in `backend/main.py` for your production frontend domain.
- Set `NEXT_PUBLIC_API_URL` in the frontend deployment environment.
- Use a production database instead of the local SQLite file for hosted deployments.
- Keep API keys and `.env` files out of version control.
- Add server-side report export if you want the current PDF export UI to generate downloadable files in production.

## License

Add your preferred license before publishing this repository.
