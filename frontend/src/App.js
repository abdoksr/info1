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
import Process from "@/components/landing/Process";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

function App() {
  const [selectedPack, setSelectedPack] = useState("");

  useEffect(() => {
    initLenis();
  }, []);

  return (
    <LanguageProvider>
      <div className="App relative bg-[#FDFDFD] text-ink antialiased">
        <Grain />
        <Header />
        <main>
          <Hero />
          <WhyInfonexus />
          <Solutions onSelectPack={setSelectedPack} />
          <HealthSector />
          <Process />
          <Contact selectedPack={selectedPack} />
        </main>
        <Footer />
        <Toaster position="top-center" richColors />
      </div>
    </LanguageProvider>
  );
}

export default App;
