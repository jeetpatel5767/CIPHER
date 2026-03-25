import { motion } from "framer-motion";
import { Check, Shield, Zap, Search, BarChart3, Radio } from "lucide-react";

const services = [
  {
    num: "01",
    title: "HUMAN-INSPIRED\nTHREAT HUNTING",
    desc: "Advanced methodologies modeled after human investigative logic to identify stealthy network activities and rare pattern shifts that typical rule-based systems bypass.",
    icon: Search,
    tags: ["RARE DESTINATION", "BEACONING SCAN", "PATTERN ANALYSIS", "SIDE-CHANNEL SCAN", "HEURISTIC ENGINE"]
  },
  {
    num: "02",
    title: "LOW-AND-SLOW\nEXFILTRATION GUARD",
    desc: "Persistent monitoring for low-volume data transfer patterns that signify unauthorized sensitive data movement and potential stealthy breaches.",
    icon: Radio,
    tags: ["STEALTH MONITORING", "ANOMALY DETECTION", "LEAK PREVENTION", "TRAFFIC BASELINING", "DATA FLOW LOGS"]
  },
  {
    num: "03",
    title: "MACHINE LEARNING\nBEHAVIORAL CORE",
    desc: "Utilizing unsupervised learning to identify abnormal behavior that does not match predefined patterns or known attack signatures in real-time.",
    icon: Zap,
    tags: ["ZERO-DAY DEFENSE", "DYNAMIC BASELINING", "NEURAL SCORING", "MODEL DRIFT TRACK", "AUTO-ENCODER"]
  },
  {
    num: "04",
    title: "MULTIPLE SIGNAL\nCONFIDENCE ENGINE",
    desc: "Synthesizing thousands of security signals to generate normalized confidence scores and explainable reasoning for every detection event.",
    icon: BarChart3,
    tags: ["SIGNAL FUSION", "EXPLAINABLE AI", "PRECISION SCORING", "RISK QUANT", "NORMALIZED METRICS"]
  },
];

const ServicesSection = () => {
  return (
    <section className="py-24 relative bg-black overflow-hidden grid-overlay" id="services">
      <div className="container relative z-10">
        <motion.div
          className="mb-20 text-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-xs tracking-[0.3em] text-primary mb-4">[ CORE CAPABILITIES ]</p>
          <h2 className="text-3xl md:text-6xl font-mono font-bold text-white uppercase leading-tight">
            Smarter security through
            <br />
            <span className="text-primary">INTELLIGENT BEHAVIORAL ANALYSIS</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((s, i) => (
            <motion.div
              key={s.num}
              className="relative bg-black border border-primary/10 border-t-4 border-t-primary pt-12 pb-12 pr-10 pl-8 group overflow-hidden min-h-[480px] flex flex-col justify-between hover:border-primary/30 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Card Localized Yellow Grid (Bottom-Right) */}
              <div
                className="absolute bottom-0 right-0 w-[500px] h-[500px] pointer-events-none opacity-[0.08] transition-opacity"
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

              <div className="relative z-10">
                {/* Icon Box (Thinner) */}
                <div className="w-12 h-12 bg-primary flex items-center justify-center mb-10 relative rounded-sm">
                  <s.icon className="w-6 h-6 text-black" strokeWidth={1.5} />
                </div>

                {/* Content */}
                <h3 className="text-3xl md:text-4xl font-mono font-bold text-white uppercase mb-8 leading-[1.1] whitespace-pre-line tracking-tight">
                  {s.title}
                </h3>

                <p className="font-mono text-sm text-primary/70 uppercase leading-relaxed mb-12 max-w-xl">
                  {s.desc}
                </p>
              </div>

              {/* Footer Tags */}
              <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
                {s.tags.map((tag) => (
                  <div
                    key={tag}
                    className="flex items-center gap-1.5 border border-primary/20 bg-primary/[0.03] px-2.5 py-1.5"
                  >
                    <Check className="w-3 h-3 text-primary" strokeWidth={2.5} />
                    <span className="font-mono text-[9px] tracking-wider text-primary uppercase">
                      {tag}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
