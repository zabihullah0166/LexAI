from sqlalchemy import Column, String, Integer, JSON, DateTime
from sqlalchemy.sql import func
from models.database import Base
import uuid

class Job(Base):
    __tablename__ = "jobs"

    id          = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    status      = Column(String, default="queued")   # queued|processing|complete|failed
    document_name = Column(String)
    risk_score  = Column(Integer, nullable=True)
    clauses     = Column(JSON, nullable=True)
    summary     = Column(String, nullable=True)
    recommendations = Column(JSON, nullable=True)
    metadata_   = Column(JSON, nullable=True)
    error       = Column(String, nullable=True)
    created_at  = Column(DateTime, server_default=func.now())