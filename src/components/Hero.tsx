"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { Icon } from "@/components/icons";

export default function Hero() {
  const sunRef = useRef<HTMLDivElement>(null);
  const hillsRef = useRef<SVGSVGElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (sunRef.current)
          sunRef.current.style.transform = `translateY(${y * 0.25}px)`;
        if (hillsRef.current)
          hillsRef.current.style.transform = `translateY(${y * -0.08}px)`;
        if (contentRef.current) {
          contentRef.current.style.transform = `translateY(${y * 0.15}px)`;
          contentRef.current.style.opacity = String(
            Math.max(0, 1 - y / 500),
          );
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-grain"
      style={{
        background:
          "linear-gradient(180deg, #f7ecd2 0%, #f2dfae 38%, #e4c47c 62%, #cfa85c 100%)",
      }}
    >
      {/* sun */}
      <div
        ref={sunRef}
        className="pointer-events-none absolute right-[10%] top-[14%] h-44 w-44 rounded-full bg-wheat/70 blur-2xl will-change-transform md:h-60 md:w-60"
      />

      {/* rolling hills, back to front */}
      <svg
        ref={hillsRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] w-full will-change-transform"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
      >
        <path
          d="M0 220 C 240 140 420 260 720 200 C 1000 145 1200 250 1440 190 L1440 400 L0 400 Z"
          fill="#6b8a5f"
          opacity="0.55"
        />
        <path
          d="M0 280 C 260 220 460 320 760 260 C 1040 210 1240 300 1440 250 L1440 400 L0 400 Z"
          fill="#3c5237"
          opacity="0.85"
        />
      </svg>

      <div
        ref={contentRef}
        className="relative mx-auto w-full max-w-6xl px-5 pb-28 pt-32 will-change-transform md:px-8"
      >
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-bark/80 sm:text-sm">
          {site.hero.kicker}
        </p>
        <h1 className="font-serif text-[3.25rem] font-bold leading-[0.95] text-moss-dark sm:text-6xl md:text-7xl">
          {site.hero.title}
        </h1>
        <p className="mt-6 max-w-xl text-base text-ink/80 sm:text-lg md:text-xl">
          {site.hero.subtitle}
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={site.hero.ctaPrimary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-[#1faa53] px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Icon name="whatsapp" className="h-5 w-5" />
            {site.hero.ctaPrimary.label}
          </a>
          <a
            href={site.hero.ctaSecondary.href}
            className="flex items-center justify-center gap-2 rounded-full border border-bark/40 bg-cream/40 px-7 py-3.5 text-base font-semibold text-bark backdrop-blur transition-colors hover:bg-cream/70"
          >
            <Icon name="route" className="h-5 w-5" />
            {site.hero.ctaSecondary.label}
          </a>
        </div>
      </div>

      {/* scroll cue */}
      <a
        href="#about"
        aria-label={site.hero.scrollHint}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-moss-dark/70 transition-colors hover:text-moss-dark"
      >
        <Icon name="chevron" className="h-8 w-8 animate-bounce" />
      </a>
    </section>
  );
}
