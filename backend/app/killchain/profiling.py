"""
Stage 4: Behavior Profiling
Compares each entity's current activity against a behavioral baseline
to detect deviations (UEBA-style).
"""

from typing import List, Dict
from app.killchain.schemas import NormalizedLog, EntityProfile


# Default baselines (used when no historical profile exists)
DEFAULT_PROFILE = EntityProfile(
    entity="default",
    baseline_hours=list(range(8, 19)),  # 8 AM to 6 PM
    avg_db_queries=5.0,
    avg_login_count=3.0,
)


def profile_entity(
    entity: str,
    events: List[NormalizedLog],
    baseline: EntityProfile = None,
) -> List[str]:
    """
    Analyze an entity's events against baseline behavior.
    Returns a list of anomaly tags.
    """
    if baseline is None:
        baseline = DEFAULT_PROFILE

    tags: List[str] = []

    # ── Check 1: Unusual login hours ─────────────────────────────
    login_events = [e for e in events if e.action in ("login_success", "login_failed")]
    for ev in login_events:
        hour = ev.timestamp.hour
        if hour not in baseline.baseline_hours:
            tags.append("unusual_time")
            break  # One tag is enough

    # ── Check 2: Excessive DB queries ────────────────────────────
    db_count = sum(1 for e in events if e.action in ("db_query", "db_destructive"))
    if db_count > baseline.avg_db_queries * 3:
        tags.append("high_db_usage")

    # ── Check 3: Excessive login attempts ────────────────────────
    failed_logins = sum(1 for e in events if e.action == "login_failed")
    if failed_logins > baseline.avg_login_count * 2:
        tags.append("excessive_login_attempts")

    # ── Check 4: Destructive DB operations ───────────────────────
    destructive_count = sum(1 for e in events if e.action == "db_destructive")
    if destructive_count > 0:
        tags.append("destructive_db_operations")

    # ── Check 5: Rapid burst of activity ─────────────────────────
    if len(events) >= 2:
        time_span = (events[-1].timestamp - events[0].timestamp).total_seconds()
        if time_span > 0 and len(events) / time_span > 0.5:  # >1 event per 2 seconds
            tags.append("rapid_activity_burst")

    return tags


def profile_all_entities(
    grouped_events: Dict[str, List[NormalizedLog]],
    baselines: Dict[str, EntityProfile] = None,
) -> Dict[str, List[str]]:
    """
    Profile all entities. Returns {entity: [tags]}.
    """
    if baselines is None:
        baselines = {}

    results = {}
    for entity, events in grouped_events.items():
        baseline = baselines.get(entity, DEFAULT_PROFILE)
        results[entity] = profile_entity(entity, events, baseline)

    return results
