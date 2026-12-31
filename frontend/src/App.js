import { useEffect, useState } from "react";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { initLenis, scrollToId } from "@/lib/lenis";
import { LanguageProvider } from "@/lib/i18n";
import Quote from "@/components/landing/Quote";
import Evidence from "@/components/landing/Evidence";
import Company from "@/components/landing/Company";
import Software from "@/components/landing/Software";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Expertise from "@/components/landing/Expertise";
import Specialties from "@/components/landing/Specialties";
import Application from "@/components/landing/Application";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

function App() {
  const [exampleOpen, setExampleOpen] = useState(false);
  const [priceRequest, setPriceRequest] = useState(0);
  const [request, setRequest] = useState(null);
  useEffect(() => {
    const dispose = initLenis();
    function visitAnchor() {
      const id = window.location.hash;
      if (/^#[a-z]+$/.test(id) && document.getElementById(id.slice(1))) scrollToId(id);
    }
    const timer = requestAnimationFrame(visitAnchor);
    window.addEventListener("hashchange", visitAnchor);
    return () => {
      cancelAnimationFrame(timer);
      dispose?.();
      window.removeEventListener("hashchange", visitAnchor);
    };
  }, []);
  useEffect(() => {
    if (!exampleOpen) return;
    const id = requestAnimationFrame(() => {
      document.getElementById("application-title")?.focus({ preventScroll: true });
      scrollToId("#application");
    });
    return () => cancelAnimationFrame(id);
  }, [exampleOpen]);

  function contact(specialite, sujet = "", brief = "") {
    setRequest({ specialite, sujet, brief });
    scrollToId("#contact");
  }

  return (
    <LanguageProvider>
      <div className="App relative bg-[#FDFDFD] text-ink antialiased">
        <Header />
        <main id="contenu">
          <Hero onContact={contact} />
          <Expertise onContact={contact} />
          <Quote onContact={contact} key={priceRequest} startSoftware={priceRequest > 0} />
          <Specialties onContact={contact} />
          <Software onEstimate={() => {
            setPriceRequest(n => n + 1);
            requestAnimationFrame(() => scrollToId("#devis"));
          }} onContact={contact} open={exampleOpen} onToggle={() => setExampleOpen(!exampleOpen)} />
          {exampleOpen && <Application onContact={contact} />}
          <Company onContact={contact} />
          <Evidence onContact={contact} />
          <Contact request={request} />
        </main>
        <Footer />
        <Toaster position="top-center" richColors />
      </div>
    </LanguageProvider>
  );
}

export default App;
