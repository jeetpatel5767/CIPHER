from collections import Counter

def get_destination_frequency(logs):
    destinations = [log.destination_ip for log in logs]
    return Counter(destinations)