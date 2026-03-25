import { motion } from "framer-motion";

const cards = [
  {
    title: "Problem",
    subtitle: "LIMITATIONS OF TRADITIONAL SECURITY SYSTEMS",
    text: "THEY RELY HEAVILY ON STATIC RULES AND SIGNATURES, GENERATE HIGH VOLUMES OF FALSE ALERTS, FAIL TO DETECT UNKNOWN OR STEALTHY ATTACKS, AND LACK CONTEXTUAL UNDERSTANDING OF BEHAVIOR.",
  },
  {
    title: "Solution",
    subtitle: "HUMAN-INSPIRED THREAT HUNTING APPROACH",
    text: "IT MODELS REAL ANALYST THINKING PATTERNS, USES BEHAVIORAL ANALYSIS INSTEAD OF FIXED RULES, APPLIES MULTIPLE HUNTING TECHNIQUES SIMULTANEOUSLY, AND GENERATES EXPLAINABLE, CONFIDENCE-BASED RESULTS.",
  },
];

const AboutSection = () => {
  return (
    <section className="py-20 md:py-32 grid-overlay relative" id="about">
      <div className="container">
        <motion.p
          className="font-mono text-xs tracking-[0.3em] text-primary mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          [ ABOUT CIPHER ]
        </motion.p>

        <motion.h2
          className="text-3xl md:text-5xl lg:text-6xl font-bold max-w-5xl mb-16 leading-tight uppercase font-mono"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          BEYOND ALERTS.
          <br />
          <span className="text-primary">BEYOND RULES.</span>
          <br />
          INTELLIGENT THREAT HUNTING
          <br />
          <span className="text-muted-foreground">BUILT TO DETECT THE UNKNOWN.</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              className="relative border-2 border-primary bg-black p-8 md:p-10 group overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              {/* Card Localized Yellow Grid (Bottom-Right) */}
              <div
                className="absolute bottom-0 right-0 w-64 h-64 pointer-events-none"
                style={{
                  backgroundImage: `
                    linear-gradient(hsl(50 100% 50% / 0.15) 1px, transparent 1px),
                    linear-gradient(90deg, hsl(50 100% 50% / 0.15) 1px, transparent 1px)
                  `,
                  backgroundSize: '24px 24px',
                  maskImage: 'radial-gradient(circle at bottom right, black, transparent)',
                  WebkitMaskImage: 'radial-gradient(circle at bottom right, black, transparent)'
                }}
              />

              <div className="relative z-10 flex flex-col">
                <h3 className="text-3xl font-bold mb-16 font-mono text-primary flex items-center gap-3">
                  <span className="text-primary/50 text-xl">/</span>
                  {card.title.toUpperCase()}
                </h3>

                <h4 className="text-lg font-bold font-mono text-white uppercase tracking-tight leading-snug">
                  {card.subtitle}
                </h4>

                <p className="text-muted-foreground font-mono text-sm tracking-wider leading-relaxed uppercase">
                  {card.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
