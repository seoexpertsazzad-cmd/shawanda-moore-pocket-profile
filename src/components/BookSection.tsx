import { motion } from "framer-motion";

const BookSection = () => {
  return (
    <section className="w-full bg-[#F8F4EC] py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">

        {/* Left — Franchise "Box" graphic */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-shrink-0 w-full max-w-[380px] mx-auto md:mx-0 md:mr-10"
        >
          {/* 3-D wrapper */}
          <div className="relative" style={{ perspective: "1200px" }}>

            {/* Spine (left edge) */}
            <div
              className="absolute left-0 top-[1%] bottom-[1%] w-[32px] z-10"
              style={{
                background: "linear-gradient(to right, #061129, #0D1B3D, #15265A)",
                borderRadius: "3px 0 0 3px",
                transform: "rotateY(-30deg) translateX(-16px) skewY(-1deg)",
                transformOrigin: "right center",
                boxShadow: "-4px 0 12px rgba(0,0,0,0.5)",
              }}
            />

            {/* Cover */}
            <div
              className="relative overflow-hidden"
              style={{
                aspectRatio: "2/3",
                background: "#0D1B3D",
                borderRadius: "0 6px 6px 0",
                boxShadow: "12px 16px 48px rgba(0,0,0,0.45), 4px 4px 0px rgba(0,0,0,0.2), inset -6px 0 16px rgba(0,0,0,0.25)",
                transform: "rotateY(-6deg)",
                transformOrigin: "left center",
              }}
            >
              {/* Dotted texture */}
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage: "radial-gradient(circle, #C8A14B 1.2px, transparent 1.2px)",
                  backgroundSize: "14px 14px",
                }}
              />

              {/* Top label */}
              <div className="absolute top-6 left-0 right-0 px-6 text-center">
                <p className="text-[#C8A14B] text-[11px] font-black uppercase tracking-widest italic">
                  #1 Black-Owned Tax Franchise
                </p>
                <p className="text-[#C8A14B] text-[10px] font-black uppercase tracking-[0.12em] mt-0.5">
                  Built In Louisiana
                </p>
              </div>

              {/* Subtitle */}
              <div className="absolute top-[15%] left-0 right-0 px-6 text-center">
                <p className="text-white/80 text-xs font-semibold leading-snug">
                  A Turnkey System For Aspiring<br />Tax Preparers To Launch Their Own Firm
                </p>
              </div>

              {/* Main title */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
                <p className="text-white text-xl font-black uppercase tracking-[0.35em] leading-none mb-1">THE</p>
                <p
                  className="text-[#C8A14B] font-black uppercase text-center leading-none"
                  style={{ fontSize: "clamp(3rem, 9.5vw, 4.6rem)", letterSpacing: "-0.02em", lineHeight: 0.9 }}
                >
                  ROYAL<br />TAX BOX
                </p>
                <p className="text-white text-2xl font-black uppercase tracking-[0.3em] leading-none mt-3">FRANCHISE</p>
              </div>

              {/* Author */}
              <div className="absolute bottom-6 left-0 right-0 px-6 text-center">
                <p className="text-white text-lg font-black" style={{ fontFamily: "Georgia, serif" }}>
                  Dr. Shawanda Moore
                </p>
                <p className="text-white/50 text-xs mt-0.5 tracking-wide">Ph.D. · CEO, Royal Financial Services</p>
              </div>

              {/* Right-edge page shine */}
              <div className="absolute inset-y-0 right-0 w-[6px] bg-gradient-to-l from-white/10 to-transparent" />
            </div>

            {/* Ground shadow */}
            <div
              className="absolute -bottom-4 left-4 right-4 h-6 rounded-full"
              style={{ background: "radial-gradient(ellipse, rgba(0,0,0,0.3) 0%, transparent 70%)", filter: "blur(6px)" }}
            />

            {/* Floating credibility badges */}
            <div className="absolute right-[-22px] top-[16%] flex flex-col gap-3 z-20">
              <div className="bg-[#C8A14B] text-[#0D1B3D] rounded-full w-[64px] h-[64px] flex flex-col items-center justify-center text-center shadow-xl">
                <p className="text-[7px] font-bold leading-tight">$1M+</p>
                <p className="text-[8px] font-black leading-tight">4 Yrs</p>
                <p className="text-[7px] font-bold leading-tight">Running</p>
              </div>
              <div className="bg-white text-[#0D1B3D] rounded-lg w-[64px] h-[64px] flex flex-col items-center justify-center text-center shadow-xl border border-black/10">
                <p className="text-[6px] font-semibold leading-tight italic">Empower Her</p>
                <p className="text-[8px] font-black leading-tight">Entrepreneur</p>
                <p className="text-[6px] font-semibold leading-tight italic">Of The Year '25</p>
              </div>
              <div className="bg-white text-[#0D1B3D] rounded-full w-[64px] h-[64px] flex flex-col items-center justify-center text-center shadow-xl border border-black/10">
                <p className="text-[6px] font-bold leading-tight uppercase">25+</p>
                <p className="text-[6px] font-bold leading-tight uppercase">Tax Pros</p>
                <p className="text-[6px] font-bold leading-tight uppercase">Coached</p>
                <p className="text-[7px] font-black leading-tight text-[#C8A14B]">Nationally</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right — Text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex-1 space-y-6"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-[#C8A14B]">
            The Royal Tax Box Franchise
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0D1B3D] leading-tight">
            Want To Run Your Own Tax Firm? I'll Show You How.
          </h2>

          <p className="text-[#0D1B3D]/70 text-base md:text-lg leading-relaxed">
            <span className="font-bold text-[#0D1B3D]">Royal Tax Box</span> is the franchise system Dr. Moore built
            after 16 years of running her own tax practice — software, an 8-week curriculum, textbooks, workbooks,
            and 1-on-1 coaching. 25+ partners launched. 10+ have already doubled their revenue. If you have a PTIN
            or EFIN and the drive, the system is the bridge.
          </p>

          <a
            href="https://www.thetaxdocta.com/franchise"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#C8A14B] text-[#0D1B3D] text-sm font-bold uppercase tracking-widest px-8 py-3 hover:bg-[#A6852E] transition-colors duration-200"
          >
            Apply To Become A Partner
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default BookSection;
