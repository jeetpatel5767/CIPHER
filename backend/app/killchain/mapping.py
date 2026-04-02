"""
Stage 11: Attack-Stage Mapping
Maps event actions to MITRE ATT&CK tactic stages.
"""

from typing import Dict


# ── MITRE ATT&CK Tactic Mapping ─────────────────────────────────────

STAGE_MAP: Dict[str, str] = {
    # Initial Access
    "login_success": "Initial Access",
    "login_failed": "Initial Access",

    # Execution
    "cmd_exec": "Execution",
    "process_exec": "Execution",

    # Privilege Escalation
    "privilege_add": "Privilege Escalation",

    # Collection
    "db_query": "Collection",
    "db_destructive": "Collection",

    # Lateral Movement / Connection
    "connection": "Lateral Movement",

    # Exfiltration
    "file_transfer": "Exfiltration",
}

# Ordered stages for timeline display
STAGE_ORDER = [
    "Initial Access",
    "Execution",
    "Privilege Escalation",
    "Lateral Movement",
    "Collection",
    "Exfiltration",
]


def map_action_to_stage(action: str) -> str:
    """Map a normalized action to a MITRE ATT&CK tactic stage."""
    return STAGE_MAP.get(action, "Unknown")


def get_stage_priority(stage: str) -> int:
    """Get the ordinal priority of a stage (lower = earlier in kill chain)."""
    try:
        return STAGE_ORDER.index(stage)
    except ValueError:
        return len(STAGE_ORDER)  # Unknown stages go last


def get_stage_color(stage: str) -> str:
    """Get a display color for a stage (for frontend use)."""
    colors = {
        "Initial Access": "#3b82f6",       # blue
        "Execution": "#f59e0b",            # amber
        "Privilege Escalation": "#ef4444", # red
        "Lateral Movement": "#8b5cf6",     # purple
        "Collection": "#f97316",           # orange
        "Exfiltration": "#dc2626",         # dark red
        "Unknown": "#6b7280",             # gray
    }
    return colors.get(stage, "#6b7280")
