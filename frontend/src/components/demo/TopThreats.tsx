import { motion } from "framer-motion";
import ThreatCard from "./ThreatCard";

interface Threat {
    source_ip: string;
    destination_ip: string;
    connection_count: number;
    confidence_score: number;
    confidence_level: string;
    reasons: string[];
}

interface TopThreatsProps {
    threats: Threat[];
}

const TopThreats = ({ threats }: TopThreatsProps) => {
    if (threats.length === 0) return null;

    return (
        <div>
            <motion.div
                className="mb-8"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <p className="font-mono text-xs tracking-[0.3em] text-primary mb-2 uppercase">
                    [ PRIORITY ALERTS ]
                </p>
                <h2 className="text-2xl md:text-4xl font-mono font-bold text-white uppercase tracking-tight">
                    TOP THREATS
                </h2>
            </motion.div>

            <div className="grid gap-6">
                {threats.map((threat, i) => (
                    <ThreatCard key={i} {...threat} />
                ))}
            </div>
        </div>
    );
};

export default TopThreats;
