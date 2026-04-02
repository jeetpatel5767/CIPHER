import { useState, useCallback } from "react";
import { motion } from "framer-motion";

interface UploadSectionProps {
    onAnalyze: (files: {
        auth_log?: File;
        system_log?: File;
        network_log?: File;
        app_log?: File;
    }) => void;
    loading: boolean;
}

interface FileSlot {
    key: "auth_log" | "system_log" | "network_log" | "app_log";
    label: string;
    description: string;
}

const FILE_SLOTS: FileSlot[] = [
    { key: "auth_log", label: "AUTH LOGS", description: "Login attempts, authentication events" },
    { key: "system_log", label: "SYSTEM LOGS", description: "Process execution, system commands" },
    { key: "network_log", label: "NETWORK LOGS", description: "Firewall, connections, data transfers" },
    { key: "app_log", label: "APP LOGS", description: "Database queries, application events" },
];

const UploadSection = ({ onAnalyze, loading }: UploadSectionProps) => {
    const [files, setFiles] = useState<Record<string, File | undefined>>({});
    const [dragOver, setDragOver] = useState<string | null>(null);

    const handleDrop = useCallback((key: string, e: React.DragEvent) => {
        e.preventDefault();
        setDragOver(null);
        const file = e.dataTransfer.files[0];
        if (file && file.name.endsWith(".csv")) {
            setFiles((prev) => ({ ...prev, [key]: file }));
        }
    }, []);

    const handleFileSelect = useCallback((key: string, e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFiles((prev) => ({ ...prev, [key]: file }));
        }
    }, []);

    const handleRemove = useCallback((key: string) => {
        setFiles((prev) => {
            const next = { ...prev };
            delete next[key];
            return next;
        });
    }, []);

    const fileCount = Object.values(files).filter(Boolean).length;
    const canAnalyze = fileCount > 0 && !loading;

    return (
        <div className="space-y-6">
            {/* File Upload Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FILE_SLOTS.map((slot) => {
                    const file = files[slot.key];
                    const isDraggedOver = dragOver === slot.key;

                    return (
                        <motion.div
                            key={slot.key}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`relative border-2 border-dashed rounded-none p-6 transition-all duration-300 cursor-pointer group ${file
                                    ? "border-primary bg-primary/5"
                                    : isDraggedOver
                                        ? "border-primary bg-primary/10"
                                        : "border-white/10 hover:border-primary/50"
                                }`}
                            onDragOver={(e) => { e.preventDefault(); setDragOver(slot.key); }}
                            onDragLeave={() => setDragOver(null)}
                            onDrop={(e) => handleDrop(slot.key, e)}
                            onClick={() => document.getElementById(`file-${slot.key}`)?.click()}
                        >
                            {/* Grid overlay */}
                            <div
                                className="absolute inset-0 pointer-events-none opacity-[0.03]"
                                style={{
                                    backgroundImage: `
                    linear-gradient(hsl(50 100% 50%) 1px, transparent 1px),
                    linear-gradient(90deg, hsl(50 100% 50%) 1px, transparent 1px)
                  `,
                                    backgroundSize: "20px 20px",
                                }}
                            />

                            <input
                                id={`file-${slot.key}`}
                                type="file"
                                accept=".csv"
                                className="hidden"
                                onChange={(e) => handleFileSelect(slot.key, e)}
                            />

                            <div className="relative z-10">
                                <p className="font-mono text-xs tracking-[0.3em] text-primary mb-2">
                                    [ {slot.label} ]
                                </p>

                                {file ? (
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-mono text-sm text-white truncate max-w-[200px]">
                                                {file.name}
                                            </p>
                                            <p className="font-mono text-xs text-muted-foreground mt-1">
                                                {(file.size / 1024).toFixed(1)} KB
                                            </p>
                                        </div>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleRemove(slot.key); }}
                                            className="font-mono text-xs text-red-400 hover:text-red-300 border border-red-400/30 px-2 py-1 hover:bg-red-400/10 transition-colors"
                                        >
                                            REMOVE
                                        </button>
                                    </div>
                                ) : (
                                    <div>
                                        <p className="font-mono text-sm text-muted-foreground group-hover:text-white/70 transition-colors">
                                            Drop CSV or click to upload
                                        </p>
                                        <p className="font-mono text-xs text-muted-foreground/50 mt-1">
                                            {slot.description}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Analyze Button */}
            <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
            >
                <button
                    onClick={() => canAnalyze && onAnalyze(files as any)}
                    disabled={!canAnalyze}
                    className={`font-mono text-sm uppercase tracking-[0.2em] px-8 py-3 border-2 transition-all duration-300 ${canAnalyze
                            ? "border-primary text-black bg-primary hover:bg-transparent hover:text-primary"
                            : "border-white/10 text-white/30 cursor-not-allowed"
                        }`}
                >
                    {loading ? "ANALYZING..." : "RUN KILL CHAIN ANALYSIS"}
                </button>

                <span className="font-mono text-xs text-muted-foreground">
                    {fileCount}/4 files loaded
                </span>
            </motion.div>
        </div>
    );
};

export default UploadSection;
