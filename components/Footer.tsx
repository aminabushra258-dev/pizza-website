"use client";

import Image from "next/image";
import React from "react";
import { BRANCH_CITIES, CATEGORIES, CategoryId } from "@/data/menu";
import { ClockIcon, CrownIcon, MapPinIcon, PhoneIcon } from "./Icons";

interface FooterProps {
  onSelectCategory: (id: CategoryId) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-amber-500/20 bg-[#070709] text-zinc-300">
      {/* Luxury Trust Banner */}
      <div className="border-b border-white/10 bg-gradient-to-r from-[#16070b] via-[#111116] to-[#171208]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-6 sm:grid-cols-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
              <CrownIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-white">
                100% Halal & Fresh Dough
              </div>
              <div className="text-xs text-zinc-400">
                Hand-stretched daily with imported mozzarella
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4002B]/40 bg-[#E4002B]/15 text-[#E4002B]">
              <ClockIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-white">
                35-Min Hot Dispatch
              </div>
              <div className="text-xs text-zinc-400">
                Insulated thermal boxes across major cities
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
              <PhoneIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-white">
                UAN: 111-749-920
              </div>
              <div className="text-xs text-zinc-400">
                Open daily 12:00 PM – 3:00 AM (Midnight Deals)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-amber-400 shadow-[0_0_16px_rgba(212,175,55,0.3)]">
              <Image
                src="/images/pizza-avatar.jpg"
                alt="Delicious Pizza Brand Avatar"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="font-serif text-lg font-extrabold text-white">
                DELICIOUS <span className="text-[#E4002B]">PIZZA</span>
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-400">
                Luxury Pizzeria Pakistan
              </div>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-zinc-400">
            Inspired by Pakistan&apos;s favorite QSR speed and cheese-loaded indulgence, elevated with stone-baked craftsmanship. All menu prices are listed in Pakistani Rupees (PKR).
          </p>
          <div className="flex items-center gap-2 pt-1">
            {["Instagram", "Facebook", "WhatsApp"].map((social) => (
              <a
                key={social}
                href="#top"
                className="rounded-lg border border-white/10 bg-[#131318] px-3 py-1.5 text-[11px] font-semibold text-zinc-300 transition hover:border-amber-400/50 hover:text-amber-300"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        {/* Menu Links */}
        <div>
          <h4 className="mb-4 font-serif text-sm font-bold uppercase tracking-wider text-amber-300">
            Explore Menu
          </h4>
          <ul className="space-y-2 text-xs">
            {CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.id);
                    document
                      .getElementById("menu-tabs")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-zinc-400 transition hover:text-white hover:underline"
                >
                  {cat.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Cities & Branches */}
        <div>
          <h4 className="mb-4 font-serif text-sm font-bold uppercase tracking-wider text-amber-300">
            Flagship Locations
          </h4>
          <ul className="space-y-3 text-xs">
            {BRANCH_CITIES.map((loc) => (
              <li key={loc.city} className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E4002B]" />
                <div>
                  <span className="font-bold text-white">{loc.city}:</span>{" "}
                  <span className="text-zinc-400">
                    {loc.branches.slice(0, 2).join(" · ")}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Payments & Apps */}
        <div className="space-y-4">
          <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-amber-300">
            Order & Payments
          </h4>
          <p className="text-xs text-zinc-400">
            Pay seamlessly with Cash on Delivery (COD), Visa / Mastercard, JazzCash, or EasyPaisa.
          </p>
          <div className="flex flex-wrap gap-2">
            {["COD", "JazzCash", "EasyPaisa", "Visa / MC"].map((pay) => (
              <span
                key={pay}
                className="rounded-lg border border-white/10 bg-[#14141a] px-2.5 py-1 text-[11px] font-bold text-zinc-200"
              >
                {pay}
              </span>
            ))}
          </div>
          <div className="rounded-xl border border-amber-500/20 bg-[#121217] p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
              Customer Care
            </div>
            <div className="mt-1 font-mono text-xs font-bold text-white">
              orders@deliciouspizza.pk
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#050507] px-4 py-4 text-center text-[11px] text-zinc-500 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
          <span>
            © 2026 Delicious Pizza Pakistan. Crafted for luxury taste & fast delivery.
          </span>
          <span>All prices are in Pakistani Rupees (PKR / Rs.).</span>
        </div>
      </div>
    </footer>
  );
}
