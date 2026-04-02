"""
Kill Chain API Router
FastAPI endpoints for the IDS pipeline.
"""

from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse
from typing import Optional
import pandas as pd
import io

from app.killchain.pipeline import run_pipeline
from app.killchain.mapping import STAGE_ORDER, get_stage_color

router = APIRouter()


@router.post("/killchain/analyze")
async def analyze_killchain(
    auth_log: Optional[UploadFile] = File(None),
    system_log: Optional[UploadFile] = File(None),
    network_log: Optional[UploadFile] = File(None),
    app_log: Optional[UploadFile] = File(None),
):
    """
    Upload CSV log files for Kill Chain analysis.
    At least one file must be provided.
    Accepted file types: auth, system, network, app logs.
    """
    csv_data = {}

    file_map = {
        "auth": auth_log,
        "system": system_log,
        "network": network_log,
        "app": app_log,
    }

    for log_type, file in file_map.items():
        if file is not None:
            try:
                contents = await file.read()
                df = pd.read_csv(io.BytesIO(contents))
                if not df.empty:
                    csv_data[log_type] = df
                    print(f"[API] Read {len(df)} rows from {log_type} log ({file.filename})")
            except Exception as e:
                raise HTTPException(
                    status_code=400,
                    detail=f"Failed to parse {log_type} CSV ({file.filename}): {str(e)}"
                )

    if not csv_data:
        raise HTTPException(
            status_code=400,
            detail="At least one CSV log file must be uploaded."
        )

    try:
        result = run_pipeline(csv_data)
        return result.model_dump()
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Pipeline error: {str(e)}"
        )


@router.get("/killchain/stages")
async def get_stages():
    """Return the list of MITRE ATT&CK stages with colors (for frontend)."""
    return [
        {"name": stage, "color": get_stage_color(stage), "order": idx}
        for idx, stage in enumerate(STAGE_ORDER)
    ]


@router.get("/killchain/health")
async def health_check():
    """Check pipeline health and Milvus connectivity."""
    from app.killchain.milvus_client import is_available
    return {
        "status": "ok",
        "milvus_available": is_available(),
    }
