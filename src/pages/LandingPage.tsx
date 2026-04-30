import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import BookSection from "@/components/BookSection";
import PhotoCarousel from "@/components/PhotoCarousel";
import BioSection from "@/components/BioSection";
import NewsletterSection from "@/components/NewsletterSection";
import JourneyWellPitch from "@/components/JourneyWellPitch";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <IntroSection />
      <BookSection />
      <PhotoCarousel />
      <BioSection />
      <NewsletterSection />
      <JourneyWellPitch />
      <BookingSection />
      <Footer />
    </div>
  );
};

export default LandingPage;
