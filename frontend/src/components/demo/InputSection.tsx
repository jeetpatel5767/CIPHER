import { useRef, useState, DragEvent } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Terminal, FileJson, Upload, FileUp } from "lucide-react";

interface InputSectionProps {
    jsonInput: string;
    onJsonChange: (v: string) => void;
    onUseSample: () => void;
    onAnalyze: () => void;
    onFileSelect: (file: File) => void;
}

const InputSection = ({ jsonInput, onJsonChange, onUseSample, onAnalyze, onFileSelect }: InputSectionProps) => {
    const [isDragging, setIsDragging] = useState(false);
    const [fileName, setFileName] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFile = (file: File) => {
        setFileName(file.name);
        onFileSelect(file);
        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target?.result as string;
            onJsonChange(text);
        };
        reader.readAsText(file);
    };

    const handleDragOver = (e: DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) handleFile(file);
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
    };

    return (
        <motion.div
            className="relative bg-black border border-primary/10 border-t-4 border-t-primary p-8 md:p-12 overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            {/* Localized Yellow Grid */}
            <div
                className="absolute bottom-0 right-0 w-[500px] h-[500px] pointer-events-none opacity-[0.06]"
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
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary flex items-center justify-center">
                        <Terminal className="w-5 h-5 text-black" />
                    </div>
                    <div>
                        <h3 className="font-mono text-xl font-bold text-white uppercase tracking-tight">
                            LOG INPUT
                        </h3>
                        <p className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
                            PASTE LOGS, UPLOAD CSV, OR USE SAMPLE DATA
                        </p>
                    </div>
                </div>

                {/* Drag & Drop Zone */}
                <div
                    className={`relative border-2 border-dashed mb-6 p-8 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all duration-300 ${isDragging
                        ? "border-primary bg-primary/5"
                        : "border-primary/20 hover:border-primary/40"
                        }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".csv,.json,.txt"
                        className="hidden"
                        onChange={handleFileSelect}
                    />
                    <div className="w-12 h-12 border border-primary/30 flex items-center justify-center">
                        {isDragging ? (
                            <FileUp className="w-6 h-6 text-primary animate-pulse" />
                        ) : (
                            <Upload className="w-6 h-6 text-primary/60" />
                        )}
                    </div>
                    <div className="text-center">
                        <p className="font-mono text-xs text-primary/80 uppercase tracking-wider">
                            {isDragging ? "DROP FILE HERE" : "DRAG & DROP FILE HERE"}
                        </p>
                        <p className="font-mono text-[10px] text-muted-foreground mt-1 tracking-wider">
                            OR CLICK TO BROWSE • CSV, JSON, TXT
                        </p>
                    </div>
                    {fileName && (
                        <div className="flex items-center gap-2 mt-2 px-3 py-1.5 border border-primary/30 bg-primary/5">
                            <FileJson className="w-3.5 h-3.5 text-primary" />
                            <span className="font-mono text-[10px] text-primary tracking-wider uppercase">
                                {fileName}
                            </span>
                        </div>
                    )}
                </div>

                <textarea
                    className="w-full h-48 bg-black/80 border border-primary/20 p-4 font-mono text-xs text-primary/80 resize-none focus:outline-none focus:border-primary/50 transition-colors placeholder:text-muted-foreground/50"
                    value={jsonInput}
                    onChange={(e) => onJsonChange(e.target.value)}
                    placeholder='[{"source_ip": "192.168.1.10", "destination_ip": "8.8.8.8", ...}]'
                    spellCheck={false}
                />

                <div className="flex flex-col sm:flex-row gap-4 mt-6">
                    <Button
                        variant="heroOutline"
                        size="lg"
                        className="h-11 px-6 text-sm border-2 border-primary"
                        onClick={onUseSample}
                    >
                        <FileJson className="w-4 h-4 mr-2" />
                        Use Sample Data
                    </Button>
                    <Button
                        variant="hero"
                        size="lg"
                        className="h-11 px-6 text-sm border-2 border-primary"
                        onClick={onAnalyze}
                    >
                        Analyze Logs
                    </Button>
                </div>
            </div>
        </motion.div>
    );
};

export default InputSection;
