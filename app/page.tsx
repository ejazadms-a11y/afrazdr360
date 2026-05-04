import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import MarqueeStrip from "@/components/MarqueeStrip";
import About from "@/components/About";
import Services from "@/components/Services";
import ClinicBrands from "@/components/ClinicBrands";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <MarqueeStrip />
      <About />
      <Services />
      <ClinicBrands />
      <Process />
      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  );
}
