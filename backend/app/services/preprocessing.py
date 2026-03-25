def normalize_log(row):
    """
    Convert different log formats into standard format
    """

    return {
        "source_ip": row.get("src_ip") or row.get("source_ip"),
        "destination_ip": row.get("dest_ip") or row.get("destination_ip"),
        "bytes_sent": int(row.get("bytes") or row.get("bytes_sent", 0)),
        "timestamp": row.get("time") or row.get("timestamp")
    }