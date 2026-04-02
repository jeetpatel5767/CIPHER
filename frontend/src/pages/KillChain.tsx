import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import UploadSection from "@/components/killchain/UploadSection";
import EntitySummary from "@/components/killchain/EntitySummary";
import TimelineView from "@/components/killchain/TimelineView";
import { analyzeKillChain, type KillChainResponse } from "@/services/killchainApi";

const KillChain = () => {
    const [analysisData, setAnalysisData] = useState<KillChainResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleAnalyze = async (files: {
        auth_log?: File;
        system_log?: File;
        network_log?: File;
        app_log?: File;
    }) => {
        try {
            setLoading(true);
            setError(null);
            const data = await analyzeKillChain(files);
            setAnalysisData(data);
        } catch (err: any) {
            console.error(err);
            setError(err.message || "Failed to analyze logs");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Navbar />
                <div className="flex flex-col items-center gap-6">
                    <div className="relative w-16 h-16">
                        <div className="absolute inset-0 border-2 border-primary border-t-transparent animate-spin" />
                        <div className="absolute inset-2 border border-primary/30 border-b-transparent animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
                    </div>
                    <p className="font-mono text-sm text-primary uppercase tracking-[0.3em]">
                        RUNNING KILL CHAIN ANALYSIS...
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                        Normalizing → Profiling → Embedding → Correlating → Mapping
                    </p>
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
                                [ INTRUSION DETECTION ]
                            </p>
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-mono font-bold text-white uppercase leading-[1.1] tracking-tight mb-6">
                                KILL <span className="text-primary">CHAIN</span>
                                <br />
                                ANALYSIS
                            </h1>
                            <p className="font-mono text-sm text-muted-foreground uppercase leading-relaxed max-w-2xl">
                                Upload log files to detect multi-stage attack patterns using
                                behavioral profiling, ML embeddings, and MITRE ATT&CK mapping.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Upload Section */}
                <section className="py-8 relative bg-black overflow-hidden">
                    <div className="container relative z-10">
                        <UploadSection onAnalyze={handleAnalyze} loading={loading} />
                    </div>
                </section>

                {/* Error */}
                {error && (
                    <section className="py-4">
                        <div className="container">
                            <div className="border-2 border-red-500/50 bg-red-500/5 p-4">
                                <p className="font-mono text-sm text-red-400">
                                    ⚠ {error}
                                </p>
                            </div>
                        </div>
                    </section>
                )}

                {/* Results */}
                {analysisData && (
                    <>
                        {/* Summary Stats */}
                        <section className="py-8 relative bg-black overflow-hidden grid-overlay">
                            <div className="container relative z-10">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mb-8"
                                >
                                    <p className="font-mono text-xs tracking-[0.3em] text-primary mb-4 uppercase">
                                        [ ANALYSIS OVERVIEW ]
                                    </p>
                                </motion.div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                                    {[
                                        { label: "TOTAL LOGS", value: analysisData.total_logs, color: "text-white" },
                                        { label: "ENTITIES", value: analysisData.entities_analyzed, color: "text-primary" },
                                        { label: "FLAGGED", value: analysisData.flagged_entities, color: analysisData.flagged_entities > 0 ? "text-red-400" : "text-green-400" },
                                    ].map((stat, idx) => (
                                        <motion.div
                                            key={stat.label}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.1 }}
                                            className="border border-white/10 p-6"
                                        >
                                            <p className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground mb-2">
                                                {stat.label}
                                            </p>
                                            <p className={`font-mono text-4xl font-bold ${stat.color}`}>
                                                {stat.value}
                                            </p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Entity Results */}
                        <section className="py-8 relative bg-black overflow-hidden">
                            <div className="container relative z-10">
                                <motion.div className="mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <p className="font-mono text-xs tracking-[0.3em] text-primary mb-2 uppercase">
                                        [ ENTITY ANALYSIS ]
                                    </p>
                                    <h2 className="text-2xl md:text-4xl font-mono font-bold text-white uppercase tracking-tight">
                                        THREAT <span className="text-primary">RESULTS</span>
                                    </h2>
                                </motion.div>
                                <EntitySummary results={analysisData.entity_results} />
                            </div>
                        </section>

                        {/* Global Timeline */}
                        {analysisData.global_timeline.length > 0 && (
                            <section className="py-12 relative bg-black overflow-hidden grid-overlay">
                                <div className="container relative z-10">
                                    <motion.div className="mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                        <h2 className="text-2xl md:text-4xl font-mono font-bold text-white uppercase tracking-tight mb-6">
                                            GLOBAL <span className="text-primary">TIMELINE</span>
                                        </h2>
                                    </motion.div>
                                    <TimelineView
                                        timeline={analysisData.global_timeline}
                                        title="ALL ENTITIES — COMBINED ATTACK FLOW"
                                    />
                                </div>
                            </section>
                        )}
                    </>
                )}
            </main>
        </div>
    );
};

export default KillChain;
