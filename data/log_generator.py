import csv
import random
from datetime import datetime, timedelta

# ============================================
# CONFIG
# ============================================
output_file = "network_logs.csv"

# IP Pools
normal_ips = ["192.168.1." + str(i) for i in range(2, 30)]
common_external = ["8.8.8.8", "1.1.1.1", "142.250.182.14", "185.199.108.153"]
rare_ips = ["198.51.100.1", "198.51.100.2", "198.51.100.3", "198.51.100.4", "198.51.100.5"]

start_time = datetime(2024, 3, 1, 0, 0, 0)
logs_list = []

# ============================================
# 1. NORMAL TRAFFIC (≈55%) - LOW/NO RISK
# USE DIFFERENT IPs to keep threat IPs <2% rare
# ============================================
print("Generating normal traffic...")
for _ in range(825):  # 55% of 1500
    src = random.choice(["192.168.2." + str(i) for i in range(2, 40)])  # Different range!
    dst = random.choice(common_external)
    bytes_sent = random.randint(100, 5000)
    timestamp = (start_time + timedelta(seconds=random.randint(0, 100000))).strftime("%Y-%m-%d %H:%M:%S")
    logs_list.append([src, dst, bytes_sent, timestamp])

# ============================================
# 2. ULTRA-THREAT SCENARIO (Multiple detections) - EXTREME RISK 🔴
# Same pair exhibits: Beaconing + Exfil + Stats Anomaly + Rare IP + ML Anomaly
# ============================================
print("Generating ULTRA-THREAT (5+ detections per connection)...")
ultra_src = "192.168.1.5"
ultra_dst = "198.51.100.1"  # RARE destination
ultra_time = start_time

# 20 logs with consistent 60-sec intervals + low bytes + anomalies
for i in range(20):
    # Consistent beaconing interval (60s)
    bytes_sent = random.randint(40, 200) if i % 3 == 0 else random.randint(50000, 120000)  # Mix normal + outliers
    logs_list.append([ultra_src, ultra_dst, bytes_sent, ultra_time.strftime("%Y-%m-%d %H:%M:%S")])
    ultra_time += timedelta(seconds=60)  # 🔥 Consistent = beaconing

# ============================================
# 2B. EXTREME ML OUTLIER #2: RAPID FIRE BEACON - EXTREME RISK 🔴
# Feature: (low bytes, 50+ logs) = EXTREME count outlier
# ============================================
# 2B. OVERLAPPING EXFIL + BEACONING - HIGH RISK ⚠️
# Same source → rare dest, low & slow + consistent timing
# ============================================
print("Generating exfil + beaconing overlap (4+ detections)...")
exfil_beacon_src = "192.168.1.7"
exfil_beacon_dst = "198.51.100.2"  # Rare destination
exfil_beacon_time = start_time

# 15 small transfers with consistent timing
for i in range(15):
    bytes_sent = random.randint(50, 250)  # Low bytes for exfil detection
    logs_list.append([exfil_beacon_src, exfil_beacon_dst, bytes_sent, exfil_beacon_time.strftime("%Y-%m-%d %H:%M:%S")])
    exfil_beacon_time += timedelta(seconds=120)  # Consistent timing (beaconing)

# ============================================
# 3. MULTI-DESTINATION + STATS ANOMALY - HIGH RISK ⚠️
# One source to multiple rare IPs + extreme bytes on each
# ============================================
print("Generating multi-dest + stats anomaly (4+ detections)...")
scanner_src = "192.168.1.15"

# Connect to 6+ rare IPs with anomalous byte patterns
for idx, rare_ip in enumerate(rare_ips + ["198.51.100.10", "198.51.100.11"]):
    # 3-4 attempts per destination with mixed normal + outlier bytes
    for attempt in range(4):
        if attempt % 2 == 0:
            bytes_sent = random.randint(30000, 90000)  # 🔥 High anomaly bytes
        else:
            bytes_sent = random.randint(100, 500)
        timestamp = (start_time + timedelta(seconds=random.randint(0, 50000))).strftime("%Y-%m-%d %H:%M:%S")
        logs_list.append([scanner_src, rare_ip, bytes_sent, timestamp])

# ============================================
# 4. COMBINED BEACONING + STATS ANOMALY - HIGH RISK ⚠️
# Regular intervals + extreme outlier bytes
# ============================================
print("Generating beaconing + stats anomaly (4+ detections)...")
beacon_stat_src = "192.168.1.20"
beacon_stat_dst = "198.51.100.3"
beacon_stat_time = start_time

# 12 logs with consistent 90-sec intervals + outlier bytes
for i in range(12):
    if i % 2 == 0:
        bytes_sent = random.randint(70000, 110000)  # 🔥 Outlier bytes
    else:
        bytes_sent = random.randint(200, 600)  # Normal bytes
    logs_list.append([beacon_stat_src, beacon_stat_dst, bytes_sent, beacon_stat_time.strftime("%Y-%m-%d %H:%M:%S")])
    beacon_stat_time += timedelta(seconds=90)  # Consistent interval

# ============================================
# 5. EXTREME DATA EXFIL (Very slow + to rare IP) - HIGH RISK ⚠️
# 30 tiny transfers to rare IP = multiple detections
# ============================================
print("Generating extreme exfiltration (4+ detections)...")
exfil_src = "192.168.1.25"
exfil_dst = "198.51.100.4"
exfil_time = start_time

for i in range(30):
    bytes_sent = random.randint(30, 150)  # 🔥 VERY LOW bytes
    logs_list.append([exfil_src, exfil_dst, bytes_sent, exfil_time.strftime("%Y-%m-%d %H:%M:%S")])
    exfil_time += timedelta(seconds=random.randint(200, 600))  # 🔥 SLOW spread

# ============================================
# 6. MULTI-DEST + RARE IP + ANOMALY - HIGH RISK ⚠️
# One source scanning 8 rare IPs with mixed byte patterns
# ============================================
print("Generating advanced reconnaissance (4+ detections)...")
advanced_scanner = "192.168.1.30"

# 8 rare destinations
advanced_rare_ips = ["198.51.100.12", "198.51.100.13", "198.51.100.14", "198.51.100.15",
                     "198.51.100.16", "198.51.100.17", "198.51.100.18", "198.51.100.19"]

for rare_dst in advanced_rare_ips:
    # 3 attempts per destination with anomalous bytes
    for attempt in range(3):
        bytes_sent = random.randint(20000, 80000) if attempt == 1 else random.randint(100, 400)
        timestamp = (start_time + timedelta(seconds=random.randint(0, 60000))).strftime("%Y-%m-%d %H:%M:%S")
        logs_list.append([advanced_scanner, rare_dst, bytes_sent, timestamp])

# ============================================
# 7. BEACON + MULTI-DEST TO RARE IPs - HIGH RISK ⚠️
# One source with beaconing to multiple rare destinations + CLEAR outlier pattern for stats
# ============================================
print("Generating distributed beaconing (5+ detections)...")
distributed_beacon_src = "192.168.1.12"
beacon_rare_dests = ["198.51.100.20", "198.51.100.21"]
beacon_distributed_time = start_time

# Consistent timing to multiple rare IPs (true APT pattern) + CLEAR bimodal pattern
for i in range(16):  # More iterations for better stats anomaly
    for dist_dst in beacon_rare_dests:
        # BIMODAL PATTERN: Mostly small (normal) + few huge (anomalies)
        if i in [4, 8, 12, 15]:  # Only 25% are outliers
            bytes_sent = random.randint(60000, 100000)  # 🔥 EXTREME outliers for stats
        else:
            bytes_sent = random.randint(300, 1200)  # Normal baseline
        logs_list.append([distributed_beacon_src, dist_dst, bytes_sent, beacon_distributed_time.strftime("%Y-%m-%d %H:%M:%S")])
    beacon_distributed_time += timedelta(seconds=120)  # Consistent = beaconing

# ============================================
# 8. PURE STATS ANOMALY (Many outliers to rare IP) - MEDIUM RISK ⚠️
# Normal baseline with multiple extreme outliers
# ============================================
print("Generating pure statistical anomalies (3+ detections)...")
stats_src = "192.168.1.18"
stats_dst = "198.51.100.50"

# Baseline (mean ~1500)
for _ in range(8):
    bytes_sent = random.randint(1000, 2000)
    timestamp = (start_time + timedelta(seconds=random.randint(0, 50000))).strftime("%Y-%m-%d %H:%M:%S")
    logs_list.append([stats_src, stats_dst, bytes_sent, timestamp])

# 5 extreme outliers
for _ in range(5):
    bytes_sent = random.randint(50000, 100000)  # 🔥 Z-score >> 2
    timestamp = (start_time + timedelta(seconds=random.randint(0, 50000))).strftime("%Y-%m-%d %H:%M:%S")
    logs_list.append([stats_src, stats_dst, bytes_sent, timestamp])

# ============================================
# 9. ML ANOMALY + RARE IP - MEDIUM RISK ⚠️
# Unusual pattern to rare destination
# ============================================
print("Generating ML anomalies (3+ detections)...")
ml_src = "192.168.1.22"
ml_dst = "198.51.100.60"

# Normal (mean ~1200)
for _ in range(9):
    bytes_sent = random.randint(800, 1600)
    timestamp = (start_time + timedelta(seconds=random.randint(0, 50000))).strftime("%Y-%m-%d %H:%M:%S")
    logs_list.append([ml_src, ml_dst, bytes_sent, timestamp])

# 3 anomalies (IsolationForest outliers)
for _ in range(3):
    bytes_sent = random.randint(45000, 95000)
    timestamp = (start_time + timedelta(seconds=random.randint(0, 50000))).strftime("%Y-%m-%d %H:%M:%S")
    logs_list.append([ml_src, ml_dst, bytes_sent, timestamp])

# ============================================
# Write CSV
# ============================================
# DO NOT SHUFFLE - preserves timestamp order for beaconing/exfil detection!

with open(output_file, mode="w", newline="") as file:
    writer = csv.writer(file)
    writer.writerow(["source_ip", "destination_ip", "bytes_sent", "timestamp"])
    writer.writerows(logs_list)

print(f"\n{'='*60}")
print(f"✅ Successfully generated {len(logs_list)} logs in {output_file}")
print(f"{'='*60}")
print(f"\n📊 Test Coverage (MULTIPLE DETECTIONS PER CONNECTION):")
print(f"  ✓ Ultra-Threat: Beaconing + Exfil + Stats + Rare IP + ML (5+ reasons)")
print(f"  ✓ Exfil + Beaconing: Low & Slow + Consistent timing (4+ reasons)")
print(f"  ✓ Multi-Dest + Stats: Scanning 6+ IPs + Anomalous bytes (4+ reasons)")
print(f"  ✓ Beaconing + Stats: Consistent timing + Outliers (4+ reasons)")
print(f"  ✓ Extreme Exfil: Very slow to rare IP (4+ reasons)")
print(f"  ✓ Advanced Recon: 8 rare IPs + anomalous bytes (4+ reasons)")
print(f"  ✓ Distributed Beacon: Multiple rare IPs + timing + stats + ML (5+ reasons)")
print(f"  ✓ Pure Stats Anomaly: Multiple outliers (3+ reasons)")
print(f"  ✓ ML Anomaly + Rare IP: Pattern deviation (3+ reasons)")
print(f"  ✓ Low Risk: Single detection triggers (1-2 reasons)")
print(f"\n🎯 Expected Results:")
print(f"  🔴 HIGH RISK:   4-5 threats with 5+ reasons each")
print(f"  🟠 MEDIUM RISK: 3-4 threats with 3+ reasons each")
print(f"  🟡 LOW RISK:    Many with 1-2 reasons")
print(f"  ⚪ NORMAL:      ~650 normal connections (0 reasons)")
