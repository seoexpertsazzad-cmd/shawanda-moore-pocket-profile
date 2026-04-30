import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X } from "lucide-react";
import heroFull from "@/assets/hero-portrait-full.jpg";
import { businessName, ownerName } from "@/lib/profile-data";

const navLinks = ["Services", "Franchise", "Books", "About", "Book a Call"];

const quotes = [
  {
    text: "Meet the female founder of a Black-owned tax firm that grossed $1.5M in three months.",
    source: "Yahoo Finance",
  },
  {
    text: "HBCU grad turned 'Tax Docta' makes history, launching franchise opportunities for Black entrepreneurs.",
    source: "Black Enterprise",
  },
  {
    text: "16 years in business. Four consecutive years of $1M+ in revenue. The Tax Docta is the blueprint.",
    source: "Black Business",
  },
  {
    text: "Honored for 17 years of dedicated community service — the rare entrepreneur who built her empire to lift the whole block.",
    source: "Black News",
  },
];

const HeroSection = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((i) => (i + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      <div className="w-full bg-[#C8A14B] text-[#0D1B3D] text-center text-sm font-semibold py-3 px-4">
        Featured in{" "}
        <a
          href="https://finance.yahoo.com/news/meet-female-founder-black-owned-191033278.html"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:opacity-70 transition-opacity"
        >
          Yahoo Finance, Black Enterprise &amp; more
        </a>
      </div>

      {/* Navigation */}
      <nav className="w-full bg-[#0D1B3D]/95 backdrop-blur-sm sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="text-white font-bold text-lg tracking-tight" style={{ fontFamily: "var(--font-heading)" }}>
            <span className="italic font-light mr-0.5">Dr.</span> {ownerName.replace("Dr. ", "")}
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-white/80 hover:text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-white/10 transition-all duration-200"
              >
                {link}
              </a>
            ))}
            <button className="ml-2 w-9 h-9 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all">
              <Search className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-[#0D1B3D] border-t border-white/10 overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-white/80 hover:text-white text-sm font-medium py-2"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero */}
      <section className="relative w-full min-h-[90vh] bg-[#0D1B3D] flex overflow-hidden">
        {/* Portrait — left side */}
        <div className="absolute inset-y-0 left-0 w-full md:w-[55%] overflow-hidden">
          <img
            src={heroFull}
            alt={ownerName}
            className="w-full h-full object-cover object-top"
            style={{
              maskImage: "linear-gradient(to right, black 70%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, black 70%, transparent 100%)",
            }}
          />
          {/* Bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0D1B3D] to-transparent pointer-events-none" />
        </div>

        {/* Quote — right side */}
        <div className="relative z-10 ml-auto w-full md:w-[50%] flex flex-col justify-center px-8 md:px-16 py-20 min-h-[90vh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={quoteIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <blockquote className="text-white text-2xl md:text-3xl lg:text-4xl font-bold leading-snug text-center md:text-center">
                "{quotes[quoteIndex].text}"
              </blockquote>
              <p
                className="text-[#C8A14B] text-lg text-center tracking-widest"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {quotes[quoteIndex].source}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Dots */}
          <div className="flex justify-center gap-2 mt-10">
            {quotes.map((_, i) => (
              <button
                key={i}
                onClick={() => setQuoteIndex(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === quoteIndex ? "bg-[#C8A14B] scale-125" : "bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mobile gradient overlay so text is readable */}
        <div className="absolute inset-0 bg-[#0D1B3D]/50 md:hidden pointer-events-none" />
      </section>
    </>
  );
};

export default HeroSection;
