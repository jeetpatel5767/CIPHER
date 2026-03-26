def detect_rare_ip(log, freq_map, total_logs):
    """
    Improved Rare IP Detection - Logic B: Stricter threshold for true rare IPs
    """

    dest = log.destination_ip
    frequency = freq_map.get(dest, 0)

    percentage = (frequency / total_logs) * 100 if total_logs > 0 else 0

    # Lower threshold to 2% for more accurate rare IP detection
    if percentage < 2:
        score = 0.7  # Increased weight since rarer IPs are more suspicious

        reason = (
            f"Destination IP seen in only {round(percentage, 2)}% of traffic "
            f"({frequency}/{total_logs} connections) - TRULY RARE"
        )

        return score, reason

    return 0.0, None