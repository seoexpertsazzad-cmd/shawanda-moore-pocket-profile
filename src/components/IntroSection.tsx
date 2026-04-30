import { motion } from "framer-motion";
import heroPortrait from "@/assets/hero-portrait.png";
import { ownerName } from "@/lib/profile-data";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

const IntroSection = () => {
  return (
    <section className="w-full bg-[#F8F4EC] py-20 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left — Text */}
        <div className="space-y-8">
          <motion.h2
            {...fade(0)}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0D1B3D] leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Louisiana's Most Trusted Tax Authority — Built From Nothing.
          </motion.h2>

          <motion.p {...fade(0.15)} className="text-base md:text-lg text-[#0D1B3D]/70 leading-relaxed max-w-md">
            <span className="font-bold text-[#0D1B3D]">Royal Financial Services</span> is the home of The Tax Docta —
            16 years of tax preparation, business consulting, financial coaching, and the Royal Tax Box franchise that
            has put 25+ Black entrepreneurs into business for themselves. Education-led. Faith-driven. Family-built.
          </motion.p>

          <motion.div {...fade(0.3)}>
            <a
              href="https://www.thetaxdocta.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border-2 border-[#0D1B3D] text-[#0D1B3D] text-sm font-bold uppercase tracking-widest px-6 py-3 hover:bg-[#C8A14B] hover:border-[#C8A14B] transition-all duration-300"
            >
              Explore Services
            </a>
          </motion.div>
        </div>

        {/* Right — Portrait Card */}
        <motion.div {...fade(0.2)} className="flex justify-center md:justify-end">
          <div className="relative w-[320px] md:w-[380px] aspect-square rounded-2xl overflow-hidden shadow-2xl">
            {/* Portrait */}
            <img
              src={heroPortrait}
              alt={ownerName}
              className="w-full h-full object-cover object-top"
            />

            {/* Gold diagonal block at bottom */}
            <div
              className="absolute bottom-0 left-0 right-0 h-[45%]"
              style={{
                background: "#C8A14B",
                clipPath: "polygon(0 30%, 100% 0%, 100% 100%, 0% 100%)",
              }}
            />

            {/* Brand overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
              <p className="text-[#0D1B3D] text-xs font-bold tracking-[0.2em] uppercase leading-none mb-1">THE</p>
              <p
                className="text-[#0D1B3D] font-black leading-none"
                style={{ fontSize: "clamp(2rem, 6vw, 2.8rem)", fontFamily: "var(--font-heading)" }}
              >
                TAX DOCTA
              </p>
              <div className="mt-2 bg-[#0D1B3D] inline-block px-3 py-1">
                <p className="text-[#C8A14B] text-xs font-bold tracking-[0.25em] uppercase">EST. 2009</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default IntroSection;
