TECHNIQUE_WEIGHTS = {
    "beaconing": 0.9,
    "exfiltration": 0.8,
    "rare_ip": 0.5,
    "ml_anomaly": 0.7,
    "multi_dest": 0.7,
    "stat_anomaly": 0.6
}


def calculate_confidence(detections):
    """
    detections = list of dicts:
    [
        {"type": "beaconing", "score": 0.8},
        ...
    ]
    """

    if not detections:
        return 0.0

    weighted_total = 0.0
    max_possible = 0.0

    for d in detections:
        weight = TECHNIQUE_WEIGHTS.get(d["type"], 0.5)
        weighted_total += d["score"] * weight
        max_possible += weight

    if max_possible == 0:
        return 0.0

    confidence = weighted_total / max_possible

    return round(confidence, 2)


def get_confidence_label(score):
    if score >= 0.70:
        return "High"
    elif score >= 0.4:
        return "Medium"
    elif score > 0:
        return "Low"
    return "None"