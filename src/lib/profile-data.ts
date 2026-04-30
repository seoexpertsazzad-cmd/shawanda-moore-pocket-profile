import { Calendar, Briefcase, MessageCircle, Globe, Mail, Linkedin, Phone, Instagram, Facebook } from "lucide-react";

export const ownerName = "Dr. Shawanda Moore";
export const businessName = "Royal Financial Services";
export const profession = "Ph.D. · CEO & Founder";
export const licenseId = "The Tax Docta";
export const location = "New Orleans, Louisiana";
export const bioText = "Single mother of 8. Ph.D. student. Unemployed. I borrowed startup capital from my own son and built Royal Financial Services into a multi-million-dollar firm. 16 years later, I'm putting other Black entrepreneurs in business for themselves.";
export const phoneNumber = "+18337692549";
export const phoneDisplay = "1-833-769-2549";
export const email = "drshawandam@royaltaxbox.com";

export const stats = [
  { val: "16+", label: "Years In Business" },
  { val: "$1M+", label: "Annual Revenue · 4 Yrs" },
  { val: "25+", label: "Entrepreneurs Coached" },
];

export const linkCards = [
  { icon: Calendar, title: "Book a Free Consult", subtitle: "Tax · Business · Franchise · 15 min", href: "https://links.journeywell.io/widget/booking/zhpX7oUADvHcPFEJGOYl" },
  { icon: Briefcase, title: "Royal Tax Box Franchise", subtitle: "Launch your own tax business", href: "https://www.thetaxdocta.com/franchise" },
  { icon: MessageCircle, title: "What The Tax Docta Does", subtitle: "Tax Prep · Coaching · Books · Speaking", href: "https://www.thetaxdocta.com" },
  { icon: Globe, title: "Visit thetaxdocta.com", subtitle: "thetaxdocta.com", href: "https://www.thetaxdocta.com" },
];

export const socials = [
  { icon: Mail, href: `mailto:${email}`, label: "Email" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/dr-shawanda-moore-ab199b98/", label: "LinkedIn" },
  { icon: Phone, href: `tel:${phoneNumber}`, label: "Phone" },
  { icon: Instagram, href: "https://www.instagram.com/drshawandamoore/", label: "Instagram" },
  { icon: Facebook, href: "https://www.facebook.com/royalfinancialtaxservices/", label: "Facebook" },
];

export const socialVideos = [
  { title: "Meet Dr. Shawanda Moore", platform: "Instagram", video: "", href: "https://www.instagram.com/drshawandamoore/" },
  { title: "Royal Tax Box Franchise", platform: "Instagram", video: "", href: "https://www.instagram.com/royaltaxbox/" },
  { title: "Royal Outreach Non-Profit", platform: "Instagram", video: "", href: "https://www.instagram.com/royaloutreachnonprofit/" },
];

export const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:Dr. Shawanda Moore
N:Moore;Shawanda;;;
TITLE:Ph.D., CEO & Founder
ORG:Royal Financial Services
TEL;TYPE=WORK:+18337692549
EMAIL:drshawandam@royaltaxbox.com
ADR;TYPE=WORK:;;8000 Crowder Blvd Suite B;New Orleans;LA;70127;US
URL:https://www.thetaxdocta.com
END:VCARD`;

export const ease: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];
