import { motion } from "framer-motion";

const capabilities = [
  "REAL-TIME THREAT HUNTING",
  "BEHAVIORAL ANOMALY DETECTION",
  "ZERO-DAY PROTECTION",
  "STEALTH EXFILTRATION GUARD",
  "AI-POWERED ANALYSIS",
  "24/7 AUTONOMOUS MONITORING",
  "NETWORK FORENSICS",
  "CLOUD DECEPTION ENGINE",
  "VULNERABILITY SHORING",
  "QUANTUM-DASH ENCRYPTION",
];

const CapabilitiesStrip = () => {
  // Triple the items to ensure seamless loop
  const tickerItems = [...capabilities, ...capabilities, ...capabilities];

  return (
    <div className="w-full bg-primary/10 border-t-4 border-t-primary overflow-hidden py-3 select-none border-b border-primary/20 relative noise-texture backdrop-blur-[2px]">
      <div className="flex whitespace-nowrap">
        <motion.div
          className="flex items-center gap-20 pr-20"
          animate={{
            x: [0, -100 + "%"],
          }}
          transition={{
            duration: 120,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {tickerItems.map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center gap-20">
              <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-white uppercase whitespace-nowrap">
                {item}
              </span>
              <div className="w-1.5 h-1.5 bg-primary shrink-0 shadow-[0_0_8px_hsl(50_100%_50%_/_0.2)]" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default CapabilitiesStrip;
