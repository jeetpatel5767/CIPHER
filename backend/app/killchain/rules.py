"""
Stage 5: Rule Engine
Applies static detection rules for known suspicious patterns.
Fast pattern matching — complements the behavioral profiling.
"""

from typing import List, Tuple
from app.killchain.schemas import NormalizedLog


def apply_rules(events: List[NormalizedLog]) -> List[str]:
    """
    Apply all detection rules to a list of events (for one entity).
    Returns a list of alert tags.
    """
    alerts: List[str] = []

    # ── Rule 1: Brute-force login ────────────────────────────────
    failed_logins = [e for e in events if e.action == "login_failed"]
    if len(failed_logins) >= 5:
        alerts.append("multiple_failed_logins")

    # ── Rule 2: Login success after failures (compromise indicator) ──
    if len(failed_logins) >= 3:
        success_after = any(
            e.action == "login_success" and e.timestamp > failed_logins[-1].timestamp
            for e in events
        )
        if success_after:
            alerts.append("login_after_brute_force")

    # ── Rule 3: Privilege escalation ─────────────────────────────
    for ev in events:
        if ev.action == "privilege_add":
            alerts.append("privilege_escalation")
            break
        # Also check keywords in resource/details
        combined = f"{ev.resource or ''} {ev.details}".lower()
        if any(kw in combined for kw in ["admin", "root", "sudo", "privilege", "localgroup administrators"]):
            if ev.action in ("cmd_exec", "process_exec"):
                alerts.append("privilege_escalation")
                break

    # ── Rule 4: Data exfiltration (large transfer) ───────────────
    for ev in events:
        if ev.action == "file_transfer":
            # Try to extract size from details
            size_gb = _extract_size_gb(ev.details)
            if size_gb > 1.0:
                alerts.append("data_exfiltration")
                break

    # ── Rule 5: Suspicious command execution ─────────────────────
    suspicious_cmds = [
        "powershell", "cmd.exe", "wget", "curl", "nc ", "netcat",
        "nmap", "mimikatz", "whoami", "net user", "reg save",
        "certutil", "bitsadmin", "schtasks",
    ]
    for ev in events:
        if ev.action in ("cmd_exec", "process_exec"):
            resource_lower = (ev.resource or "").lower()
            if any(cmd in resource_lower for cmd in suspicious_cmds):
                alerts.append("suspicious_command")
                break

    # ── Rule 6: Off-hours access with high-privilege action ──────
    has_offhours_login = any(
        e.action == "login_success" and (e.timestamp.hour < 6 or e.timestamp.hour > 22)
        for e in events
    )
    has_priv_action = any(
        e.action in ("privilege_add", "db_destructive")
        for e in events
    )
    if has_offhours_login and has_priv_action:
        alerts.append("offhours_privilege_access")

    return list(set(alerts))  # Deduplicate


def _extract_size_gb(details: str) -> float:
    """Try to extract transfer size in GB from details string."""
    if not details:
        return 0.0
    details_upper = details.upper()
    try:
        for unit, divisor in [("GB", 1), ("MB", 1024), ("KB", 1024**2)]:
            if unit in details_upper:
                # Find the number before the unit
                parts = details_upper.split(unit)[0].strip().split()
                if parts:
                    # Get the last token before the unit (likely the number)
                    num_str = parts[-1].replace("SIZE=", "").replace(",", "")
                    return float(num_str) / divisor
    except (ValueError, IndexError):
        pass
    return 0.0
