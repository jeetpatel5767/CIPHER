from datetime import datetime

def detect_beaconing(logs, current_log):
    times = []

    # collect timestamps for same src → dest
    for log in logs:
        if (log.source_ip == current_log.source_ip and 
            log.destination_ip == current_log.destination_ip):
            times.append(datetime.fromisoformat(log.timestamp))

    # need at least 3 points to detect pattern
    if len(times) < 3:
        return 0.0, None

    times.sort()

    intervals = []
    for i in range(1, len(times)):
        delta = (times[i] - times[i-1]).total_seconds()
        intervals.append(delta)

    # check if intervals are similar (simple logic)
    avg = sum(intervals) / len(intervals)

    consistency = sum(1 for i in intervals if abs(i - avg) < 2)

    if consistency >= len(intervals) - 1:
        return 0.8, "Possible beaconing behavior"

    return 0.0, None