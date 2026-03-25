import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Target,
    EyeOff,
    Wind,
    Search,
    Play,
    ShieldAlert
} from "lucide-react";

const useCases = [
    {
        id: "01",
        shortTitle: "NETWORK PRIORITIZATION",
        fullTitle: "PRIORITIZING \n HIGH-RISK",
        icon: Target,
        desc1: "This system helps security teams quickly identify which network behaviors require immediate attention. Instead of analyzing thousands of logs manually, it highlights the most suspicious connections based on confidence scoring.",
        desc2: "By focusing on high-risk activities first, analysts can significantly reduce response time and improve overall efficiency in threat investigation workflows."
    },
    {
        id: "02",
        shortTitle: "STEALTH DETECTION",
        fullTitle: "DETECTING STEALTHY AND LOW-VISIBILITY ATTACKS",
        icon: EyeOff,
        desc1: "Many advanced threats operate quietly without triggering traditional alerts. This system detects subtle behavioral patterns such as periodic communication or low-volume data transfers.",
        desc2: "By analyzing these hidden patterns, it enables the detection of attacks that would otherwise remain unnoticed in conventional security systems."
    },
    {
        id: "03",
        shortTitle: "NOISE REDUCTION",
        fullTitle: "REDUCING ALERT FATIGUE\nFOR SECURITY TEAMS",
        icon: Wind,
        desc1: "Security analysts often face an overwhelming number of alerts, many of which are false positives. This system reduces noise by correlating multiple signals before marking something as suspicious.",
        desc2: "As a result, analysts can focus on meaningful findings instead of wasting time on irrelevant alerts, improving productivity and decision-making."
    },
    {
        id: "04",
        shortTitle: "THREAT HUNTING",
        fullTitle: "ASSISTING THREAT HUNTING\nAND INVESTIGATION",
        icon: Search,
        desc1: "The system acts as an intelligent assistant by providing context and reasoning behind each suspicious activity. It explains why a behavior is flagged, making investigations more structured and efficient.",
        desc2: "This enhances the threat hunting process by guiding analysts toward relevant evidence rather than leaving them to manually interpret raw data."
    },
    {
        id: "05",
        shortTitle: "RED TEAM SIMULATION",
        fullTitle: "SUPPORTING RED TEAM\nSIMULATION AND TESTING",
        icon: Play,
        desc1: "Red teamers can use this system to evaluate how their simulated attacks appear from a behavioral detection perspective. It helps them understand which actions are easily detectable.",
        desc2: "This insight allows attackers (in controlled environments) to refine techniques and test the effectiveness of defensive mechanisms more realistically."
    },
    {
        id: "06",
        shortTitle: "ZERO-DAY ANALYSIS",
        fullTitle: "IDENTIFYING UNKNOWN\nBEHAVIORAL PATTERNS",
        icon: ShieldAlert,
        desc1: "Traditional systems fail to detect unknown threats due to lack of signatures. This system uses anomaly detection to identify behaviors that deviate from normal patterns.",
        desc2: "By focusing on behavioral anomalies instead of known signatures, it increases the chances of detecting previously unseen or zero-day attack techniques."
    }
];

const UseCaseSection = () => {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <section className="py-24 relative bg-black overflow-hidden grid-overlay" id="usecase">
            <div className="container relative z-10">
                {/* Section Header */}
                <motion.div
                    className="mb-16 text-left"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <p className="font-mono text-xs tracking-[0.3em] text-primary mb-4">[ USE CASES ]</p>
                    <h2 className="text-3xl md:text-6xl font-mono font-bold text-white uppercase leading-tight">
                        Applied Intelligence for
                        <br />
                        <span className="text-primary">Operational Resilience</span>
                    </h2>
                </motion.div>

                {/* Dashboard Layout */}
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-1">
                    {/* Left Selector (Horizontal Bars) */}
                    <div className="lg:w-1/3 flex flex-col gap-2">
                        {useCases.map((uc, index) => (
                            <button
                                key={uc.id}
                                onClick={() => setActiveTab(index)}
                                className={`flex items-center gap-4 px-6 py-5 border transition-all duration-300 group ${activeTab === index
                                    ? "bg-primary border-primary text-black"
                                    : "bg-black border-primary/20 text-primary/60 hover:border-primary/40 hover:text-primary"
                                    }`}
                            >
                                <uc.icon className={`w-5 h-5 shrink-0 ${activeTab === index ? "text-black" : "text-primary/60 group-hover:text-primary"}`} strokeWidth={1.5} />
                                <span className="font-mono text-sm font-bold tracking-wider text-left">
                                    {uc.shortTitle}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Right Dashboard Area */}
                    <div className="lg:w-2/3 min-h-[400px] border border-primary/20 bg-black relative p-12 flex flex-col justify-start group overflow-hidden">
                        {/* Card Localized Yellow Grid (Matching Services) */}
                        <div
                            className="absolute bottom-0 right-0 w-[800px] h-[800px] pointer-events-none opacity-[0.15] transition-opacity"
                            style={{
                                backgroundImage: `
                      linear-gradient(hsl(50 100% 50%) 1px, transparent 1px),
                      linear-gradient(90deg, hsl(50 100% 50%) 1px, transparent 1px)
                  `,
                                backgroundSize: '40px 40px',
                                maskImage: 'radial-gradient(circle at bottom right, black, transparent 70%)',
                                WebkitMaskImage: 'radial-gradient(circle at bottom right, black, transparent 70%)'
                            }}
                        />

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="relative z-10 flex flex-col justify-start gap-8 mt-4"
                            >
                                {/* Big Title */}
                                <h3 className="text-4xl md:text-6xl font-mono font-bold text-white uppercase leading-[1.05] tracking-tighter whitespace-pre-line">
                                    {useCases[activeTab].fullTitle}
                                </h3>

                                {/* Bottom Text Columns */}
                                <div className="grid md:grid-cols-2 gap-12 max-w-4xl">
                                    <p className="font-mono text-sm text-primary/80 uppercase leading-relaxed">
                                        {useCases[activeTab].desc1}
                                    </p>
                                    <p className="font-mono text-sm text-primary/80 uppercase leading-relaxed">
                                        {useCases[activeTab].desc2}
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Corner Decorators */}
                        <div className="absolute top-0 right-0 w-8 h-[1px] bg-primary/30" />
                        <div className="absolute top-0 right-0 w-[1px] h-8 bg-primary/30" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default UseCaseSection;
