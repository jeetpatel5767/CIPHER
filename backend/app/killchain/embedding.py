"""
Stage 7: Embedding Generation
Converts behavior summary text into dense vectors using Sentence-Transformers.
Falls back gracefully if the model isn't available.
"""

from typing import List, Optional
import numpy as np

# Lazy-loaded model (heavy import)
_model = None
_EMBED_DIM = 384


def _get_model():
    """Lazy-load the Sentence-Transformers model."""
    global _model
    if _model is None:
        try:
            from sentence_transformers import SentenceTransformer
            _model = SentenceTransformer("all-MiniLM-L6-v2")
            print("[INFO] Loaded Sentence-Transformer model: all-MiniLM-L6-v2")
        except ImportError:
            print("[WARN] sentence-transformers not installed. Using random embeddings as fallback.")
            _model = "fallback"
        except Exception as e:
            print(f"[WARN] Failed to load model: {e}. Using random embeddings as fallback.")
            _model = "fallback"
    return _model


def generate_embedding(text: str) -> List[float]:
    """
    Encode a text string into a 384-dimensional vector.
    Falls back to random vectors if model unavailable (for dev/testing).
    """
    if not text or not text.strip():
        return [0.0] * _EMBED_DIM

    model = _get_model()

    if model == "fallback":
        # Deterministic fallback: hash-based pseudo-random vector
        np.random.seed(hash(text) % (2**31))
        vec = np.random.randn(_EMBED_DIM).astype(float)
        vec = vec / (np.linalg.norm(vec) + 1e-8)
        return vec.tolist()

    vector = model.encode(text, normalize_embeddings=True)
    return vector.tolist()


def generate_embeddings_batch(texts: List[str]) -> List[List[float]]:
    """Batch encode multiple texts."""
    model = _get_model()

    if model == "fallback":
        return [generate_embedding(t) for t in texts]

    vectors = model.encode(texts, normalize_embeddings=True, batch_size=32)
    return [v.tolist() for v in vectors]


def get_embedding_dim() -> int:
    """Return the embedding dimensionality."""
    return _EMBED_DIM
