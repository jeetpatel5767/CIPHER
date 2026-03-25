import { motion } from "framer-motion";

const techItems = [
    { name: "React", category: "Frontend" },
    { name: "Tailwind CSS", category: "Styling" },
    { name: "FastAPI (Python)", category: "Backend" },
    { name: "Pandas, NumPy", category: "Data Analysis" },
    { name: "Scikit-learn", category: "Machine Learning" },
    { name: "Modular Engine", category: "Core" },
];

const TechStack = () => {
    return (
        <section className="py-24 relative overflow-hidden bg-black grid-overlay" id="tech-stack">
            <div className="container relative z-10">
                {/* Header */}
                <div className="text-center mb-20">
                    <motion.p
                        className="font-mono text-xs tracking-[0.3em] text-primary mb-4"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        [ TECH STACK ]
                    </motion.p>
                    <motion.h2
                        className="text-2xl md:text-5xl font-mono font-bold text-white uppercase tracking-tight"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Tools used to build the solution
                    </motion.h2>
                </div>

                {/* Tech Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-32 relative">
                    {techItems.map((item, i) => (
                        <motion.div
                            key={item.name}
                            className="relative p-7 border-2 border-primary/20 bg-black/50 backdrop-blur-sm group overflow-hidden"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}

                        >
                            {/* Corner Accents */}
                            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div className="relative z-10">
                                <p className="font-mono text-[10px] text-primary/60 mb-1 tracking-widest uppercase">
                                    {item.category}
                                </p>
                                <h3 className="font-mono text-lg font-bold text-white uppercase">
                                    {item.name}
                                </h3>
                            </div>

                            {/* Card Localized Yellow Grid (Bottom-Right) */}
                            <div
                                className="absolute bottom-0 right-0 w-32 h-32 pointer-events-none opacity-[0.08] transition-opacity"
                                style={{
                                    backgroundImage: `
                                        linear-gradient(hsl(50 100% 50%) 1px, transparent 1px),
                                        linear-gradient(90deg, hsl(50 100% 50%) 1px, transparent 1px)
                                    `,
                                    backgroundSize: '16px 16px',
                                    maskImage: 'radial-gradient(circle at bottom right, black, transparent 70%)',
                                    WebkitMaskImage: 'radial-gradient(circle at bottom right, black, transparent 70%)'
                                }}
                            />
                        </motion.div>
                    ))}

                    {/* Animated Connecting Lines (Restored version) */}
                    <div className="absolute top-full left-0 w-full h-32 pointer-events-none overflow-visible">
                        <svg className="w-full h-full" viewBox="0 0 1000 120" preserveAspectRatio="none">
                            <defs>
                                <linearGradient id="line-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
                                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
                                </linearGradient>
                            </defs>
                            {/* Central funnel curves */}
                            <path d="M166,0 C166,80 500,80 500,120" stroke="url(#line-gradient)" strokeWidth="1" fill="none" className="opacity-40" />
                            <path d="M500,0 C500,80 500,80 500,120" stroke="hsl(var(--primary))" strokeWidth="1" fill="none" className="opacity-50" />
                            <path d="M833,0 C833,80 500,80 500,120" stroke="url(#line-gradient)" strokeWidth="1" fill="none" className="opacity-40" />

                            {/* Animation dots */}
                            <motion.circle r="2" fill="hsl(var(--primary))"
                                animate={{ pathOffset: [0, 1] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                style={{ offsetPath: "path('M166,0 C166,80 500,80 500,120')" }}
                            />
                            <motion.circle r="2" fill="hsl(var(--primary))"
                                animate={{ pathOffset: [0, 1] }}
                                transition={{ duration: 2.5, repeat: Infinity, ease: "linear", delay: 1 }}
                                style={{ offsetPath: "path('M500,0 C500,80 500,80 500,120')" }}
                            />
                            <motion.circle r="2" fill="hsl(var(--primary))"
                                animate={{ pathOffset: [0, 1] }}
                                transition={{ duration: 3.5, repeat: Infinity, ease: "linear", delay: 0.5 }}
                                style={{ offsetPath: "path('M833,0 C833,80 500,80 500,120')" }}
                            />
                        </svg>
                    </div>
                </div>

                {/* Central Engine Logo */}
                <div className="text-center mt-8">
                    <motion.div
                        className="inline-flex flex-col items-center gap-4"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                    >
                        <div className="w-16 h-16 border-2 border-primary bg-primary flex items-center justify-center p-2 relative group">
                            <div className="w-full h-full bg-black group-hover:rotate-90 transition-transform duration-500" />
                        </div>
                        <h2 className="font-mono text-3xl font-bold tracking-[0.4em] text-white">
                            CIPHER
                        </h2>
                    </motion.div>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        </section>
    );
};

export default TechStack;
