import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Features } from "@/components/sections/Features";
import { Audience } from "@/components/sections/Audience";
import { Faq } from "@/components/sections/Faq";
import { LeadForm } from "@/components/sections/LeadForm";
import { Vision } from "@/components/sections/Vision";
import { Tour } from "@/components/sections/Tour";
import { ForGuardians } from "@/components/sections/ForGuardians";
import { Pricing } from "@/components/sections/Pricing";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Tour />
        <HowItWorks />
        <Features />
        <ForGuardians />
        <Audience />
        <Pricing />
        <Faq />
        <LeadForm />
        <Vision />
      </main>
      <Footer />
    </>
  );
}
