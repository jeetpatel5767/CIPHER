from datetime import datetime


def detect_data_exfiltration(logs, current_log):
    """
    Improved Data Exfiltration Detection
    """

    relevant_logs = []

    for log in logs:
        if (
            log.source_ip == current_log.source_ip and
            log.destination_ip == current_log.destination_ip
        ):
            relevant_logs.append(log)

    if len(relevant_logs) < 3:
        return 0.0, None

    # sort by time
    relevant_logs.sort(key=lambda x: x.timestamp)

    total_bytes = sum(log.bytes_sent for log in relevant_logs)
    count = len(relevant_logs)

    # time duration
    start_time = datetime.fromisoformat(relevant_logs[0].timestamp)
    end_time = datetime.fromisoformat(relevant_logs[-1].timestamp)

    duration = (end_time - start_time).total_seconds()

    if duration == 0:
        return 0.0, None

    # transfer rate (bytes/sec)
    rate = total_bytes / duration

    # detection logic
    if count >= 3 and rate < 500:  # low & slow
        score = 0.7

        reason = (
            f"Low and slow data transfer detected "
            f"(total: {total_bytes} bytes over {round(duration,2)}s, "
            f"rate: {round(rate,2)} B/s)"
        )

        return score, reason

    return 0.0, None