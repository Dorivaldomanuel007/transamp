"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CORRIDORS,
  PORTFOLIO_ITEMS,
  PortfolioItem,
} from "@/lib/transamp-data";

const CATEGORIES: Array<"Todos" | PortfolioItem["category"]> = [
  "Todos",
  "Marítimo",
  "Florestal & Agro",
  "Aduaneiro & Gestão",
  "Rodoviário",
];

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("Todos");

  const visibleItems =
    activeCategory === "Todos"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 bg-white py-24 text-[#081E30] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              className="font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-[#081E30] sm:text-4xl"
              style={{ textWrap: "balance" }}
            >
              Portfólio Operacional
            </h2>
            <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-[#3D5266]">
              Registo de operações reais em terminais portuários, exploração
              florestal, gestão aduaneira e transporte nacional.
            </p>
          </div>

          {/* Minimalist underline filter tabs */}
          <div
            role="tablist"
            aria-label="Filtrar portfólio por área"
            className="flex flex-wrap items-center gap-6 border-b border-[#CBD5E1]"
          >
            {CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-3 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-[#081E30]"
                      : "text-[#3D5266] hover:text-[#081E30]"
                  }`}
                >
                  {category}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[#D88018]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean edge-to-edge gallery grid */}
        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article key={item.id} className="group">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#F1F5F9]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-4">
                <p className="text-xs font-medium text-[#0068A8]">
                  {item.route}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-[#081E30]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3D5266]">
                  {item.summary}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Corredores de Atuação */}
        <div className="mt-20 border-t border-[#CBD5E1] pt-14">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-[#081E30]">
            Corredores de Atuação
          </h3>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CORRIDORS.map((corridor) => (
              <div
                key={corridor.country}
                className="border-t border-[#CBD5E1] pt-5"
              >
                <h4 className="font-display text-base font-semibold text-[#081E30]">
                  {corridor.country}
                </h4>
                <p className="mt-1 text-xs font-medium text-[#0068A8]">
                  {corridor.route}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3D5266]">
                  {corridor.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
