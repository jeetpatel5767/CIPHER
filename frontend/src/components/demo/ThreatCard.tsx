import { motion } from "framer-motion";
import { AlertTriangle, Shield } from "lucide-react";

interface ThreatCardProps {
    source_ip: string;
    destination_ip: string;
    connection_count: number;
    confidence_score: number;
    confidence_level: string;
    reasons: string[];
}

const levelColors: Record<string, string> = {
    High: "bg-red-500/20 text-red-400 border-red-500/40",
    Medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40",
    Low: "bg-blue-500/20 text-blue-400 border-blue-500/40",
};

/**
 * Highlights numeric/metric values in reason strings.
 * Matches patterns like: 10.0s, 46.5 B/s, 930 bytes, 0.0, 20.0s, etc.
 */
const highlightMetrics = (reason: string) => {
    const parts = reason.split(/(\d+[\d.,]*\s*(?:s|ms|B\/s|bytes|%|connections)?)/g);
    return parts.map((part, i) => {
        if (/^\d+[\d.,]*\s*(?:s|ms|B\/s|bytes|%|connections)?$/.test(part)) {
            return (
                <span
                    key={i}
                    className="inline-flex items-center px-1.5 py-0.5 mx-0.5 bg-primary/15 border border-primary/30 text-primary font-bold tracking-tight"
                >
                    {part}
                </span>
            );
        }
        return part;
    });
};

const ThreatCard = ({
    source_ip,
    destination_ip,
    connection_count,
    confidence_score,
    confidence_level,
    reasons,
}: ThreatCardProps) => {
    const colorClass = levelColors[confidence_level] || "bg-primary/20 text-primary border-primary/40";

    return (
        <motion.div
            className="relative bg-black border border-primary/10 border-t-4 border-t-primary p-8 group overflow-hidden hover:border-primary/30 transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            {/* Localized Yellow Grid with Blur Mask */}
            <div
                className="absolute bottom-0 right-0 w-[800px] h-[300px] pointer-events-none opacity-[0.1] transition-opacity"
                style={{
                    backgroundImage: `
            linear-gradient(hsl(50 100% 50%) 1px, transparent 1px),
            linear-gradient(90deg, hsl(50 100% 50%) 1px, transparent 1px)
          `,
                    backgroundSize: "40px 40px",
                    maskImage: "radial-gradient(circle at bottom right, black, transparent 70%)",
                    WebkitMaskImage: "radial-gradient(circle at bottom right, black, transparent 70%)",
                }}
            />

            <div className="relative z-10">
                {/* Header: Badge + IPs */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                    <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 border text-[10px] font-mono tracking-widest uppercase w-fit ${colorClass}`}
                    >
                        <AlertTriangle className="w-3 h-3" />
                        {confidence_level}
                    </span>

                    <h3 className="font-mono text-lg md:text-xl font-bold text-white tracking-tight">
                        {source_ip}{" "}
                        <span className="text-primary mx-2">→</span>{" "}
                        {destination_ip}
                    </h3>
                </div>

                {/* Stats Row */}
                <div className="flex flex-wrap gap-6 mb-8">
                    <div className="flex flex-col">
                        <span className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
                            CONNECTIONS
                        </span>
                        <span className="font-mono text-2xl font-bold text-white">
                            {connection_count}
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
                            CONFIDENCE SCORE
                        </span>
                        <span className="font-mono text-2xl font-bold text-primary">
                            {confidence_score.toFixed(2)}
                        </span>
                    </div>
                </div>

                {/* Reasons */}
                <div>
                    <p className="font-mono text-[10px] text-muted-foreground tracking-[0.2em] uppercase mb-4">
                        REASONS
                    </p>
                    <ul className="space-y-3">
                        {reasons.map((reason, i) => (
                            <li
                                key={i}
                                className="flex items-start gap-3 font-mono text-xs text-primary/80 leading-relaxed"
                            >
                                <Shield className="w-3.5 h-3.5 mt-0.5 text-primary flex-shrink-0" />
                                <span>{highlightMetrics(reason)}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.div>
    );
};

export default ThreatCard;
