import { GUARANTEES, SERVICES } from "@/lib/transamp-data";

export function ServicesSection() {
  return (
    <section
      id="servicos"
      className="scroll-mt-20 border-y border-[#CBD5E1] bg-[#F1F5F9] py-24 text-[#081E30] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2
              className="font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-[#081E30] sm:text-4xl"
              style={{ textWrap: "balance" }}
            >
              Serviços Integrados
            </h2>
          </div>
          <p className="max-w-[58ch] text-base leading-relaxed text-[#3D5266] lg:col-span-6">
            Da contratação do frete internacional ao desembaraço aduaneiro,
            contabilidade comercial e entrega monitorizada por GPS em todo o
            território angolano.
          </p>
        </div>

        {/* Swiss hairline-ruled editorial list */}
        <div className="mt-14 divide-y divide-[#CBD5E1] border-y border-[#CBD5E1]">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="grid gap-6 py-8 lg:grid-cols-12 lg:gap-12 lg:py-10"
            >
              <div className="lg:col-span-5">
                <h3 className="font-display text-xl font-semibold tracking-tight text-[#081E30] sm:text-2xl">
                  {service.title}
                </h3>
              </div>

              <div className="max-w-[65ch] lg:col-span-7">
                <p className="text-base leading-[1.65] text-[#3D5266]">
                  {service.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#081E30]">
                  {service.scope.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D88018]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Restrained institutional guarantees block */}
        <div className="mt-16 rounded-xl bg-[#041E33] p-8 text-white sm:p-12 lg:p-14">
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Garantias & Valor Acrescentado
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
              Condições integradas nos processos dos nossos clientes, em
              conformidade com as normas aduaneiras e fiscais vigentes.
            </p>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-8 border-t border-[#163C5A] pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {GUARANTEES.map((item) => (
              <div key={item.title}>
                <h4 className="font-display text-base font-semibold text-white">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
