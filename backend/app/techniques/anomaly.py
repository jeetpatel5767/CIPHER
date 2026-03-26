import statistics

def detect_statistical_anomaly(logs, current_log, connection_group=None):
    """
    Detect unusual byte patterns using statistics - Logic B: Check if ANY log in group is anomalous
    """
    values = [log.bytes_sent for log in logs if log.source_ip == current_log.source_ip]
    
    if len(values) < 5:
        return 0.0, None
    
    mean = statistics.mean(values)
    stdev = statistics.stdev(values)
    
    if stdev == 0:
        return 0.0, None
    
    # Check if ANY value in this connection has anomalous pattern (not just the first log)
    # This ensures we catch exfiltration mixed with normal traffic
    max_z_score = 0
    max_bytes = 0
    anomaly_count = 0
    high_anomaly_count = 0  # Even more extreme outliers
    
    for val in values:
        z_score = abs((val - mean) / stdev)
        if z_score > max_z_score:
            max_z_score = z_score
            max_bytes = val
        if z_score > 1.5:
            anomaly_count += 1
        if z_score > 1.3:  # Lower threshold for bimodal detection
            high_anomaly_count += 1
    
    # Lowered thresholds for better sensitivity - exfil is usually only 1.5-2.0 above mean
    if max_z_score > 1.8:
        # Clear outlier
        score = 0.7
        reason = f"Anomalous data transfer detected (z-score: {round(max_z_score, 2)}) - {max_bytes} bytes stands out"
        return score, reason
    elif max_z_score > 1.5 and anomaly_count >= 1 and len(values) > 8:
        # Single or multiple moderate outliers with enough data = potential exfiltration
        score = 0.65
        reason = f"Unusual transfer pattern detected ({anomaly_count} outliers, z-score up to {round(max_z_score, 2)}) - {max_bytes} bytes anomaly"
        return score, reason
    elif high_anomaly_count >= 2 and len(values) > 10:
        # Multiple elevated transfers even if not extreme
        score = 0.55
        reason = f"Multiple elevated transfers detected ({high_anomaly_count} elevated bytes) - possible data movement"
        return score, reason
    
    return 0.0, None
