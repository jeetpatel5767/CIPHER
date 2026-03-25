def detect_rare_ip(log, freq_map, total_logs):
    """
    Improved Rare IP Detection
    """

    dest = log.destination_ip
    frequency = freq_map.get(dest, 0)

    percentage = (frequency / total_logs) * 100 if total_logs > 0 else 0

    if percentage < 5:
        score = 0.6

        reason = (
            f"Destination IP seen in only {round(percentage, 2)}% of traffic "
            f"({frequency}/{total_logs} connections)"
        )

        return score, reason

    return 0.0, None