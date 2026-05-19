import { Navbar } from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import TrainSection from "@/components/TrainSection";
import { ServicesGrid } from "@/components/ServicesGrid";
import ProcessSection from "@/components/ProcessSection";
import CTASection from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ backgroundColor: "#f7f7ef" }}>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <TrainSection />
      <ServicesGrid />
      <ProcessSection />
      <CTASection />
      <Footer />
    </main>
  );
}
