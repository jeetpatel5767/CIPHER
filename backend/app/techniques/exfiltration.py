def detect_data_exfiltration(logs, current_log):
    total_bytes = 0
    count = 0

    for log in logs:
        if (log.source_ip == current_log.source_ip and
            log.destination_ip == current_log.destination_ip):
            total_bytes += log.bytes_sent
            count += 1

    # average data per request
    if count == 0:
        return 0.0, None

    avg_bytes = total_bytes / count

    # simple heuristic:
    # many connections + moderate data = possible exfiltration
    if count >= 3 and avg_bytes > 100 and avg_bytes < 1000:
        return 0.7, "Possible data exfiltration (low & slow)"

    return 0.0, None