import Benefits from "@/components/Benefits";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import LeadForm from "@/components/LeadForm";
import Pricing from "@/components/Pricing";
import SocialProof from "@/components/SocialProof";

/**
 * Landing page composition. Everything except LeadForm is a server
 * component, so the browser downloads almost no JavaScript for content.
 */
export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:start-3 focus:z-[60] focus:rounded-full focus:bg-brand-600 focus:px-5 focus:py-2.5 focus:font-bold focus:text-white"
      >
        تخطَّ إلى المحتوى الرئيسي
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Benefits />
        <HowItWorks />
        <SocialProof />
        <Pricing />
        <Faq />
        <LeadForm />
      </main>
      <Footer />
    </>
  );
}
