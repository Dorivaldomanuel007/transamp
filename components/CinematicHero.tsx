"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HERO_SCENES } from "@/lib/transamp-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CinematicHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeScene = HERO_SCENES[activeIndex];
  const heroHeadlineWords = [
    "Criamos",
    "soluções",
    "inovadoras",
    "em",
    "logística",
    "global.",
  ];

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        gsap.set(".hero-word, .hero-reveal", {
          autoAlpha: 1,
          y: 0,
          yPercent: 0,
        });
        return;
      }

      const tl = gsap.timeline({ delay: 0.1 });

      tl.fromTo(
        ".hero-word",
        { yPercent: 105, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.85,
          ease: "power4.out",
          stagger: 0.04,
        }
      ).fromTo(
        ".hero-reveal",
        { y: 16, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.07,
        },
        "-=0.45"
      );

      if (backdropRef.current && sectionRef.current) {
        gsap.to(backdropRef.current, {
          yPercent: 10,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="inicio"
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#041E33] text-white"
    >
      {/* Pure full-bleed photography backdrop — zero overlays */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -top-8 -bottom-8"
      >
        {HERO_SCENES.map((scene, index) => (
          <div
            key={scene.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={scene.image}
              alt={scene.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Minimalist foreground typography & CTAs */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-10 pt-28 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1
            className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-white drop-shadow-[0_2px_18px_rgba(4,30,51,0.45)] sm:text-6xl lg:text-[4.25rem]"
            style={{ textWrap: "balance" }}
          >
            {heroHeadlineWords.map((word, idx) => (
              <span key={idx} className="split-word-mask mr-[0.22em]">
                <span className="hero-word inline-block">{word}</span>
              </span>
            ))}
          </h1>

          <p className="hero-reveal mt-5 max-w-xl text-base leading-relaxed text-white/95 drop-shadow-[0_1px_10px_rgba(4,30,51,0.45)] sm:text-lg">
            {activeScene.subline}
          </p>

          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#contactos"
              className="inline-flex items-center gap-2 rounded-full bg-[#D88018] px-6 py-3 text-sm font-semibold text-[#041E33] transition-all duration-200 hover:bg-[#C47110] active:scale-[0.98]"
            >
              <span>Contactar Equipa</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#servicos"
              className="inline-flex items-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white drop-shadow-[0_1px_6px_rgba(4,30,51,0.45)] transition-all duration-200 hover:border-white hover:bg-white/10 active:scale-[0.98]"
            >
              Explorar Serviços
            </a>
          </div>
        </div>
      </div>

      {/* Minimalist transparent bottom mode switcher */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 pb-8 sm:px-6 lg:px-8">
        <div
          role="tablist"
          aria-label="Modos de atuação"
          className="flex flex-wrap items-center gap-7"
        >
          {HERO_SCENES.map((scene, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={scene.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`relative pb-2 text-xs font-medium tracking-wide transition-colors duration-200 cursor-pointer drop-shadow-[0_1px_6px_rgba(4,30,51,0.55)] sm:text-sm ${
                  isActive ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {scene.label}
                <span className="absolute bottom-0 left-0 h-[1.5px] w-full bg-white/25" />
                {isActive && (
                  <span
                    key={`bar-${scene.id}-${activeIndex}`}
                    className="hero-progress-bar absolute bottom-0 left-0 h-[2px] w-full bg-[#D88018]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <span className="tabular-nums text-xs font-medium text-white/85 drop-shadow-[0_1px_6px_rgba(4,30,51,0.55)]">
          0{activeIndex + 1} / 0{HERO_SCENES.length}
        </span>
      </div>
    </section>
  );
}
