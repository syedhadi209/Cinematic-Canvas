import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { FeaturedWork } from "@/components/FeaturedWork";
import { CaseStudies } from "@/components/CaseStudies";
import { Credibility } from "@/components/Credibility";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <Hero />
        <Services />
        <FeaturedWork />
        <CaseStudies />
        <Credibility />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
