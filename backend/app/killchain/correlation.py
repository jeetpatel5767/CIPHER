"""
Stage 10: Event Correlation Engine
Links related flagged events into multi-step attack chains
by entity + time proximity.
"""

from datetime import timedelta
from typing import List, Dict
from app.killchain.schemas import NormalizedLog


# Maximum time gap between events in the same chain
CORRELATION_WINDOW = timedelta(minutes=15)


def correlate_events(
    events: List[NormalizedLog],
    window: timedelta = CORRELATION_WINDOW,
) -> List[List[NormalizedLog]]:
    """
    Given a list of events (already from one entity), group them
    into correlated chains based on time proximity.

    Events within `window` of each other are linked into the same chain.
    """
    if not events:
        return []

    # Sort by timestamp
    sorted_events = sorted(events, key=lambda e: e.timestamp)

    chains: List[List[NormalizedLog]] = []
    current_chain: List[NormalizedLog] = [sorted_events[0]]

    for ev in sorted_events[1:]:
        prev = current_chain[-1]
        gap = (ev.timestamp - prev.timestamp).total_seconds()

        if gap <= window.total_seconds():
            current_chain.append(ev)
        else:
            chains.append(current_chain)
            current_chain = [ev]

    # Don't forget the last chain
    if current_chain:
        chains.append(current_chain)

    return chains


def correlate_all_entities(
    grouped_events: Dict[str, List[NormalizedLog]],
    window: timedelta = CORRELATION_WINDOW,
) -> Dict[str, List[List[NormalizedLog]]]:
    """
    Correlate events across all entities.
    Returns {entity: [[chain1_events], [chain2_events], ...]}.
    """
    results = {}
    for entity, events in grouped_events.items():
        chains = correlate_events(events, window)
        if chains:
            results[entity] = chains
    return results
