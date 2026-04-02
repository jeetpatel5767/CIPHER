import { motion } from "framer-motion";
import type { EntityResult } from "@/services/killchainApi";
import TimelineView from "./TimelineView";

interface EntitySummaryProps {
    results: EntityResult[];
}

const TAG_COLORS: Record<string, string> = {
    multiple_failed_logins: "#ef4444",
    login_after_brute_force: "#dc2626",
    privilege_escalation: "#f97316",
    data_exfiltration: "#dc2626",
    suspicious_command: "#f59e0b",
    unusual_time: "#8b5cf6",
    high_db_usage: "#f97316",
    excessive_login_attempts: "#ef4444",
    destructive_db_operations: "#dc2626",
    rapid_activity_burst: "#f59e0b",
    offhours_privilege_access: "#dc2626",
};

const EntitySummary = ({ results }: EntitySummaryProps) => {
    const flaggedResults = results.filter((r) => r.tags.length > 0);
    const cleanResults = results.filter((r) => r.tags.length === 0);

    return (
        <div className="space-y-6">
            {/* Flagged Entities */}
            {flaggedResults.map((result, idx) => (
                <motion.div
                    key={result.entity}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative border border-red-500/20 bg-red-500/[0.02] overflow-hidden"
                >
                    {/* Grid overlay */}
                    <div
                        className="absolute inset-0 pointer-events-none opacity-[0.02]"
                        style={{
                            backgroundImage: `
                linear-gradient(hsl(0 100% 50%) 1px, transparent 1px),
                linear-gradient(90deg, hsl(0 100% 50%) 1px, transparent 1px)
              `,
                            backgroundSize: "30px 30px",
                        }}
                    />

                    <div className="relative z-10 p-6">
                        {/* Entity Header */}
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-red-500 animate-pulse" />
                                <h3 className="font-mono text-lg text-white uppercase tracking-wider">
                                    {result.entity}
                                </h3>
                                <span className="font-mono text-[10px] text-red-400 border border-red-400/30 px-2 py-0.5 uppercase">
                                    {result.tags.length} threat{result.tags.length > 1 ? "s" : ""}
                                </span>
                            </div>

                            {result.similarity && result.similarity.label !== "milvus_unavailable" && (
                                <span className="font-mono text-[10px] text-muted-foreground border border-white/10 px-2 py-0.5">
                                    SIM: {(result.similarity.score * 100).toFixed(0)}%
                                </span>
                            )}
                        </div>

                        {/* Description */}
                        <p className="font-mono text-sm text-white/70 mb-4 leading-relaxed">
                            {result.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-6">
                            {result.tags.map((tag) => {
                                const color = TAG_COLORS[tag] || "#6b7280";
                                return (
                                    <span
                                        key={tag}
                                        className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 border"
                                        style={{
                                            color,
                                            borderColor: `${color}40`,
                                            backgroundColor: `${color}10`,
                                        }}
                                    >
                                        {tag.replace(/_/g, " ")}
                                    </span>
                                );
                            })}
                        </div>

                        {/* Entity Timeline */}
                        {result.timeline.length > 0 && (
                            <TimelineView
                                timeline={result.timeline}
                                title={`${result.entity} — KILL CHAIN`}
                            />
                        )}
                    </div>
                </motion.div>
            ))}

            {/* Clean Entities (collapsed) */}
            {cleanResults.length > 0 && (
                <div className="border border-white/5 p-4">
                    <p className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em] mb-2">
                        [ {cleanResults.length} ENTITIES — NO THREATS DETECTED ]
                    </p>
                    <div className="flex flex-wrap gap-3">
                        {cleanResults.map((r) => (
                            <span
                                key={r.entity}
                                className="font-mono text-xs text-green-400/60 border border-green-400/10 px-2 py-1"
                            >
                                ✓ {r.entity}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default EntitySummary;
