from datetime import datetime
import statistics


def detect_beaconing(logs, current_log):
    """
    Improved Beaconing Detection
    """

    times = []

    # collect timestamps for same src → dest
    for log in logs:
        if (
            log.source_ip == current_log.source_ip and
            log.destination_ip == current_log.destination_ip
        ):
            times.append(datetime.fromisoformat(log.timestamp))

    if len(times) < 3:
        return 0.0, None

    times.sort()

    # calculate intervals
    intervals = []
    for i in range(1, len(times)):
        delta = (times[i] - times[i - 1]).total_seconds()
        intervals.append(delta)

    if len(intervals) < 2:
        return 0.0, None

    avg_interval = sum(intervals) / len(intervals)

    # standard deviation (consistency check)
    std_dev = statistics.stdev(intervals) if len(intervals) > 1 else 0

    # detection logic
    if std_dev < 2:  # very consistent timing
        score = 0.8

        reason = (
            f"Consistent communication interval detected "
            f"(avg: {round(avg_interval,2)}s, std dev: {round(std_dev,2)})"
        )

        return score, reason

    return 0.0, None