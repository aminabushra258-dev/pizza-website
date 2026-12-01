"use client";

import React from "react";
import { CATEGORIES, CategoryId, MENU_ITEMS } from "@/data/menu";
import { CrownIcon, FlameIcon, SearchIcon } from "./Icons";

export type CravingFilter = "all" | "bestsellers" | "spicy" | "cheesy";

interface CategoryTabsProps {
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
  cravingFilter: CravingFilter;
  onChangeCravingFilter: (filter: CravingFilter) => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
}

export function CategoryTabs({
  activeCategory,
  onSelectCategory,
  cravingFilter,
  onChangeCravingFilter,
  searchQuery,
  onSearchChange,
}: CategoryTabsProps) {
  return (
    <section
      id="menu-tabs"
      className="sticky top-[106px] z-30 border-y border-white/10 bg-[#0b0b0f]/95 backdrop-blur-xl"
      aria-label="Menu Category Tabs"
    >
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
        {/* Primary Category Tabs (KFC Pakistan / Chunk N Cheese horizontal pill bar) */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            const count =
              cat.id === "all"
                ? MENU_ITEMS.length
                : MENU_ITEMS.filter((i) => i.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`group relative flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                  active
                    ? "border-amber-400/70 bg-gradient-to-r from-[#E4002B] to-[#b50022] text-white shadow-[0_6px_20px_rgba(228,0,43,0.35)]"
                    : "border-white/10 bg-[#14141a] text-zinc-300 hover:border-amber-400/40 hover:text-white"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                    active
                      ? "bg-black/30 text-amber-200"
                      : "bg-white/5 text-zinc-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Secondary Craving Filter Tabs + Mobile Search */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="mr-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              Filter:
            </span>
            {(
              [
                { id: "all", label: "All Items" },
                { id: "bestsellers", label: "Chef & Best Sellers" },
                { id: "spicy", label: "Hot & Spicy" },
                { id: "cheesy", label: "Extra Cheese Loaded" },
              ] as const
            ).map((tab) => {
              const active = cravingFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onChangeCravingFilter(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                    active
                      ? "bg-amber-400 text-black shadow"
                      : "bg-white/5 text-zinc-300 hover:bg-white/10"
                  }`}
                >
                  {tab.id === "bestsellers" && <CrownIcon className="h-3 w-3" />}
                  {tab.id === "spicy" && <FlameIcon className="h-3 w-3" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile Search Input */}
          <div className="relative w-full sm:w-56 lg:hidden">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search PKR menu..."
              className="w-full rounded-lg border border-white/10 bg-[#131318] py-1.5 pl-8 pr-3 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-400/50"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
