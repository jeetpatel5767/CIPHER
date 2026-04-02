"""
Stage 3: Entity Grouping
Groups normalized log events by entity (user or IP) for per-entity analysis.
"""

from typing import List, Dict
from app.killchain.schemas import NormalizedLog


def group_by_entity(logs: List[NormalizedLog]) -> Dict[str, List[NormalizedLog]]:
    """
    Group normalized logs by entity.
    Entity = user if available, else IP, else 'unknown'.
    Events within each group are sorted by timestamp.
    """
    grouped: Dict[str, List[NormalizedLog]] = {}

    for log in logs:
        key = log.user or log.ip or "unknown"
        key = key.strip().lower()
        if key:
            grouped.setdefault(key, []).append(log)

    # Sort each group by timestamp
    for entity in grouped:
        grouped[entity].sort(key=lambda e: e.timestamp)

    return grouped
