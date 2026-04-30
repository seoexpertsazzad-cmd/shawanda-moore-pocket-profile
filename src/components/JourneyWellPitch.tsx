import { motion } from "framer-motion";

const JourneyWellPitch = () => {
  return (
    <section className="w-full bg-[#0D1B3D] py-24 px-6 md:px-16">
      <div className="max-w-4xl mx-auto text-center space-y-8">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm font-bold uppercase tracking-widest text-[#C8A14B]"
        >
          A Message for Shawanda
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-white leading-tight"
        >
          Shawanda — your problem isn't content.
          <br />
          It's distribution.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-white/70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
        >
          11,246 Instagram posts. 16 years in business. $1M+ revenue four years running. National press from
          Yahoo Finance to Black Enterprise. And <span className="text-[#C8A14B] font-semibold">3,127
          Instagram followers</span>. That's not a content problem. That's a distribution problem.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-white/70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
        >
          At <span className="text-white font-semibold">JourneyWell</span>, we help professional service firms
          like yours turn the expertise you already have — your 16 years, your franchise, your national press —
          into a content engine that brings the right clients and the right Royal Tax Box partners directly to
          you. No more posting into the void.
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="w-16 h-[2px] bg-[#C8A14B] mx-auto"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-white font-semibold text-lg md:text-xl"
        >
          If this resonates, let's get on a call.
          <br />
          <span className="text-white/50 font-normal text-base">
            15 minutes. No pressure. Just a real conversation.
          </span>
        </motion.p>

        <motion.a
          href="https://links.journeywell.io/widget/booking/zhpX7oUADvHcPFEJGOYl"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="inline-block bg-[#C8A14B] text-[#0D1B3D] text-sm font-bold uppercase tracking-widest px-10 py-4 hover:bg-[#A6852E] transition-colors duration-200"
        >
          Book a Call with JourneyWell →
        </motion.a>

      </div>
    </section>
  );
};

export default JourneyWellPitch;
