import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import InputSection from "@/components/demo/InputSection";
import Summary from "@/components/demo/Summary";
import TopThreats from "@/components/demo/TopThreats";
import ResultsList from "@/components/demo/ResultsList";

const SAMPLE_DATA = {
    total_logs: 5,
    unique_connections: 3,
    risk_summary: {
        high: 0,
        medium: 1,
        low: 0,
    },
    top_threats: [
        {
            source_ip: "192.168.1.20",
            destination_ip: "5.5.5.5",
            connection_count: 3,
            confidence_score: 0.71,
            confidence_level: "Medium",
            reasons: [
                "Consistent communication interval detected (avg: 10.0s, std dev: 0.0)",
                "Low and slow data transfer detected (total: 930 bytes over 20.0s, rate: 46.5 B/s)",
                "Anomalous behavior detected (ML)",
            ],
        },
    ],
    results: [
        {
            source_ip: "192.168.1.20",
            destination_ip: "5.5.5.5",
            connection_count: 3,
            confidence_score: 0.71,
            confidence_level: "Medium",
            reasons: [
                "Consistent communication interval detected (avg: 10.0s, std dev: 0.0)",
                "Low and slow data transfer detected (total: 930 bytes over 20.0s, rate: 46.5 B/s)",
                "Anomalous behavior detected (ML)",
            ],
        },
        {
            source_ip: "192.168.1.10",
            destination_ip: "8.8.8.8",
            connection_count: 1,
            confidence_score: 0,
            confidence_level: "None",
            reasons: [],
        },
        {
            source_ip: "192.168.1.30",
            destination_ip: "1.2.3.4",
            connection_count: 1,
            confidence_score: 0,
            confidence_level: "None",
            reasons: [],
        },
    ],
};

const Demo = () => {
    const [jsonInput, setJsonInput] = useState("");
    const [analysisData, setAnalysisData] = useState<typeof SAMPLE_DATA | null>(null);

    const handleUseSample = () => {
        setJsonInput(JSON.stringify(SAMPLE_DATA, null, 2));
    };

    const handleAnalyze = () => {
        // For now, always use hardcoded sample data
        setAnalysisData(SAMPLE_DATA);
    };

    return (
        <div className="min-h-screen bg-black flex flex-col items-center">
            <Navbar />
            <main className="w-[98%] max-w-8xl flex flex-col gap-0 pt-24">
                {/* Page Header */}
                <section className="py-16 md:py-24 relative bg-black overflow-hidden grid-overlay">
                    <div className="container relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <p className="font-mono text-xs tracking-[0.3em] text-primary mb-4 uppercase">
                                [ NETWORK ANALYSIS ]
                            </p>
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-mono font-bold text-white uppercase leading-[1.1] tracking-tight mb-6">
                                THREAT <span className="text-primary">DETECTION</span>
                                <br />
                                DASHBOARD
                            </h1>
                            <p className="font-mono text-sm text-muted-foreground uppercase leading-relaxed max-w-2xl">
                                Paste your network logs below to analyze for suspicious behavior
                                using AI-assisted threat detection techniques.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Input Section */}
                <section className="py-8 relative bg-black overflow-hidden">
                    <div className="container relative z-10">
                        <InputSection
                            jsonInput={jsonInput}
                            onJsonChange={setJsonInput}
                            onUseSample={handleUseSample}
                            onAnalyze={handleAnalyze}
                        />
                    </div>
                </section>

                {/* Analysis Results (shown after clicking Analyze) */}
                {analysisData && (
                    <>
                        {/* Summary Section */}
                        <section className="py-12 relative bg-black overflow-hidden grid-overlay">
                            <div className="container relative z-10">
                                <motion.div
                                    className="mb-8"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <p className="font-mono text-xs tracking-[0.3em] text-primary mb-2 uppercase">
                                        [ ANALYSIS OVERVIEW ]
                                    </p>
                                    <h2 className="text-2xl md:text-4xl font-mono font-bold text-white uppercase tracking-tight">
                                        SUMMARY
                                    </h2>
                                </motion.div>
                                <Summary
                                    total_logs={analysisData.total_logs}
                                    unique_connections={analysisData.unique_connections}
                                    risk_summary={analysisData.risk_summary}
                                />
                            </div>
                        </section>

                        {/* Top Threats Section */}
                        <section className="py-12 relative bg-black overflow-hidden grid-overlay">
                            <div className="container relative z-10">
                                <TopThreats threats={analysisData.top_threats} />
                            </div>
                        </section>

                        {/* All Results Section */}
                        <section className="py-12 relative bg-black overflow-hidden grid-overlay">
                            <div className="container relative z-10">
                                <ResultsList results={analysisData.results} />
                            </div>
                        </section>
                    </>
                )}
            </main>
        </div>
    );
};

export default Demo;
