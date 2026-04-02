"""
Pydantic schemas for the Kill Chain IDS pipeline.
Defines data models for every stage: ingestion → timeline.
"""

from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


# ── Stage 2: Normalized Log ──────────────────────────────────────────

class NormalizedLog(BaseModel):
    """Unified log format after normalization from any CSV type."""
    timestamp: datetime
    source: str = ""
    user: str = ""
    ip: str = ""
    action: str = ""
    resource: Optional[str] = None
    details: str = ""
    raw: str = ""


# ── Stage 3: Entity Profile (baseline) ──────────────────────────────

class EntityProfile(BaseModel):
    """Behavioral baseline for a user or IP."""
    entity: str
    baseline_hours: List[int] = Field(default_factory=lambda: list(range(8, 19)))
    avg_db_queries: float = 5.0
    avg_login_count: float = 3.0
    last_updated: Optional[datetime] = None


# ── Stage 6: Behavior Summary ───────────────────────────────────────

class BehaviorSummary(BaseModel):
    """Merged profiling + rule engine output for one entity."""
    entity: str
    timestamp: datetime
    tags: List[str] = Field(default_factory=list)
    description: str = ""
    events: List[NormalizedLog] = Field(default_factory=list)


# ── Stage 9: Similarity Result ──────────────────────────────────────

class SimilarityResult(BaseModel):
    """Result from Milvus nearest-neighbor search."""
    matched_id: int = 0
    score: float = 0.0
    matched_tags: List[str] = Field(default_factory=list)
    label: str = ""  # "known_pattern" | "anomaly" | "novel"


# ── Stage 12: Timeline Entry ────────────────────────────────────────

class TimelineEntry(BaseModel):
    """One step in the attack timeline."""
    step: int
    time: str
    stage: str
    action: str = ""
    description: str = ""
    entity: str = ""
    tags: List[str] = Field(default_factory=list)


# ── API Response Models ─────────────────────────────────────────────

class EntityResult(BaseModel):
    """Analysis result for one entity."""
    entity: str
    tags: List[str] = Field(default_factory=list)
    description: str = ""
    similarity: Optional[SimilarityResult] = None
    timeline: List[TimelineEntry] = Field(default_factory=list)


class AnalysisResponse(BaseModel):
    """Full pipeline response."""
    total_logs: int = 0
    entities_analyzed: int = 0
    flagged_entities: int = 0
    entity_results: List[EntityResult] = Field(default_factory=list)
    global_timeline: List[TimelineEntry] = Field(default_factory=list)
