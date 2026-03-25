import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Globe from "@/components/ui/globe";

const CTASection = () => {
  return (
    <section className="py-12 relative bg-black overflow-hidden grid-overlay">
      <div className="container relative z-10">
        <motion.div
          className="relative bg-black border border-primary/10 border-t-4 border-t-primary p-12 md:p-20 group overflow-hidden min-h-[700px] flex flex-col items-center justify-center text-center transition-all duration-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Card Localized Yellow Grid (Bottom-Right) */}
          <div
            className="absolute bottom-0 right-0 w-[1500px] h-[700px] pointer-events-none opacity-[0.08] transition-opacity"
            style={{
              backgroundImage: `
                linear-gradient(hsl(50 100% 50%) 1px, transparent 1px),
                linear-gradient(90deg, hsl(50 100% 50%) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative z-20 flex flex-col items-center">
            <p className="font-mono text-xs tracking-[0.3em] text-primary mb-6 uppercase">[ TAKE ACTION ]</p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-mono font-bold text-white uppercase mb-8 leading-[1.1] tracking-tight">
              READY TO SECURE
              <br />
              YOUR DIGITAL <span className="text-primary">FRONTIER?</span>
            </h2>
            <p className="font-mono text-sm text-muted-foreground uppercase leading-relaxed mb-12 max-w-xl mx-auto">
              Don't wait for a breach. Take the first step toward impenetrable security today.
            </p>
            <Button variant="cta" size="lg" className="px-12 py-6 text-lg">
              Get Started
            </Button>
          </div>

          {/* Globe at bottom center */}
          <div className="absolute -bottom-1/2 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[800px] opacity-40 pointer-events-none z-10">
            <div className="w-full h-full scale-[0.8] md:scale-100 z-10">
              <Globe />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
