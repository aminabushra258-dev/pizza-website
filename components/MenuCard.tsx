"use client";

import Image from "next/image";
import React from "react";
import { MenuItem, formatPKR } from "@/data/menu";
import { ClockIcon, FlameIcon, PlusIcon, StarIcon } from "./Icons";

interface MenuCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export function MenuCard({ item, onSelect, onQuickAdd }: MenuCardProps) {
  return (
    <article className="luxury-card group flex flex-col overflow-hidden rounded-2xl">
      {/* Image Header */}
      <div
        onClick={() => onSelect(item)}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#0e0e13]"
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0f13] via-transparent to-black/30" />

        {/* Top Badges */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          {item.badge ? (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider shadow-lg ${
                item.badge === "Hot & Spicy"
                  ? "bg-[#E4002B] text-white"
                  : item.badge === "Chef's Royal"
                    ? "bg-gradient-to-r from-amber-400 to-amber-500 text-black"
                    : "border border-amber-400/50 bg-[#121217]/90 text-amber-300 backdrop-blur"
              }`}
            >
              {item.isSpicy && <FlameIcon className="h-3 w-3" />}
              <span>{item.badge}</span>
            </span>
          ) : (
            <span />
          )}

          <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/70 px-2 py-0.5 text-[11px] font-bold text-amber-300 backdrop-blur">
            <StarIcon className="h-3 w-3 text-amber-400" />
            <span>{item.rating.toFixed(1)}</span>
          </span>
        </div>

        {/* Bottom Prep Time */}
        <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-zinc-200 backdrop-blur">
          <ClockIcon className="h-3 w-3 text-amber-400" />
          <span>{item.prepTime}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3
              onClick={() => onSelect(item)}
              className="cursor-pointer font-serif text-lg font-bold leading-snug text-white transition group-hover:text-amber-300"
            >
              {item.name}
            </h3>
          </div>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
            {item.description}
          </p>
        </div>

        {/* PKR Price + CTA */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3.5">
          <div>
            {item.originalPrice && (
              <div className="font-mono text-[11px] text-zinc-500 line-through">
                {formatPKR(item.originalPrice)}
              </div>
            )}
            <div className="flex items-baseline gap-1">
              {item.isCustomizablePizza && (
                <span className="text-[10px] font-medium text-zinc-400">
                  From
                </span>
              )}
              <span className="font-mono text-base font-extrabold text-amber-300">
                {formatPKR(item.basePrice)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {item.isCustomizablePizza ? (
              <button
                type="button"
                onClick={() => onSelect(item)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#E4002B] to-[#be0022] px-3.5 py-2 text-xs font-extrabold text-white shadow-[0_6px_18px_rgba(228,0,43,0.35)] transition hover:brightness-110 active:scale-95"
              >
                <PlusIcon className="h-3.5 w-3.5" />
                <span>Customize</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onQuickAdd(item)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#E4002B] to-[#be0022] px-3.5 py-2 text-xs font-extrabold text-white shadow-[0_6px_18px_rgba(228,0,43,0.35)] transition hover:brightness-110 active:scale-95"
              >
                <PlusIcon className="h-3.5 w-3.5" />
                <span>Add to Cart</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
