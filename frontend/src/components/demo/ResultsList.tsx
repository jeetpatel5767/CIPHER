import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import ThreatCard from "./ThreatCard";

interface Result {
    source_ip: string;
    destination_ip: string;
    connection_count: number;
    confidence_score: number;
    confidence_level: string;
    reasons: string[];
}

interface ResultsListProps {
    results: Result[];
}

const NormalCard = ({ source_ip, destination_ip }: { source_ip: string; destination_ip: string }) => (
    <motion.div
        className="relative bg-black border border-primary/10 p-6 overflow-hidden hover:border-primary/20 transition-all duration-300"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
    >
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="font-mono text-base font-bold text-white tracking-tight">
                {source_ip}{" "}
                <span className="text-primary mx-2">→</span>{" "}
                {destination_ip}
            </h3>

            <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500/70" />
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                    No suspicious activity detected
                </span>
            </div>
        </div>
    </motion.div>
);

const ResultsList = ({ results }: ResultsListProps) => {
    return (
        <div>
            <motion.div
                className="mb-8"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <p className="font-mono text-xs tracking-[0.3em] text-primary mb-2 uppercase">
                    [ FULL ANALYSIS ]
                </p>
                <h2 className="text-2xl md:text-4xl font-mono font-bold text-white uppercase tracking-tight">
                    ALL CONNECTIONS
                </h2>
            </motion.div>

            <div className="grid gap-4">
                {results.map((result, i) => {
                    if (result.confidence_score === 0) {
                        return (
                            <NormalCard
                                key={i}
                                source_ip={result.source_ip}
                                destination_ip={result.destination_ip}
                            />
                        );
                    }
                    return <ThreatCard key={i} {...result} />;
                })}
            </div>
        </div>
    );
};

export default ResultsList;
