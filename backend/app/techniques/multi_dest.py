def detect_multi_destination(logs, current_log):
    """
    Detect if one source communicates with many destinations - Logic B: Focus on RARE destinations
    """
    # Logic B: Count only RARE/suspicious destinations (not common IPs like 8.8.8.8)
    common_ips = {"8.8.8.8", "1.1.1.1", "142.250.182.14", "185.199.108.153"}
    rare_dests = set()
    
    for log in logs:
        if log.source_ip == current_log.source_ip:
            if log.destination_ip not in common_ips:
                rare_dests.add(log.destination_ip)
    
    count = len(rare_dests)
    
    # Lower threshold to 3+ rare destinations (more meaningful than 5+ total)
    if count >= 3:
        score = 0.75
        reason = f"Source IP communicating with {count} suspicious/rare destinations - RECONNAISSANCE PATTERN"
        return score, reason
    
    return 0.0, None
