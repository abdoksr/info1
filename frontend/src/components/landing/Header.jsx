import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";
import { NAV_ITEMS, PHONE_DISPLAY, PHONE_TEL } from "@/lib/siteData";
import Brand from "./Brand";
import { useI18n, LanguageToggle } from "@/lib/i18n";
import { scrollToId } from "@/lib/scroll";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    function close(event) {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    }
    function outside(event) {
      if (!event.target.closest("header")) setOpen(false);
    }
    const desktop = window.matchMedia("(min-width:1024px)");
    const reset = () => setOpen(false);
    desktop.addEventListener("change", reset);
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      desktop.removeEventListener("change", reset);
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  const handleNav = (href) => {
    setOpen(false);
    scrollToId(href);
  };

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl backdrop-saturate-150 border-b border-black/5 shadow-[0_1px_20px_rgba(1,13,31,0.05)]"
          : "bg-white border-b border-slate-100"
      }`}
    >
      <a href="#contenu" onClick={() => setOpen(false)} className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3">{t.hero.skip}</a>
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 h-[76px] flex items-center justify-between gap-1 sm:gap-4">
        <button
          data-testid="logo-home-button"
          onClick={() => handleNav("#accueil")}
          className="flex items-center shrink-0"
          aria-label={`INFONEXUS · ${t.nav.accueil}`}
        >
          <Brand />
        </button>

        <div className="hidden lg:flex items-center gap-1 xl:gap-1.5">
          {NAV_ITEMS.filter(item => item.key !== "contact").map((item) => (
            <button
              key={item.href}
              data-testid={`nav-${item.href.replace("#", "")}`}
              onClick={() => handleNav(item.href)}
              className="relative px-2 xl:px-3 py-2 text-sm whitespace-nowrap font-medium text-slate-600 hover:text-navy transition-colors duration-200 group"
            >
              {t.nav[item.key]}
              <span className="absolute left-4 right-4 -bottom-0.5 h-px bg-azure scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            </button>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-1 xl:gap-1.5">
          <LanguageToggle />
          <a
            data-testid="header-phone-link"
            href={`tel:${PHONE_TEL}`}
            className="hidden xl:flex items-center gap-2 text-sm font-semibold text-navy hover:text-azure transition-colors duration-200 whitespace-nowrap"
          >
            <Phone className="h-4 w-4" strokeWidth={2.2} />
            <span dir="ltr">{PHONE_DISPLAY}</span>
          </a>
          <button
            data-testid="header-cta-button"
            onClick={() => handleNav("#contact")}
            className="rounded-lg bg-azure px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(1,13,31,0.28)] transition-[transform,background-color,box-shadow] duration-300"
          >
            {t.common.contact}
          </button>
        </div>

        <div className="lg:hidden flex items-center gap-0.5 sm:gap-2">
          <LanguageToggle />
          <button
            data-testid="mobile-menu-toggle"
            id="menu-toggle"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center h-11 w-11 rounded-full text-navy hover:bg-navy/5 transition-colors"
            aria-expanded={open}
            aria-controls={open ? "menu-mobile" : undefined}
            aria-label={open ? t.common.close : t.common.menu}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

        {open && (
          <div
            id="menu-mobile"
            data-testid="mobile-menu"
            className="lg:hidden overflow-y-auto max-h-[calc(100dvh-76px)] bg-white/95 backdrop-blur-xl border-b border-black/5"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {NAV_ITEMS.filter(item => item.key !== "contact").map((item) => (
                <button
                  key={item.href}
                  data-testid={`mobile-nav-${item.href.replace("#", "")}`}
                  onClick={() => handleNav(item.href)}
                  className="text-start px-3 py-3 rounded-lg text-base font-medium text-slate-700 hover:bg-navy/5 hover:text-navy transition-colors"
                >
                  {t.nav[item.key]}
                </button>
              ))}
              <a
                data-testid="mobile-phone-link"
                href={`tel:${PHONE_TEL}`}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-navy/15 px-5 py-3 text-base font-semibold text-navy"
              >
                <Phone className="h-4 w-4" /> <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
              <button
                data-testid="mobile-nav-contact"
                onClick={() => handleNav("#contact")}
                className="rounded-lg bg-azure px-5 py-3 text-base font-semibold text-white"
              >
                {t.common.contact}
              </button>
            </div>
          </div>
        )}
    </header>
  );
}
