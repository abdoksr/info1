import { useEffect, useState } from "react";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { initLenis } from "@/lib/lenis";
import { LanguageProvider } from "@/lib/i18n";
import Grain from "@/components/landing/Grain";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import WhyInfonexus from "@/components/landing/WhyInfonexus";
import Solutions from "@/components/landing/Solutions";
import HealthSector from "@/components/landing/HealthSector";
import Demo from "@/components/landing/Demo";
import Process from "@/components/landing/Process";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

function App() {
  const [selectedPackIndex, setSelectedPackIndex] = useState(null);

  useEffect(() => {
    return initLenis();
  }, []);

  return (
    <LanguageProvider>
      <div className="App relative bg-[#FDFDFD] text-ink antialiased">
        <Grain />
        <Header />
        <main id="contenu">
          <Hero />
          <Demo />
          <WhyInfonexus />
          <Solutions onSelectPack={setSelectedPackIndex} />
          <HealthSector />
          <Process />
          <Contact selectedPackIndex={selectedPackIndex} onClearPack={() => setSelectedPackIndex(null)} />
        </main>
        <Footer />
        <Toaster position="top-center" richColors />
      </div>
    </LanguageProvider>
  );
}

export default App;
