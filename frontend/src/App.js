import { useEffect, useState } from "react";
import "@/App.css";
import { scrollToId } from "@/lib/scroll";
import { LanguageProvider } from "@/lib/i18n";
import Company from "@/components/landing/Company";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Expertise from "@/components/landing/Expertise";
import Specialties from "@/components/landing/Specialties";
import Guide from "@/components/landing/Guide";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

export default function App() {
  const [request, setRequest] = useState(null);
  const [plan, setPlan] = useState({ activity: "dentaire", topic: "stockage" });

  useEffect(() => {
    function visitAnchor() {
      const id = window.location.hash;
      if (/^#[a-z]+$/.test(id)) scrollToId(id);
    }
    const timer = requestAnimationFrame(visitAnchor);
    window.addEventListener("hashchange", visitAnchor);
    return () => {
      cancelAnimationFrame(timer);
      window.removeEventListener("hashchange", visitAnchor);
    };
  }, []);

  function contact(specialite, sujet = "") {
    setRequest({ specialite, sujet });
    scrollToId("#contact");
  }
  function prepare(activity, topic) {
    setPlan({ activity, topic });
    requestAnimationFrame(() => scrollToId("#preparer"));
  }

  return (
    <LanguageProvider>
      <div className="App relative bg-white text-ink antialiased">
        <Header />
        <main id="contenu">
          <Hero onContact={contact} />
          <Expertise onContact={contact} />
          <Specialties onPrepare={prepare} />
          <Guide plan={plan} onChange={setPlan} onContact={contact} />
          <Company onContact={contact} />
          <Contact request={request} />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
