import { motion } from "framer-motion";
import j_img from "@/assets/Jeet.png";

const stats = [
  { label: "YEARS OF EXPERIENCE", value: "06" },
  { label: "SUCCESSFUL PROJECTS", value: "200+" },
  { label: "SECURITY ASSESSMENTS", value: "360+" },
  { label: "AI MODELS BUILT", value: "150+" },
];

const TeamSection = () => {
  return (
    <section className="py-20 md:py-32 relative grid-overlay" id="team">
      <div className="container">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-xs tracking-[0.3em] text-primary mb-4">[ ABOUT BUILDER ]</p>
          <h2 className="text-3xl md:text-5xl font-bold">
            THE BRILLIANT MIND
            <br />
            <span className="text-muted-foreground">BEHIND CIPHER</span>
          </h2>
        </motion.div>

        <motion.div
          className="relative border border-primary/20 bg-black/60 overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Card Localized Yellow Grid */}
          <div
            className="absolute bottom-0 right-0 w-full h-full pointer-events-none opacity-[0.05]"
            style={{
              backgroundImage: `
                linear-gradient(hsl(50 100% 50%) 1px, transparent 1px),
                linear-gradient(90deg, hsl(50 100% 50%) 1px, transparent 1px)
              `,
              backgroundSize: '32px 32px',
              maskImage: 'radial-gradient(circle at center, black, transparent 80%)',
              WebkitMaskImage: 'radial-gradient(circle at center, black, transparent 80%)'
            }}
          />

          <div className="flex flex-col md:flex-row relative z-10">
            {/* Left Content */}
            <div className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h3 className="text-4xl md:text-5xl font-bold mb-2 tracking-tight">JEET BHENSDADIA</h3>
                <p className="text-primary font-mono text-sm tracking-[0.2em] mb-8">AI + CYBER RESEARCHER</p>

                <p className="text-muted-foreground text-lg leading-relaxed mb-12 max-w-xl italic">
                  "Built by a cybersecurity enthusiast focused on offensive security, AI-assisted systems, and real-world threat simulation. Jeet bridges the gap between sophisticated neural architectures and hard-hitting tactical security implementations."
                </p>

                <div className="grid grid-cols-2 gap-x-12 gap-y-10">
                  {stats.map((stat, i) => (
                    <div key={i} className="group">
                      <p className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform origin-left duration-300">
                        {stat.value}
                      </p>
                      <p className="text-[10px] font-mono tracking-[0.2em] text-muted-foreground group-hover:text-primary transition-colors">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Image */}
            <div className="w-full md:w-[45%] lg:w-[40%] h-[400px] md:h-auto relative overflow-hidden bg-black border-l border-border">
              <motion.div
                className="w-full h-full relative"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.7 }}
              >
                <img
                  src={j_img}
                  alt="Jeet Bhensdadia"
                  className="w-full h-full object-cover grayscale brightness-[0.4] contrast-[1.2] sepia-[1] hue-rotate-[15deg] saturate-[3]"
                />

                {/* HUD Elements */}
                <div className="absolute inset-0 p-6 pointer-events-none">
                  {/* Corner Brackets */}
                  <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-primary" />
                  <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-primary" />
                  <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-primary" />
                  <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-primary" />

                  {/* Digital Artifacts */}
                  <div className="absolute top-1/2 left-6 -translate-y-1/2 h-20 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />
                  <div className="absolute bottom-10 right-10">
                    <p className="font-mono text-[8px] text-primary/40 tracking-[0.3em] vertical-text transform rotate-180 uppercase">
                      BUILDER // VERIFIED
                    </p>
                  </div>
                </div>

                {/* Yellow Tint Overlay */}
                <div className="absolute inset-0 bg-primary/30 mix-blend-multiply pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;
