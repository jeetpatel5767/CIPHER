"""
Stage 8 & 9: Milvus Vector DB Integration
Handles connection, collection setup, insert, and similarity search.
Gracefully handles Milvus being unavailable.
"""

from typing import List, Optional, Dict, Any
import time

# Milvus availability flag
_milvus_available = None
_collection = None

COLLECTION_NAME = "behavior_vectors"
VECTOR_DIM = 384


def _check_milvus():
    """Check if Milvus is available and pymilvus is installed."""
    global _milvus_available
    if _milvus_available is not None:
        return _milvus_available

    try:
        from pymilvus import connections
        connections.connect("default", host="localhost", port="19530", timeout=5)
        _milvus_available = True
        print("[INFO] Connected to Milvus successfully.")
    except ImportError:
        print("[WARN] pymilvus not installed. Milvus features disabled.")
        _milvus_available = False
    except Exception as e:
        print(f"[WARN] Cannot connect to Milvus: {e}. Milvus features disabled.")
        _milvus_available = False

    return _milvus_available


def setup_collection() -> bool:
    """
    Create the Milvus collection if it doesn't exist.
    Returns True if collection is ready, False if Milvus unavailable.
    """
    global _collection

    if not _check_milvus():
        return False

    try:
        from pymilvus import (
            FieldSchema, CollectionSchema, DataType, Collection, utility
        )

        if utility.has_collection(COLLECTION_NAME):
            _collection = Collection(COLLECTION_NAME)
            _collection.load()
            print(f"[INFO] Loaded existing collection: {COLLECTION_NAME}")
            return True

        fields = [
            FieldSchema(name="id", dtype=DataType.INT64, is_primary=True, auto_id=False),
            FieldSchema(name="vector", dtype=DataType.FLOAT_VECTOR, dim=VECTOR_DIM),
            FieldSchema(name="entity", dtype=DataType.VARCHAR, max_length=256),
            FieldSchema(name="tags", dtype=DataType.VARCHAR, max_length=1024),
            FieldSchema(name="description", dtype=DataType.VARCHAR, max_length=2048),
            FieldSchema(name="timestamp", dtype=DataType.INT64),
        ]

        schema = CollectionSchema(fields, description="Kill Chain behavior embeddings")
        _collection = Collection(COLLECTION_NAME, schema)

        # Create index on vector field
        index_params = {
            "index_type": "IVF_FLAT",
            "params": {"nlist": 128},
            "metric_type": "COSINE",
        }
        _collection.create_index(field_name="vector", index_params=index_params)
        _collection.load()
        print(f"[INFO] Created and indexed collection: {COLLECTION_NAME}")
        return True

    except Exception as e:
        print(f"[ERROR] Failed to setup Milvus collection: {e}")
        _milvus_available = False
        return False


def insert_embedding(
    vector: List[float],
    entity: str,
    tags: List[str],
    description: str,
    timestamp_epoch: int,
) -> Optional[int]:
    """
    Insert a behavior embedding into Milvus.
    Returns the record ID if successful, None otherwise.
    """
    if not _check_milvus() or _collection is None:
        return None

    try:
        record_id = int(time.time() * 1000000)  # Microsecond-based unique ID
        data = [
            [record_id],
            [vector],
            [entity],
            [",".join(tags)],
            [description[:2048]],
            [timestamp_epoch],
        ]
        _collection.insert(data)
        _collection.flush()
        return record_id
    except Exception as e:
        print(f"[ERROR] Milvus insert failed: {e}")
        return None


def search_similar(
    vector: List[float],
    top_k: int = 5,
    threshold: float = 0.5,
) -> List[Dict[str, Any]]:
    """
    Search Milvus for similar behavior vectors.
    Returns list of matches above the threshold.
    """
    if not _check_milvus() or _collection is None:
        return []

    try:
        search_params = {"metric_type": "COSINE", "params": {"nprobe": 16}}
        results = _collection.search(
            data=[vector],
            anns_field="vector",
            param=search_params,
            limit=top_k,
            output_fields=["entity", "tags", "description"],
        )

        matches = []
        for hit in results[0]:
            score = hit.score
            if score >= threshold:
                matches.append({
                    "id": hit.id,
                    "score": round(score, 4),
                    "entity": hit.entity.get("entity", ""),
                    "tags": hit.entity.get("tags", "").split(","),
                    "description": hit.entity.get("description", ""),
                })
        return matches

    except Exception as e:
        print(f"[ERROR] Milvus search failed: {e}")
        return []


def classify_behavior(
    vector: List[float],
    known_threshold: float = 0.8,
    anomaly_threshold: float = 0.3,
) -> Dict[str, Any]:
    """
    Classify a behavior vector:
    - score > known_threshold → 'known_pattern'
    - score < anomaly_threshold → 'novel_anomaly'
    - otherwise → 'suspicious'
    """
    matches = search_similar(vector, top_k=3, threshold=0.0)

    if not matches:
        return {
            "label": "unknown",
            "score": 0.0,
            "matched_tags": [],
            "details": "No Milvus data available for comparison",
        }

    top = matches[0]
    score = top["score"]

    if score >= known_threshold:
        label = "known_pattern"
    elif score <= anomaly_threshold:
        label = "novel_anomaly"
    else:
        label = "suspicious"

    return {
        "label": label,
        "score": score,
        "matched_tags": top.get("tags", []),
        "details": f"Top match: {top.get('description', '')} (score={score})",
    }


def is_available() -> bool:
    """Check if Milvus is available."""
    return _check_milvus()
