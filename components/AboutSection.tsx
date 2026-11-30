import Image from "next/image";
import {
  CLIENTS,
  COMPANY_FIGURES,
  COMPANY_INFO,
  LEADERSHIP_PROFILES,
  TEAM_MEMBERS,
} from "@/lib/transamp-data";

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="scroll-mt-20 bg-white py-24 text-[#081E30] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Institutional Identity */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2
              className="font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-[#081E30] sm:text-4xl"
              style={{ textWrap: "balance" }}
            >
              Trans-AMP Angola, Lda
            </h2>
            <p className="mt-3 text-base font-medium text-[#0068A8]">
              {COMPANY_INFO.tagline}
            </p>
          </div>

          <div className="max-w-[65ch] space-y-5 text-base leading-[1.68] text-[#3D5266] lg:col-span-7 sm:text-[1.0625rem]">
            <p>
              A{" "}
              <strong className="font-semibold text-[#081E30]">
                Trans-AMP Angola, Lda
              </strong>{" "}
              é uma empresa de direito angolano vocacionada para a prestação de
              serviços de transitário, despachante aduaneiro, importação,
              exportação e carregamentos de mercadorias. Matriculada na{" "}
              {COMPANY_INFO.registration} sob o registo do{" "}
              <span className="tabular-nums font-medium text-[#081E30]">
                NIF {COMPANY_INFO.nif}
              </span>
              , mantém sede em Luanda e ligações operacionais no Brasil,
              Portugal e Canadá.
            </p>
            <p>
              Atuamos em colaboração estreita com direções alfandegárias e
              portuárias, instituições financeiras, fronteiras, portos e
              aeroportos em todo o território nacional. Tratamos igualmente
              pedidos de isenção ou redução de impostos e notas de
              contabilização para empresas, projetos de investimento e entidades
              singulares com benefícios fiscais — diplomatas, mineiros e
              estudantes bolseiros.
            </p>
          </div>
        </div>

        {/* Hairline 4-column figures bar */}
        <div className="mt-16 grid gap-8 border-y border-[#CBD5E1] py-10 sm:grid-cols-2 lg:grid-cols-4">
          {COMPANY_FIGURES.map((figure) => (
            <div key={figure.label}>
              <p className="tabular-nums font-display text-3xl font-semibold tracking-tight text-[#081E30] sm:text-[2.15rem]">
                {figure.value}
              </p>
              <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-[#3D5266]">
                {figure.label}
              </p>
            </div>
          ))}
        </div>

        {/* Direção Executiva */}
        <div className="mt-20">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-[#081E30]">
            Direção Executiva
          </h3>

          <div className="mt-8 grid gap-12 lg:grid-cols-2">
            {LEADERSHIP_PROFILES.map((leader) => (
              <article
                key={leader.name}
                className="flex flex-col gap-6 sm:flex-row sm:items-start"
              >
                <div className="relative h-32 w-28 shrink-0 overflow-hidden rounded-lg bg-[#F1F5F9] sm:h-36 sm:w-32">
                  <Image
                    src={leader.image}
                    alt={`${leader.name} — ${leader.role}`}
                    fill
                    sizes="128px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="flex-1">
                  <h4 className="font-display text-xl font-semibold text-[#081E30]">
                    {leader.name}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-[#0068A8]">
                    {leader.role}
                  </p>
                  <blockquote className="mt-3 text-sm italic leading-relaxed text-[#081E30]">
                    “{leader.quote}”
                  </blockquote>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3D5266]">
                    {leader.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Equipa Técnica */}
        <div className="mt-20 border-t border-[#CBD5E1] pt-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#081E30]">
              Equipa Técnica & Operacional
            </h3>
            <p className="text-sm text-[#3D5266]">
              Especialistas em comércio internacional, contabilidade e despacho
              aduaneiro.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.name} className="group">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-lg bg-[#F1F5F9]">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h4 className="mt-3 font-display text-sm font-semibold text-[#081E30]">
                  {member.name}
                </h4>
                <p className="mt-0.5 text-xs leading-snug text-[#3D5266]">
                  {member.role}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Clientes */}
        <div className="mt-20 border-t border-[#CBD5E1] pt-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#081E30]">
              Clientes & Parceiros
            </h3>
            <p className="text-sm text-[#3D5266]">
              Empresas que confiam na Trans-AMP Angola para as suas operações.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-6">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="flex h-20 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-4 py-3 transition-colors duration-200 hover:border-[#0068A8]/50"
              >
                <div className="relative h-11 w-full">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    fill
                    sizes="160px"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
