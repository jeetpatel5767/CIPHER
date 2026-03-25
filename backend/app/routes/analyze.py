from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

from app.models.anomaly_model import train_and_detect
from app.techniques.beaconing import detect_beaconing
from app.services.feature_engineering import get_destination_frequency
from app.techniques.rare_ip import detect_rare_ip
from app.techniques.exfiltration import detect_data_exfiltration
from app.services.scoring import calculate_confidence, get_confidence_label

router = APIRouter()


class LogEntry(BaseModel):
    source_ip: str
    destination_ip: str
    bytes_sent: int
    timestamp: str


class AnalyzeRequest(BaseModel):
    logs: List[LogEntry]


@router.post("/analyze")
def analyze_logs(request: AnalyzeRequest):
    logs = request.logs

    # 🔹 Global frequency map
    freq_map = get_destination_frequency(logs)

    # 🔹 Group logs
    grouped = {}
    for log in logs:
        key = (log.source_ip, log.destination_ip)
        if key not in grouped:
            grouped[key] = []
        grouped[key].append(log)

    # 🔥 ML Step (AFTER grouping)
    group_list = list(grouped.values())
    predictions = train_and_detect(group_list)

    results = []

    # 🔹 Analyze each group
    for idx, ((src, dest), group_logs) in enumerate(grouped.items()):
        scores = []
        reasons = []

        # 🔹 Rare IP
        rare_score, reason = detect_rare_ip(group_logs[0], freq_map)
        if rare_score > 0:
            scores.append(rare_score)
            reasons.append(reason)

        # 🔹 Beaconing
        beacon_score, reason = detect_beaconing(group_logs, group_logs[0])
        if beacon_score > 0:
            scores.append(beacon_score)
            reasons.append(reason)

        # 🔹 Exfiltration
        exfil_score, reason = detect_data_exfiltration(group_logs, group_logs[0])
        if exfil_score > 0:
            scores.append(exfil_score)
            reasons.append(reason)

        # 🔥 ML Anomaly Detection
        if predictions[idx] == -1:
            scores.append(0.6)
            reasons.append("Anomalous behavior detected (ML)")

        # 🔥 Final confidence
        final_score = calculate_confidence(scores)
        confidence_level = get_confidence_label(final_score)

        results.append({
            "source_ip": src,
            "destination_ip": dest,
            "connection_count": len(group_logs),
            "confidence_score": final_score,
            "confidence_level": confidence_level,
            "reasons": reasons
        })

    return {
        "total_logs": len(logs),
        "unique_connections": len(grouped),
        "results": results
    }