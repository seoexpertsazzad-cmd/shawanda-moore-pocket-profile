import { useState } from "react";
import { motion } from "framer-motion";
import newsletterShawanda from "@/assets/newsletter-shawanda.png";

const NewsletterSection = () => {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open("https://www.thetaxdocta.com", "_blank");
  };

  return (
    <section className="w-full bg-white py-20 px-6 md:px-16">
      <div className="max-w-2xl mx-auto rounded-3xl overflow-hidden shadow-2xl">

        {/* Photo */}
        <div className="w-full h-[320px] md:h-[420px] overflow-hidden">
          <img
            src={newsletterShawanda}
            alt="Dr. Shawanda Moore"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Form area — gradient */}
        <div
          className="w-full px-8 py-12"
          style={{ background: "linear-gradient(to bottom, #E2C078, #C8A14B)" }}
        >
        <div className="text-center space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-[#0D1B3D] leading-tight"
          >
            Real Tax &amp; Business Strategy.
            <br />
            Straight to Your Inbox.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#0D1B3D]/80 text-base"
          >
            16 years of receipts. No theory. Only what works.
          </motion.p>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="First Name*"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                className="flex-1 px-4 py-3 bg-white border border-black/10 text-[#0D1B3D] placeholder-[#0D1B3D]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D1B3D]/20"
              />
              <input
                type="email"
                placeholder="Email Address*"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-4 py-3 bg-white border border-black/10 text-[#0D1B3D] placeholder-[#0D1B3D]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D1B3D]/20"
              />
            </div>

            <label className="flex items-start gap-3 text-left cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                required
                className="mt-1 w-4 h-4 accent-[#0D1B3D] flex-shrink-0"
              />
              <span className="text-xs text-[#0D1B3D]/70">
                Yes! Sign me up for <span className="font-bold text-[#0D1B3D]">The Tax Docta's Newsletter</span>. By signing up I agree to the Privacy Policy and Terms of Use.*
              </span>
            </label>

            <button
              type="submit"
              className="w-auto px-10 py-3 bg-[#0D1B3D] text-white text-sm font-bold uppercase tracking-widest hover:bg-[#15265A] transition-colors duration-200"
            >
              Sign Me Up
            </button>
          </motion.form>
        </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
