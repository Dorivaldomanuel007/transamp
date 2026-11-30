"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO, SERVICES, buildWhatsAppUrl } from "@/lib/transamp-data";

export function ContactSection() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Por favor, indique o seu nome e descreva a operação pretendida.");
      return;
    }

    setError(null);
    setSubmitted(true);

    const formatted = `Olá Trans-AMP Angola! Solicito contacto institucional:\n• Nome: ${name.trim()}\n• Empresa: ${
      company.trim() || "Não especificada"
    }\n• Serviço: ${service}\n• Detalhes: ${message.trim()}`;

    window.open(buildWhatsAppUrl(formatted), "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contactos"
      className="scroll-mt-20 border-t border-[#CBD5E1] bg-[#F1F5F9] py-24 text-[#081E30] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left column: Institutional contacts */}
          <div className="lg:col-span-5">
            <h2
              className="font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-[#081E30] sm:text-4xl"
              style={{ textWrap: "balance" }}
            >
              Contactos
            </h2>
            <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-[#3D5266]">
              Atendimento direto pela nossa equipa em Luanda e representação
              internacional no Canadá.
            </p>

            <dl className="mt-10 divide-y divide-[#CBD5E1] border-y border-[#CBD5E1] text-sm">
              <div className="py-4">
                <dt className="font-medium text-[#3D5266]">Sede Angola</dt>
                <dd className="mt-1 leading-relaxed text-[#081E30]">
                  {COMPANY_INFO.headquarters}
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-medium text-[#3D5266]">
                  WhatsApp Comercial & Telefones
                </dt>
                <dd className="mt-1 space-y-1 tabular-nums">
                  <a
                    href={buildWhatsAppUrl(
                      "Olá Trans-AMP Angola! Gostaria de falar com a equipa comercial."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-semibold text-[#0068A8] transition-colors hover:text-[#D88018]"
                  >
                    +244 923 292 785 (WhatsApp Comercial)
                  </a>
                  <a
                    href="tel:+244958140727"
                    className="block text-[#081E30] transition-colors hover:text-[#0068A8]"
                  >
                    +244 958 140 727
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-medium text-[#3D5266]">E-mail</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-medium text-[#081E30] transition-colors hover:text-[#0068A8]"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-medium text-[#3D5266]">
                  Representação Canadá
                </dt>
                <dd className="mt-1 leading-relaxed text-[#081E30]">
                  {COMPANY_INFO.canadaOffice}
                  <span className="mt-0.5 block tabular-nums text-[#3D5266]">
                    {COMPANY_INFO.canadaPhone}
                  </span>
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-medium text-[#3D5266]">Registo Fiscal</dt>
                <dd className="mt-1 tabular-nums text-[#081E30]">
                  NIF {COMPANY_INFO.nif}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: Minimalist contact form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-[#CBD5E1] bg-white p-6 sm:p-10"
            >
              <h3 className="font-display text-xl font-semibold text-[#081E30] sm:text-2xl">
                Solicitar Proposta ou Esclarecimento
              </h3>
              <p className="mt-1.5 text-sm text-[#3D5266]">
                Indique os dados principais da mercadoria ou processo para
                encaminhamento imediato.
              </p>

              <div className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#081E30]"
                    >
                      Nome Completo *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex.: António Manuel"
                      className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#081E30] placeholder:text-[#3D5266]/60 transition-colors focus:border-[#0068A8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-medium text-[#081E30]"
                    >
                      Empresa ou Entidade
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Ex.: Empresa Angola, Lda"
                      className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#081E30] placeholder:text-[#3D5266]/60 transition-colors focus:border-[#0068A8] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-medium text-[#081E30]"
                  >
                    Serviço Pretendido
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#081E30] transition-colors focus:border-[#0068A8] focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#081E30]"
                  >
                    Descrição da Operação *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Indique origem, destino, tipo de carga ou necessidade documental..."
                    className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#081E30] placeholder:text-[#3D5266]/60 transition-colors focus:border-[#0068A8] focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-[#D88018]/50 bg-[#D88018]/10 px-4 py-2.5 text-sm text-[#081E30]"
                  >
                    {error}
                  </p>
                )}

                {submitted && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-lg border border-[#0068A8]/30 bg-[#F1F5F9] px-4 py-3 text-sm text-[#081E30]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0068A8]"
                      aria-hidden="true"
                    />
                    <span>
                      Pedido preparado para o WhatsApp Comercial. Caso prefira,{" "}
                      <a
                        href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                          `Contacto: ${service}`
                        )}&body=${encodeURIComponent(message)}`}
                        className="font-semibold text-[#0068A8] underline"
                      >
                        envie por e-mail
                      </a>
                      .
                    </span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#D88018] px-6 py-3 text-sm font-semibold text-[#041E33] transition-all duration-200 hover:bg-[#C47110] active:scale-[0.98] cursor-pointer"
                  >
                    <span>Enviar via WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-sm font-medium text-[#3D5266] transition-colors hover:text-[#0068A8]"
                  >
                    ou escrever para {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
