import { motion } from "framer-motion";
import type { TimelineEntry } from "@/services/killchainApi";

interface TimelineViewProps {
    timeline: TimelineEntry[];
    title?: string;
}

const STAGE_COLORS: Record<string, string> = {
    "Initial Access": "#3b82f6",
    "Execution": "#f59e0b",
    "Privilege Escalation": "#ef4444",
    "Lateral Movement": "#8b5cf6",
    "Collection": "#f97316",
    "Exfiltration": "#dc2626",
    "Unknown": "#6b7280",
};

const STAGE_ICONS: Record<string, string> = {
    "Initial Access": "🔐",
    "Execution": "⚡",
    "Privilege Escalation": "🔺",
    "Lateral Movement": "🔀",
    "Collection": "📦",
    "Exfiltration": "📤",
    "Unknown": "❓",
};

const TimelineView = ({ timeline, title = "ATTACK TIMELINE" }: TimelineViewProps) => {
    if (!timeline || timeline.length === 0) {
        return (
            <div className="border border-white/10 p-8 text-center">
                <p className="font-mono text-sm text-muted-foreground">No timeline events detected.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <p className="font-mono text-xs tracking-[0.3em] text-primary uppercase">
                [ {title} ]
            </p>

            <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10" />

                <div className="space-y-0">
                    {timeline.map((entry, idx) => {
                        const color = STAGE_COLORS[entry.stage] || STAGE_COLORS.Unknown;
                        const icon = STAGE_ICONS[entry.stage] || STAGE_ICONS.Unknown;

                        return (
                            <motion.div
                                key={`${entry.step}-${idx}`}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.08, duration: 0.4 }}
                                className="relative flex items-start gap-4 pl-0 py-3 group"
                            >
                                {/* Node dot */}
                                <div
                                    className="relative z-10 flex-shrink-0 w-12 h-12 flex items-center justify-center border-2 transition-all duration-300 group-hover:scale-110"
                                    style={{ borderColor: color, backgroundColor: `${color}15` }}
                                >
                                    <span className="text-lg">{icon}</span>
                                </div>

                                {/* Connector arrow */}
                                {idx < timeline.length - 1 && (
                                    <div
                                        className="absolute left-6 top-12 w-px h-3"
                                        style={{ backgroundColor: color }}
                                    />
                                )}

                                {/* Content */}
                                <div className="flex-1 min-w-0 border border-white/5 p-4 hover:border-white/15 transition-colors">
                                    {/* Header */}
                                    <div className="flex items-center gap-3 mb-2">
                                        <span
                                            className="font-mono text-[10px] tracking-[0.2em] uppercase px-2 py-0.5 border"
                                            style={{ color, borderColor: `${color}40`, backgroundColor: `${color}10` }}
                                        >
                                            {entry.stage}
                                        </span>
                                        <span className="font-mono text-[10px] text-muted-foreground">
                                            STEP {entry.step}
                                        </span>
                                    </div>

                                    {/* Description */}
                                    <p className="font-mono text-sm text-white/90 leading-relaxed">
                                        {entry.description}
                                    </p>

                                    {/* Meta */}
                                    <div className="flex items-center gap-4 mt-2">
                                        <span className="font-mono text-[10px] text-muted-foreground">
                                            {new Date(entry.time).toLocaleTimeString()}
                                        </span>
                                        {entry.entity && (
                                            <span className="font-mono text-[10px] text-primary/70">
                                                @{entry.entity}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default TimelineView;
