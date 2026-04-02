"""
Pipeline Orchestrator
Runs the full Kill Chain IDS pipeline: CSV → Timeline.
"""

from typing import List, Dict, Any, Optional
import pandas as pd

from app.killchain.schemas import (
    NormalizedLog, BehaviorSummary, TimelineEntry,
    EntityResult, AnalysisResponse, SimilarityResult,
)
from app.killchain.normalize import normalize_rows
from app.killchain.grouping import group_by_entity
from app.killchain.profiling import profile_all_entities
from app.killchain.rules import apply_rules
from app.killchain.aggregation import aggregate_all
from app.killchain.embedding import generate_embedding
from app.killchain.milvus_client import (
    setup_collection, insert_embedding, classify_behavior, is_available as milvus_available,
)
from app.killchain.correlation import correlate_all_entities
from app.killchain.timeline import build_timeline_from_chain, build_global_timeline


def run_pipeline(
    csv_data: Dict[str, pd.DataFrame],
) -> AnalysisResponse:
    """
    Execute the full 13-stage pipeline.

    Args:
        csv_data: Dict mapping log type to DataFrame.
                  Keys: "auth", "system", "network", "app" (any subset).

    Returns:
        AnalysisResponse with entity results and global timeline.
    """

    # ── Stage 1: Ingestion (already done — CSVs read into DataFrames) ──

    # ── Stage 2: Normalization ───────────────────────────────────────
    all_logs: List[NormalizedLog] = []
    for log_type, df in csv_data.items():
        rows = df.to_dict(orient="records")
        normalized = normalize_rows(rows, log_type)
        all_logs.extend(normalized)
        print(f"[PIPELINE] Normalized {len(normalized)} {log_type} logs")

    if not all_logs:
        return AnalysisResponse(
            total_logs=0,
            entities_analyzed=0,
            flagged_entities=0,
            entity_results=[],
            global_timeline=[],
        )

    # ── Stage 3: Entity Grouping ─────────────────────────────────────
    grouped = group_by_entity(all_logs)
    print(f"[PIPELINE] Grouped into {len(grouped)} entities")

    # ── Stage 4: Behavior Profiling ──────────────────────────────────
    profiling_results = profile_all_entities(grouped)

    # ── Stage 5: Rule Engine ─────────────────────────────────────────
    rule_results: Dict[str, List[str]] = {}
    for entity, events in grouped.items():
        rule_results[entity] = apply_rules(events)

    # ── Stage 6: Behavior Aggregation ────────────────────────────────
    summaries = aggregate_all(grouped, profiling_results, rule_results)

    # ── Stage 7 + 8 + 9: Embedding → Milvus → Similarity ────────────
    # Try to setup Milvus (non-blocking if unavailable)
    milvus_ready = False
    try:
        milvus_ready = setup_collection()
    except Exception:
        milvus_ready = False

    similarity_results: Dict[str, SimilarityResult] = {}
    for summary in summaries:
        if summary.tags:  # Only embed flagged entities
            vector = generate_embedding(summary.description)

            # Insert into Milvus if available
            if milvus_ready:
                ts_epoch = int(summary.timestamp.timestamp())
                insert_embedding(vector, summary.entity, summary.tags, summary.description, ts_epoch)

                # Search for similar patterns
                classification = classify_behavior(vector)
                similarity_results[summary.entity] = SimilarityResult(
                    score=classification["score"],
                    matched_tags=classification.get("matched_tags", []),
                    label=classification["label"],
                )
            else:
                # No Milvus — still generate embedding for completeness
                similarity_results[summary.entity] = SimilarityResult(
                    label="milvus_unavailable",
                    score=0.0,
                    matched_tags=[],
                )

    # ── Stage 10: Event Correlation ──────────────────────────────────
    # Only correlate entities that have flags
    flagged_entities = {e: evts for e, evts in grouped.items()
                       if profiling_results.get(e) or rule_results.get(e)}
    chains_by_entity = correlate_all_entities(flagged_entities)

    # ── Stage 11 + 12: Mapping + Timeline ────────────────────────────
    entity_results: List[EntityResult] = []
    for summary in summaries:
        entity_chains = chains_by_entity.get(summary.entity, [])
        entity_timeline: List[TimelineEntry] = []
        for chain in entity_chains:
            entries = build_timeline_from_chain(chain, summary.entity)
            entity_timeline.extend(entries)

        # Re-number
        for idx, entry in enumerate(entity_timeline, start=1):
            entry.step = idx

        entity_results.append(EntityResult(
            entity=summary.entity,
            tags=summary.tags,
            description=summary.description,
            similarity=similarity_results.get(summary.entity),
            timeline=entity_timeline,
        ))

    # ── Stage 13: Global Timeline ────────────────────────────────────
    global_timeline = build_global_timeline(chains_by_entity)

    # Sort entity results: flagged first, then by tag count
    entity_results.sort(key=lambda r: len(r.tags), reverse=True)

    flagged_count = sum(1 for r in entity_results if r.tags)
    print(f"[PIPELINE] Complete: {len(all_logs)} logs, {len(grouped)} entities, {flagged_count} flagged")

    return AnalysisResponse(
        total_logs=len(all_logs),
        entities_analyzed=len(grouped),
        flagged_entities=flagged_count,
        entity_results=entity_results,
        global_timeline=global_timeline,
    )
