import { motion } from "framer-motion";
import videoSrc from "@/assets/2.mp4";

const FooterVideo = () => {
    return (
        <section className="py-0 relative overflow-hidden bg-black">
            <motion.div
                className="relative w-full h-[50vh] md:h-[90vh] overflow-hidden"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
            >
                {/* Video Background */}
                <video
                    src={videoSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover grayscale brightness-75"
                />

                {/* Yellow Overlay Mask */}
                <div className="absolute inset-0 bg-primary/40 mix-blend-multiply pointer-events-none" />

                {/* Camera HUD Overlay */}
                <div className="absolute inset-0 z-10 p-10 md:p-20 pointer-events-none">
                    {/* Corner Brackets */}
                    <div className="absolute top-10 left-10 w-8 h-8 border-t-2 border-l-2 border-primary" />
                    <div className="absolute top-10 right-10 w-8 h-8 border-t-2 border-r-2 border-primary" />
                    <div className="absolute bottom-10 left-10 w-8 h-8 border-b-2 border-l-2 border-primary" />
                    <div className="absolute bottom-10 right-10 w-8 h-8 border-b-2 border-r-2 border-primary" />

                    {/* Central Crosshair */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="relative w-10 h-10">
                            <div className="absolute top-1/2 left-0 w-full h-px bg-primary/70" />
                            <div className="absolute top-0 left-1/2 w-px h-full bg-primary/70" />
                        </div>
                    </div>

                    {/* HUD Text (Bottom) */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full px-6 text-center">
                        <p className="font-mono text-[10px] md:text-sm tracking-[0.2em] text-primary uppercase max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                            Use CIPHER as and Assitace at the cyber crime scene
                        </p>
                    </div>

                    {/* Status Indicators */}
                    <div className="absolute top-12 left-24 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="font-mono text-[10px] text-primary tracking-widest uppercase">REC</span>
                    </div>
                    <div className="absolute top-12 right-24">
                        <span className="font-mono text-[10px] text-primary tracking-widest uppercase">CH. 02 // SIGNAL-V</span>
                    </div>
                </div>

                {/* Scan Line Animation */}
                <motion.div
                    className="absolute inset-0 bg-primary/5 h-[1px] z-20"
                    animate={{ top: ['0%', '100%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />

                {/* Vignette & Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
                <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.4)]" />
            </motion.div>
        </section>
    );
};

export default FooterVideo;
