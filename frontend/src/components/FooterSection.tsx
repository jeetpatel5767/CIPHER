import { motion } from "framer-motion";
import videoSrc from "@/assets/2.mp4";

const FooterSection = () => {
  return (
    <footer className="border-t border-primary bg-black py-16 pb-12 w-full relative overflow-hidden">
      {/* Background Video */}
      <video
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover grayscale opacity-[0.2] pointer-events-none"
      />

      <div className="container px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between mb-24 gap-12">
          {/* Top Left Branding & Copyright */}
          <div className="flex flex-col gap-10">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-primary" />
              <h3 className="font-mono text-primary text-sm font-bold tracking-[0.2em]">CIPHER</h3>
            </div>

            <div className="font-mono text-[10px] md:text-xs text-muted-foreground leading-relaxed uppercase tracking-wider">
              © 2024 CIPHER.<br />
              ALL RIGHTS RESERVED.
            </div>
          </div>

          {/* Navigation Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 lg:gap-24">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground mb-6 uppercase">MENU</p>
              <ul className="space-y-4 text-xs font-mono text-primary uppercase tracking-wider">
                <li><a href="#about" className="hover:text-white transition-colors">ABOUT</a></li>
                <li><a href="#solutions" className="hover:text-white transition-colors">SOLUTIONS</a></li>
                <li><a href="#industries" className="hover:text-white transition-colors">INDUSTRIES</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">CONTACT US</a></li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground mb-6 uppercase">FOLLOW US</p>
              <ul className="space-y-4 text-xs font-mono text-primary uppercase tracking-wider">
                <li><a href="#" className="hover:text-white transition-colors">LINKEDIN</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TWITTER</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FACEBOOK</a></li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground mb-6 uppercase">CONTACT US</p>
              <ul className="space-y-4 text-xs font-mono text-primary uppercase tracking-wider">
                <li><a href="#" className="hover:text-white transition-colors">EMAIL US</a></li>
                <li><a href="#" className="hover:text-white transition-colors">CALL US</a></li>
                <li><a href="#" className="hover:text-white transition-colors">BOOK A CALL</a></li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground mb-6 uppercase">EXPLORE</p>
              <ul className="space-y-4 text-xs font-mono text-primary uppercase tracking-wider">
                <li><a href="#" className="hover:text-white transition-colors">OUR TEMPLATES</a></li>
                <li><a href="#" className="hover:text-white transition-colors">NUTSDEV</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TEMPLY</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Massive Bottom Branding */}
        <motion.div
          className="flex items-end gap-6 md:gap-12 mt-auto pt-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Big Yellow Square */}
          <div className="w-20 h-20 md:w-40 md:h-40 lg:w-56 lg:h-56 bg-primary flex-shrink-0" />

          {/* Massive CIPHER Text */}
          <h2 className="text-[20vw] font-mono font-bold text-muted-foreground leading-[0.75] tracking-tighter uppercase whitespace-nowrap overflow-hidden">
            CIPHER.
          </h2>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterSection;
