import sys
sys.path.insert(0, '.')

from app.routes.analyze import AnalyzeRequest, LogEntry, analyze_logs
import json

# Create test logs - mega exfil scenario
logs_data = [
    # First log from mega-exfil (3M+ bytes)
    {"source_ip": "192.168.1.5", "destination_ip": "198.51.100.1", "bytes_sent": 3000000, "timestamp": "2024-03-01 00:00:00"},
    {"source_ip": "192.168.1.5", "destination_ip": "198.51.100.1", "bytes_sent": 4000000, "timestamp": "2024-03-01 00:01:00"},
    {"source_ip": "192.168.1.5", "destination_ip": "198.51.100.1", "bytes_sent": 100, "timestamp": "2024-03-01 00:02:00"},
    {"source_ip": "192.168.1.5", "destination_ip": "198.51.100.1", "bytes_sent": 200, "timestamp": "2024-03-01 00:03:00"},
    # Add more normal traffic to represent bulk of logs
    {"source_ip": "192.168.1.10", "destination_ip": "8.8.8.8", "bytes_sent": 1000, "timestamp": "2024-03-01 00:00:05"},
]

logs = [LogEntry(**log) for log in logs_data]
request = AnalyzeRequest(logs=logs)

try:
    result = analyze_logs(request)
    print(json.dumps(result, indent=2))
except Exception as e:
    import traceback
    print(f"ERROR: {e}")
    traceback.print_exc()
