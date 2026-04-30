import { motion } from "framer-motion";

const BookingSection = () => {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-16">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 space-y-4"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-[#C8A14B]">Free Consultation</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0D1B3D] leading-tight">
            Book a Free Consult with The Tax Docta
          </h2>
          <p className="text-[#0D1B3D]/60 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Tax prep · Business consulting · Royal Tax Box franchise inquiry. One conversation. Real answers.
          </p>
        </motion.div>

        {/* Calendar embed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="w-full rounded-2xl overflow-hidden shadow-lg border border-black/5 bg-white"
        >
          <iframe
            src="https://links.journeywell.io/widget/booking/zhpX7oUADvHcPFEJGOYl"
            width="100%"
            height="900"
            frameBorder="0"
            style={{ display: "block", border: "none" }}
            title="Book a Free Consultation"
            allow="camera; microphone; autoplay; encrypted-media"
          />
        </motion.div>

        {/* Fallback link */}
        <p className="text-center mt-6 text-sm text-[#0D1B3D]/40">
          Having trouble seeing the calendar?{" "}
          <a
            href="https://links.journeywell.io/widget/booking/zhpX7oUADvHcPFEJGOYl"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C8A14B] font-semibold hover:underline"
          >
            Open it here →
          </a>
        </p>

      </div>
    </section>
  );
};

export default BookingSection;
