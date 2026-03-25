import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import InputSection from "@/components/demo/InputSection";
import Summary from "@/components/demo/Summary";
import TopThreats from "@/components/demo/TopThreats";
import ResultsList from "@/components/demo/ResultsList";
import { analyzeCSV } from "@/services/api";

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
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    const handleUseSample = () => {
        setFile(null);
        setJsonInput(JSON.stringify(SAMPLE_DATA, null, 2));
    };

    const handleAnalyze = async () => {
        try {
            setLoading(true);

            let data;

            if (file) {
                // CSV flow
                data = await analyzeCSV(file);
            } else {
                // JSON fallback
                data = await fetch("http://127.0.0.1:8000/api/analyze", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: jsonInput,
                }).then((res) => res.json());
            }

            setAnalysisData(data);
        } catch (err) {
            console.error(err);
            alert("Error analyzing logs");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Navbar />
                <div className="flex flex-col items-center gap-6">
                    <div className="w-12 h-12 border-2 border-primary border-t-transparent animate-spin" />
                    <p className="font-mono text-sm text-primary uppercase tracking-[0.3em]">ANALYZING LOGS...</p>
                </div>
            </div>
        );
    }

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
                            onFileSelect={setFile}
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
