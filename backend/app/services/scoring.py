def calculate_confidence(scores):
    """
    scores: list of technique scores
    """

    if not scores:
        return 0.0

    total = sum(scores)

    # Normalize to max 1
    confidence = min(total, 1.0)

    return round(confidence, 2)


def get_confidence_label(score):
    if score >= 0.8:
        return "High"
    elif score >= 0.5:
        return "Medium"
    elif score > 0:
        return "Low"
    return "None"