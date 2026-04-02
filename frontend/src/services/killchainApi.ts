/**
 * Kill Chain API service
 * Handles communication with the Kill Chain IDS backend endpoints.
 */

const API_BASE = "http://127.0.0.1:8000/api";

export interface TimelineEntry {
    step: number;
    time: string;
    stage: string;
    action: string;
    description: string;
    entity: string;
    tags: string[];
}

export interface SimilarityResult {
    matched_id: number;
    score: number;
    matched_tags: string[];
    label: string;
}

export interface EntityResult {
    entity: string;
    tags: string[];
    description: string;
    similarity: SimilarityResult | null;
    timeline: TimelineEntry[];
}

export interface KillChainResponse {
    total_logs: number;
    entities_analyzed: number;
    flagged_entities: number;
    entity_results: EntityResult[];
    global_timeline: TimelineEntry[];
}

export interface StageInfo {
    name: string;
    color: string;
    order: number;
}

/**
 * Upload CSV files and run the Kill Chain pipeline.
 */
export async function analyzeKillChain(files: {
    auth_log?: File;
    system_log?: File;
    network_log?: File;
    app_log?: File;
}): Promise<KillChainResponse> {
    const formData = new FormData();

    if (files.auth_log) formData.append("auth_log", files.auth_log);
    if (files.system_log) formData.append("system_log", files.system_log);
    if (files.network_log) formData.append("network_log", files.network_log);
    if (files.app_log) formData.append("app_log", files.app_log);

    const response = await fetch(`${API_BASE}/killchain/analyze`, {
        method: "POST",
        body: formData,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: "Unknown error" }));
        throw new Error(error.detail || `HTTP ${response.status}`);
    }

    return response.json();
}

/**
 * Get MITRE ATT&CK stage metadata.
 */
export async function getStages(): Promise<StageInfo[]> {
    const response = await fetch(`${API_BASE}/killchain/stages`);
    if (!response.ok) throw new Error("Failed to fetch stages");
    return response.json();
}

/**
 * Check pipeline health.
 */
export async function checkHealth(): Promise<{ status: string; milvus_available: boolean }> {
    const response = await fetch(`${API_BASE}/killchain/health`);
    if (!response.ok) throw new Error("Health check failed");
    return response.json();
}
