import { motion } from "framer-motion";
import { Activity, Link2, ShieldAlert, ShieldCheck, ShieldQuestion } from "lucide-react";

interface SummaryProps {
    total_logs: number;
    unique_connections: number;
    risk_summary: {
        high: number;
        medium: number;
        low: number;
    };
}

const Summary = ({ total_logs, unique_connections, risk_summary }: SummaryProps) => {
    const cards = [
        {
            label: "TOTAL LOGS",
            value: total_logs,
            icon: Activity,
            color: "text-white",
        },
        {
            label: "UNIQUE CONNECTIONS",
            value: unique_connections,
            icon: Link2,
            color: "text-white",
        },
        {
            label: "HIGH RISK",
            value: risk_summary.high,
            icon: ShieldAlert,
            color: risk_summary.high > 0 ? "text-red-400" : "text-muted-foreground",
        },
        {
            label: "MEDIUM RISK",
            value: risk_summary.medium,
            icon: ShieldQuestion,
            color: risk_summary.medium > 0 ? "text-yellow-400" : "text-muted-foreground",
        },
        {
            label: "LOW RISK",
            value: risk_summary.low,
            icon: ShieldCheck,
            color: risk_summary.low > 0 ? "text-blue-400" : "text-muted-foreground",
        },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {cards.map((card, i) => (
                <motion.div
                    key={card.label}
                    className="relative bg-black border border-primary/10 p-6 overflow-hidden group hover:border-primary/30 transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                >
                    <div className="relative z-10 flex flex-col items-start">
                        <card.icon className="w-5 h-5 text-primary mb-4" strokeWidth={1.5} />
                        <span className={`font-mono text-3xl font-bold ${card.color} mb-2`}>
                            {card.value}
                        </span>
                        <span className="font-mono text-[9px] text-muted-foreground tracking-[0.2em] uppercase">
                            {card.label}
                        </span>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default Summary;
