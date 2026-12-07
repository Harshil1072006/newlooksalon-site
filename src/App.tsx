import Header from "@/components/Header";
import Hero from "@/components/Hero";
import QuickLinks from "@/components/QuickLinks";
import Services from "@/components/Services";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { config } from "@/config";
import { buildWhatsAppLink } from "@/utils";

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <Hero />
        <QuickLinks />
        <Services />
        <About />
        <Gallery />
        <Testimonials />
        <CTA />
        <Contact />
        <FAQ />
      </main>
      <Footer />
      <a
        href={buildWhatsAppLink() || "#contact"}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 left-4 right-4 z-40 flex items-center justify-center gap-2 rounded-full bg-[#b97845] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.25)] md:hidden"
      >
        <span aria-hidden="true">↗</span>
        Book on WhatsApp
      </a>
    </div>
  );
}
