import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Segments } from "@/components/sections/segments";
import { Services } from "@/components/sections/services";
import { Municipalities } from "@/components/sections/municipalities";
import { Projects } from "@/components/sections/projects";
import { QuoteForm } from "@/components/sections/quote-form";
import { Contact } from "@/components/sections/contact";
import { Clients } from "@/components/sections/clients";
import { Reviews } from "@/components/sections/reviews";

export default function Page() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Segments />
        <Services />
        <Municipalities />
        <Projects />
        <Clients />
        <Reviews />
        <QuoteForm />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
