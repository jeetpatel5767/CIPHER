import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Globe from "@/components/ui/globe";

const HeroSection = () => {
  return (
    <section className="relative min-h-[calc(100vh-6rem)] flex items-center overflow-hidden bg-black" id="hero">
      {/* Background Yellow Grid Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(50 100% 50%) 1px, transparent 1px),
            linear-gradient(90deg, hsl(50 100% 50%) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Radial Gradient for depth */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/40 to-black pointer-events-none" />

      {/* Main Content Area */}
      <div className="container relative z-10 py-20 md:py-0">
        <div className="max-w-5xl flex flex-col justify-start mt-[-100px]">
          {/* Main Headline */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-mono tracking-tighter leading-[0.85] mb-4 text-white uppercase"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            AI-ASSISTED
            <br />
            <span className="text-primary">HUMAN-INSPIRED</span>
            <br />
            THREAT HUNTING
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="font-mono text-xs md:text-sm tracking-widest text-muted-foreground mb-8 uppercase max-w-2xl leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Detecting suspicious behavior by mimicking how real security analysts think — not just relying on static alerts.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Button variant="hero" size="lg" className="h-11 px-6 text-sm border-2 border-primary hover:bg-black hover:text-primary transition-all duration-300">
              View Live Demo
            </Button>
            <Link to="/demo">
              <Button variant="heroOutline" size="lg" className="h-11 px-6 text-sm border-2 border-primary hover:bg-primary hover:text-black transition-all duration-300">
                Explore Project
              </Button>
            </Link>
            <Link to="/killchain">
              <Button variant="heroOutline" size="lg" className="h-11 px-6 text-sm border-2 border-primary hover:bg-primary hover:text-black transition-all duration-300">
                Kill Chain
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>


      {/* Corner Accents */}
      <div className="absolute top-10 right-5 w-20 h-20 border-t border-r border-primary/20 pointer-events-none" />
      <div className="absolute bottom-10 left-5 w-20 h-20 border-b border-l border-primary/20 pointer-events-none" />

      <div className="absolute bottom-0 right-[200px] w-[500px] h-[500px] ">
        <Globe />
      </div>
    </section>
  );
};

export default HeroSection;

