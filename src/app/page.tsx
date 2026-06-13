import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { FullMenu } from "@/components/sections/FullMenu";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { StatsBar } from "@/components/sections/StatsBar";
import { AboutStory } from "@/components/sections/AboutStory";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { LocationHours } from "@/components/sections/LocationHours";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <SignatureDishes />
        <FullMenu />
        <HowItWorks />
        <StatsBar />
        <AboutStory />
        <Gallery />
        <Testimonials />
        <ServiceAreas />
        <LocationHours />
        <FinalCTA />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}