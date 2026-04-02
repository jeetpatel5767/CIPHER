"""
Stage 2: Log Normalization
Converts heterogeneous CSV rows into unified NormalizedLog records.
"""

from datetime import datetime
from typing import List, Dict, Any
from app.killchain.schemas import NormalizedLog


def _parse_timestamp(raw: str) -> datetime:
    """Try common timestamp formats."""
    formats = [
        "%Y-%m-%d %H:%M:%S",
        "%Y-%m-%dT%H:%M:%SZ",
        "%Y-%m-%dT%H:%M:%S",
        "%Y/%m/%d %H:%M:%S",
        "%m/%d/%Y %H:%M:%S",
        "%d-%m-%Y %H:%M:%S",
    ]
    raw = raw.strip()
    for fmt in formats:
        try:
            return datetime.strptime(raw, fmt)
        except ValueError:
            continue
    # Last resort: try ISO parse
    return datetime.fromisoformat(raw.replace("Z", "+00:00"))


def _safe_get(row: Dict[str, Any], *keys, default: str = "") -> str:
    """Get the first non-empty value from multiple possible column names."""
    for key in keys:
        val = row.get(key, "")
        if val and str(val).strip() and str(val).lower() != "nan":
            return str(val).strip()
    return default


def normalize_auth_log(row: Dict[str, Any]) -> NormalizedLog:
    """Normalize an authentication log row."""
    ts = _parse_timestamp(_safe_get(row, "timestamp", "time", "date"))
    status = _safe_get(row, "status", "result", "event_status").upper()
    action = "login_success" if status in ("OK", "SUCCESS", "ACCEPTED") else "login_failed"

    return NormalizedLog(
        timestamp=ts,
        source=_safe_get(row, "service", "source", "process", default="auth"),
        user=_safe_get(row, "user", "username", "account", "user_id"),
        ip=_safe_get(row, "src_ip", "source_ip", "ip", "ip_address"),
        action=action,
        resource=_safe_get(row, "resource", "target"),
        details=_safe_get(row, "message", "details", "event", "description"),
        raw=str(row),
    )


def normalize_system_log(row: Dict[str, Any]) -> NormalizedLog:
    """Normalize a system/process log row."""
    ts = _parse_timestamp(_safe_get(row, "timestamp", "time", "date"))
    command = _safe_get(row, "command", "cmd", "process_name", "executable")
    event_type = _safe_get(row, "event_type", "event", "action").lower()

    # Detect privilege escalation patterns
    if any(kw in command.lower() for kw in ["admin", "sudo", "runas", "privilege", "net localgroup", "new-localuser"]):
        action = "privilege_add"
    elif any(kw in event_type for kw in ["exec", "process", "command", "run"]):
        action = "cmd_exec"
    else:
        action = "process_exec"

    return NormalizedLog(
        timestamp=ts,
        source=_safe_get(row, "source", "process", "service", default="system"),
        user=_safe_get(row, "user", "account", "username"),
        ip=_safe_get(row, "src_ip", "ip", "source_ip"),
        action=action,
        resource=command,
        details=_safe_get(row, "message", "details", "description"),
        raw=str(row),
    )


def normalize_network_log(row: Dict[str, Any]) -> NormalizedLog:
    """Normalize a network/firewall log row."""
    ts = _parse_timestamp(_safe_get(row, "timestamp", "time", "date"))
    size_str = _safe_get(row, "bytes", "size", "bytes_sent", "data_size", "transfer_size")
    protocol = _safe_get(row, "protocol", "proto")

    # Detect large transfers
    size_gb = 0.0
    if size_str:
        try:
            val = float(size_str.replace("GB", "").replace("MB", "").replace("KB", "").strip())
            if "GB" in size_str.upper():
                size_gb = val
            elif "MB" in size_str.upper():
                size_gb = val / 1024
            elif "KB" in size_str.upper():
                size_gb = val / (1024 * 1024)
            else:
                # Assume bytes
                size_gb = val / (1024 ** 3)
        except (ValueError, TypeError):
            size_gb = 0.0

    action = "file_transfer" if size_gb > 0.01 else "connection"

    return NormalizedLog(
        timestamp=ts,
        source=_safe_get(row, "source", "device", "firewall", default="network"),
        user=_safe_get(row, "user", "username", "account"),
        ip=_safe_get(row, "dst_ip", "dest_ip", "destination_ip", "remote_ip"),
        action=action,
        resource=_safe_get(row, "destination", "target", "url"),
        details=f"protocol={protocol} size={size_str}" if protocol or size_str else "",
        raw=str(row),
    )


def normalize_app_log(row: Dict[str, Any]) -> NormalizedLog:
    """Normalize an application/database log row."""
    ts = _parse_timestamp(_safe_get(row, "timestamp", "time", "date"))
    query = _safe_get(row, "query", "sql", "command", "operation")
    table = _safe_get(row, "table", "db_table", "resource", "target")

    action = "db_query"
    if any(kw in query.upper() for kw in ["DROP", "DELETE", "TRUNCATE", "ALTER"]):
        action = "db_destructive"

    return NormalizedLog(
        timestamp=ts,
        source=_safe_get(row, "source", "application", "app", default="application"),
        user=_safe_get(row, "user", "username", "account"),
        ip=_safe_get(row, "ip", "src_ip", "source_ip"),
        action=action,
        resource=table,
        details=query,
        raw=str(row),
    )


# ── Dispatcher ───────────────────────────────────────────────────────

_NORMALIZERS = {
    "auth": normalize_auth_log,
    "system": normalize_system_log,
    "network": normalize_network_log,
    "app": normalize_app_log,
}


def normalize_rows(rows: List[Dict[str, Any]], log_type: str) -> List[NormalizedLog]:
    """
    Normalize a list of raw CSV rows for a given log type.
    Skips rows that fail to parse (logs a warning).
    """
    normalizer = _NORMALIZERS.get(log_type)
    if not normalizer:
        raise ValueError(f"Unknown log type: {log_type}. Expected one of {list(_NORMALIZERS.keys())}")

    results = []
    for i, row in enumerate(rows):
        try:
            results.append(normalizer(row))
        except Exception as e:
            # Skip malformed rows but don't crash the pipeline
            print(f"[WARN] Skipping {log_type} row {i}: {e}")
    return results
