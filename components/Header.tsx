"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#contactos", label: "Contactos" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    const rafId = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#CBD5E1] bg-white/95 shadow-xs backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="flex shrink-0 items-center rounded-md py-1 transition-opacity duration-200 hover:opacity-90"
          aria-label="Trans-AMP Angola, Lda — Início"
        >
          <Image
            src={scrolled ? "/images/logo.png" : "/images/logo-dark-bg.png"}
            alt="Trans-AMP Angola, Lda"
            width={168}
            height={67}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-[-0.01em] transition-colors duration-200 ${
                scrolled
                  ? "text-[#081E30]/85 hover:text-[#0068A8]"
                  : "text-white/95 drop-shadow-[0_1px_8px_rgba(4,30,51,0.5)] hover:text-[#D88018]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contactos"
            className={`hidden rounded-full px-5 py-2 text-xs font-semibold tracking-tight transition-all duration-200 active:scale-[0.98] sm:inline-flex ${
              scrolled
                ? "bg-[#041E33] text-white hover:bg-[#0068A8]"
                : "bg-[#D88018] text-[#041E33] hover:bg-[#C47110]"
            }`}
          >
            Falar Connosco
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors lg:hidden ${
              scrolled
                ? "border-[#CBD5E1] bg-[#F1F5F9] text-[#081E30] hover:border-[#0068A8]"
                : "border-white/40 bg-transparent text-white hover:border-[#D88018]"
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#CBD5E1] bg-white px-4 py-5 text-[#081E30] shadow-lg lg:hidden"
        >
          <nav aria-label="Menu móvel" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#081E30] transition-colors hover:bg-[#F1F5F9] hover:text-[#0068A8]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
