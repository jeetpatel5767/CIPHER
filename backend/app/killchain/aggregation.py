"""
Stage 6: Behavior Aggregation
Merges profiling tags and rule alerts into a structured BehaviorSummary
with a human-readable natural-language description.
"""

from datetime import datetime
from typing import List, Dict
from app.killchain.schemas import NormalizedLog, BehaviorSummary


# ── Tag → Human-readable phrase mapping ──────────────────────────────

PHRASE_MAP: Dict[str, str] = {
    # Profiling tags
    "unusual_time": "logged in at an unusual time",
    "high_db_usage": "accessed the database heavily",
    "excessive_login_attempts": "made an excessive number of login attempts",
    "destructive_db_operations": "executed destructive database operations (DROP/DELETE)",
    "rapid_activity_burst": "generated a rapid burst of activity",
    # Rule alerts
    "multiple_failed_logins": "performed multiple failed login attempts",
    "login_after_brute_force": "successfully logged in after prior brute-force attempts",
    "privilege_escalation": "escalated privileges (admin creation/modification)",
    "data_exfiltration": "transferred a large amount of data externally",
    "suspicious_command": "executed suspicious system commands",
    "offhours_privilege_access": "accessed privileged resources during off-hours",
}


def aggregate_signals(
    entity: str,
    events: List[NormalizedLog],
    profiling_tags: List[str],
    rule_alerts: List[str],
) -> BehaviorSummary:
    """
    Combine profiling tags and rule alerts for one entity into
    a BehaviorSummary with natural-language description.
    """
    # Merge unique tags
    all_tags = list(set(profiling_tags + rule_alerts))

    # Build description
    phrases = [PHRASE_MAP.get(tag, tag) for tag in all_tags]
    if phrases:
        description = f"{entity} " + ", ".join(phrases) + "."
    else:
        description = f"{entity} exhibited normal behavior; no anomalies detected."

    # Use the last event's timestamp as the summary time
    last_time = max(e.timestamp for e in events) if events else datetime.now()

    return BehaviorSummary(
        entity=entity,
        timestamp=last_time,
        tags=all_tags,
        description=description,
        events=events,
    )


def aggregate_all(
    grouped_events: Dict[str, List[NormalizedLog]],
    profiling_results: Dict[str, List[str]],
    rule_results: Dict[str, List[str]],
) -> List[BehaviorSummary]:
    """
    Aggregate signals for all entities.
    Returns a list of BehaviorSummary objects.
    """
    summaries = []
    for entity, events in grouped_events.items():
        prof_tags = profiling_results.get(entity, [])
        rule_tags = rule_results.get(entity, [])
        summary = aggregate_signals(entity, events, prof_tags, rule_tags)
        summaries.append(summary)
    return summaries
