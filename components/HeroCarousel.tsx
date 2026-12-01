"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { CategoryId, HERO_SLIDES } from "@/data/menu";
import { ChevronRightIcon, CrownIcon, FlameIcon, StarIcon } from "./Icons";

interface HeroCarouselProps {
  onSelectCategory: (id: CategoryId) => void;
  onOrderFeatured: (itemId: string) => void;
}

export function HeroCarousel({
  onSelectCategory,
  onOrderFeatured,
}: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-amber-500/15 bg-gradient-to-br from-[#19070c] via-[#0d0d12] to-[#120e07]"
    >
      {/* Ambient Luxury Glows */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#E4002B]/20 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-amber-500/15 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300">
              <FlameIcon className="h-3.5 w-3.5 text-[#E4002B]" />
              <span>{slide.eyebrow}</span>
            </div>

            <h1 className="font-serif text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl">
              {slide.title}{" "}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                {slide.highlight}
              </span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {slide.description}
            </p>

            {/* Luxury Price Pill + CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="rounded-xl border border-amber-400/30 bg-[#17130d] px-4 py-2.5 font-mono text-sm font-extrabold text-amber-300 shadow-inner">
                {slide.priceLabel}
              </div>

              <button
                type="button"
                onClick={() => onOrderFeatured(slide.featuredItemId)}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#E4002B] to-[#be0023] px-6 py-3 text-sm font-extrabold text-white shadow-[0_10px_28px_rgba(228,0,43,0.45)] transition hover:brightness-110 active:scale-[0.98]"
              >
                <span>{slide.ctaLabel}</span>
                <ChevronRightIcon className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectCategory(slide.targetCategory);
                  document
                    .getElementById("menu-tabs")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-zinc-100 transition hover:border-amber-400/50 hover:text-amber-200"
              >
                <span>Browse Full Menu</span>
              </button>
            </div>

            {/* Slide Switcher Tabs */}
            <div className="flex flex-wrap items-center gap-2 pt-3">
              {HERO_SLIDES.map((s, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "border-amber-400/60 bg-amber-400/15 text-amber-200"
                        : "border-white/10 bg-black/30 text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-amber-400">
                      0{idx + 1}
                    </span>
                    <span>{s.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Luxury Avatar Showcase of Delicious Pizza */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <div className="relative flex h-[300px] w-[300px] items-center justify-center sm:h-[360px] sm:w-[360px]">
              {/* Outer Gold Rotating Halo Ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-amber-400/35" />
              <div className="absolute inset-3 rounded-full border border-amber-500/25 bg-gradient-to-tr from-[#E4002B]/15 via-transparent to-amber-500/15" />

              {/* Main Circular Luxury Pizza Showcase */}
              <div className="relative h-[250px] w-[250px] overflow-hidden rounded-full border-4 border-amber-400/80 shadow-[0_24px_65px_rgba(0,0,0,0.85),0_0_40px_rgba(245,158,11,0.28)] sm:h-[305px] sm:w-[305px]">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover transition-all duration-500"
                  priority
                />
              </div>

              {/* Floating Top-Left Luxury Rating Badge */}
              <div className="absolute left-0 top-6 flex items-center gap-2 rounded-2xl border border-amber-400/35 bg-[#121217]/95 px-3 py-2 shadow-xl backdrop-blur">
                <StarIcon className="h-4 w-4 text-amber-400" />
                <div className="leading-tight">
                  <div className="text-xs font-extrabold text-white">4.9 / 5.0</div>
                  <div className="text-[10px] text-zinc-400">12k+ PK Orders</div>
                </div>
              </div>

              {/* Floating Bottom-Right Delicious Pizza Avatar Seal */}
              <div className="absolute -bottom-1 right-0 flex items-center gap-2.5 rounded-2xl border border-amber-400/40 bg-[#121217]/95 p-2 pr-3.5 shadow-xl backdrop-blur">
                <div className="relative h-10 w-10 overflow-hidden rounded-full border border-amber-400">
                  <Image
                    src="/images/pizza-avatar.jpg"
                    alt="Delicious Pizza Seal"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="leading-tight">
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-400">
                    <CrownIcon className="h-3 w-3" />
                    <span>100% Halal</span>
                  </div>
                  <div className="text-xs font-bold text-white">
                    Artisan Crust
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
