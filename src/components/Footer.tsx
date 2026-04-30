import { Instagram, Facebook, Linkedin, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-black/10 pt-16 pb-8 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">

        {/* Top row — Logo + Columns */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-8 pb-12 border-b border-black/10">

          {/* Logo */}
          <div className="md:w-48 flex-shrink-0">
            <p className="text-2xl font-bold text-[#0D1B3D]" style={{ fontFamily: "var(--font-heading)" }}>
              <span className="italic font-light">Dr.</span> Shawanda Moore
            </p>
            <p className="text-xs text-[#C8A14B] mt-1 uppercase tracking-widest font-bold">The Tax Docta</p>
            <p className="text-xs text-[#0D1B3D]/40 mt-1 uppercase tracking-widest">Royal Financial Services</p>
          </div>

          {/* Columns */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-8">

            {/* Services */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0D1B3D]">Services</p>
              {["Tax Preparation", "Bookkeeping", "Payroll", "Business Consulting", "Non-Profit Filing"].map((item) => (
                <a key={item} href="https://www.thetaxdocta.com" target="_blank" rel="noopener noreferrer"
                  className="block text-sm text-[#0D1B3D]/50 hover:text-[#0D1B3D] transition-colors">
                  {item}
                </a>
              ))}
            </div>

            {/* Franchise */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0D1B3D]">Royal Tax Box</p>
              {["Become a Partner", "Curriculum", "Software", "Coaching"].map((item) => (
                <a key={item} href="https://www.thetaxdocta.com/franchise" target="_blank" rel="noopener noreferrer"
                  className="block text-sm text-[#0D1B3D]/50 hover:text-[#0D1B3D] transition-colors">
                  {item}
                </a>
              ))}
              <p className="text-xs font-bold uppercase tracking-widest text-[#0D1B3D] pt-3">Newsletter</p>
              <a href="https://www.thetaxdocta.com" target="_blank" rel="noopener noreferrer"
                className="block text-sm text-[#0D1B3D]/50 hover:text-[#0D1B3D] transition-colors">
                Sign Up
              </a>
            </div>

            {/* About */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0D1B3D]">About</p>
              {[
                { label: "Meet Dr. Moore", href: "https://www.thetaxdocta.com/post/meet-dr-shawanda-moore" },
                { label: "Books", href: "https://www.thetaxdocta.com" },
                { label: "Speaking", href: "https://www.thetaxdocta.com" },
                { label: "Contact", href: "https://www.thetaxdocta.com" },
              ].map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="block text-sm text-[#0D1B3D]/50 hover:text-[#0D1B3D] transition-colors">
                  {label}
                </a>
              ))}
              <p className="text-xs font-bold uppercase tracking-widest text-[#0D1B3D] pt-3">Community</p>
              <a href="https://www.instagram.com/royaloutreachnonprofit/" target="_blank" rel="noopener noreferrer"
                className="block text-sm text-[#0D1B3D]/50 hover:text-[#0D1B3D] transition-colors">
                Royal Outreach Non-Profit
              </a>
            </div>

            {/* Contact */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0D1B3D]">Contact</p>
              <a href="mailto:drshawandam@royaltaxbox.com"
                className="block text-sm text-[#0D1B3D]/50 hover:text-[#0D1B3D] transition-colors">
                drshawandam@royaltaxbox.com
              </a>
              <a href="tel:+18337692549"
                className="block text-sm text-[#0D1B3D]/50 hover:text-[#0D1B3D] transition-colors">
                1-833-769-2549
              </a>
              <p className="text-xs text-[#0D1B3D]/40 leading-snug pt-1">
                8000 Crowder Blvd, Suite B<br />New Orleans, LA 70127
              </p>
            </div>

          </div>
        </div>

        {/* Bottom row — Socials + Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">

          {/* Social Icons */}
          <div className="flex items-center gap-5">
            {[
              { icon: Instagram, href: "https://www.instagram.com/drshawandamoore/" },
              { icon: Facebook, href: "https://www.facebook.com/royalfinancialtaxservices/" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/dr-shawanda-moore-ab199b98/" },
              { icon: Globe, href: "https://www.thetaxdocta.com" },
            ].map(({ icon: Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                className="text-[#0D1B3D]/40 hover:text-[#0D1B3D] transition-colors">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          {/* Copyright + Links */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#0D1B3D]/30">
            <span>© {new Date().getFullYear()} Dr. Shawanda Moore × Royal Financial Services. All rights reserved.</span>
            <a href="https://www.thetaxdocta.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#0D1B3D] transition-colors">Privacy Policy</a>
            <a href="https://www.thetaxdocta.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#0D1B3D] transition-colors">Terms of Use</a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
