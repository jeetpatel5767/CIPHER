def detect_rare_ip(log, freq_map):
    dest = log.destination_ip
    frequency = freq_map.get(dest, 0)

    if frequency <= 1:
        return 0.7, "Rare destination IP"

    return 0.0, "Common destination"