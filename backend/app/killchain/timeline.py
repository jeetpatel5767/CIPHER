"""
Stage 12: Timeline Builder
Sorts correlated event chains into an ordered, annotated timeline.
"""

from typing import List, Dict
from app.killchain.schemas import NormalizedLog, TimelineEntry
from app.killchain.mapping import map_action_to_stage, get_stage_color


def build_timeline_from_chain(
    chain: List[NormalizedLog],
    entity: str = "",
) -> List[TimelineEntry]:
    """
    Convert a single event chain into an ordered timeline.
    Each event becomes a TimelineEntry with MITRE stage annotation.
    """
    # Sort by timestamp
    sorted_chain = sorted(chain, key=lambda e: e.timestamp)
    timeline = []

    for idx, ev in enumerate(sorted_chain, start=1):
        stage = map_action_to_stage(ev.action)

        # Build a concise description
        desc_parts = []
        if ev.action:
            desc_parts.append(ev.action.replace("_", " ").title())
        if ev.resource:
            desc_parts.append(f"→ {ev.resource}")
        if ev.ip:
            desc_parts.append(f"from {ev.ip}")
        description = " ".join(desc_parts) if desc_parts else ev.details or "Unknown event"

        timeline.append(TimelineEntry(
            step=idx,
            time=ev.timestamp.isoformat(),
            stage=stage,
            action=ev.action,
            description=description,
            entity=entity or ev.user or ev.ip or "unknown",
            tags=[],
        ))

    return timeline


def build_global_timeline(
    chains_by_entity: Dict[str, List[List[NormalizedLog]]],
) -> List[TimelineEntry]:
    """
    Build a single global timeline from all entities' chains.
    Merges all chains, sorts globally by time, and re-numbers steps.
    """
    all_entries: List[TimelineEntry] = []

    for entity, chains in chains_by_entity.items():
        for chain in chains:
            entries = build_timeline_from_chain(chain, entity)
            all_entries.extend(entries)

    # Sort globally by time
    all_entries.sort(key=lambda e: e.time)

    # Re-number steps
    for idx, entry in enumerate(all_entries, start=1):
        entry.step = idx

    return all_entries
