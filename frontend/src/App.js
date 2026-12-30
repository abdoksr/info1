import { useEffect } from "react";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { initLenis } from "@/lib/lenis";
import { LanguageProvider } from "@/lib/i18n";
import Grain from "@/components/landing/Grain";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Application from "@/components/landing/Application";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

function App() {
  useEffect(() => initLenis(), []);

  return (
    <LanguageProvider>
      <div className="App relative bg-[#FDFDFD] text-ink antialiased">
        <Grain />
        <Header />
        <main id="contenu">
          <Hero />
          <Application />
          <Contact />
        </main>
        <Footer />
        <Toaster position="top-center" richColors />
      </div>
    </LanguageProvider>
  );
}

export default App;
