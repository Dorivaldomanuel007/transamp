import Image from "next/image";
import { COMPANY_INFO } from "@/lib/transamp-data";

const FOOTER_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#contactos", label: "Contactos" },
];

export function Footer() {
  return (
    <footer className="bg-[#041E33] py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Image
              src="/images/logo-dark-bg.png"
              alt="Trans-AMP Angola, Lda"
              width={176}
              height={70}
              className="h-11 w-auto"
            />
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              {COMPANY_INFO.slogan}. {COMPANY_INFO.tagline} em Angola, Brasil,
              Portugal e Canadá.
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-x-8 gap-y-3"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 transition-colors hover:text-[#D88018]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#163C5A] pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            © 2026 {COMPANY_INFO.brandName} · NIF{" "}
            <span className="tabular-nums">{COMPANY_INFO.nif}</span>
          </p>
          <p>Luanda, Angola · {COMPANY_INFO.email}</p>
        </div>
      </div>
    </footer>
  );
}
