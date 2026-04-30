import { motion } from "framer-motion";

const BioSection = () => {
  return (
    <section className="w-full bg-[#F8F4EC] py-20 px-6 text-center">
      <div className="max-w-2xl mx-auto space-y-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-[#0D1B3D] leading-tight"
        >
          Hey, it's Dr. Shawanda — The Tax Docta.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-base md:text-lg text-[#0D1B3D]/70 leading-relaxed"
        >
          <span className="font-bold text-[#0D1B3D]">Dr. Shawanda Moore</span> is the founder & CEO of Royal
          Financial Services, creator of the Royal Tax Box franchise, author of 5+ books on financial literacy,
          and founder of Royal Outreach Non-Profit. HBCU grad of Southern University, Ph.D. from Walden,
          single mom of 8 — and the person putting Black entrepreneurs into the tax business through a
          system that actually works. Faith first. Family always. Community on purpose.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <a
            href="https://www.thetaxdocta.com/post/meet-dr-shawanda-moore"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border-2 border-[#0D1B3D] text-[#0D1B3D] text-sm font-bold uppercase tracking-widest px-8 py-3 hover:bg-[#C8A14B] hover:border-[#C8A14B] transition-all duration-300"
          >
            Read Her Full Story
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default BioSection;
