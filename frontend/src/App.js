import { useEffect, useState } from "react";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { initLenis, scrollToId } from "@/lib/lenis";
import { LanguageProvider } from "@/lib/i18n";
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
  const [request, setRequest] = useState(null);
  useEffect(() => initLenis(), []);
  useEffect(() => {
    if (!exampleOpen) return;
    const id = requestAnimationFrame(() => {
      document.getElementById("application-title")?.focus({ preventScroll: true });
      scrollToId("#application");
    });
    return () => cancelAnimationFrame(id);
  }, [exampleOpen]);

  function contact(specialite, sujet = "") {
    setRequest({ specialite, sujet });
    scrollToId("#contact");
  }

  return (
    <LanguageProvider>
      <div className="App relative bg-[#FDFDFD] text-ink antialiased">
        <Header />
        <main id="contenu">
          <Hero onContact={contact} />
          <Expertise onContact={contact} />
          <Specialties onContact={contact} />
          <Software onContact={contact} open={exampleOpen} onToggle={() => setExampleOpen(!exampleOpen)} />
          {exampleOpen && <Application onContact={contact} />}
          <Company onContact={contact} />
          <Contact request={request} />
        </main>
        <Footer />
        <Toaster position="top-center" richColors />
      </div>
    </LanguageProvider>
  );
}

export default App;
