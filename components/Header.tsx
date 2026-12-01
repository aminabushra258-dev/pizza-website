"use client";

import Image from "next/image";
import React from "react";
import {
  CartIcon,
  CrownIcon,
  DeliveryBikeIcon,
  HamburgerIcon,
  MapPinIcon,
  SearchIcon,
  StoreIcon,
} from "./Icons";
import { formatPKR } from "@/data/menu";

export type OrderMode = "delivery" | "pickup" | "dine-in";

interface HeaderProps {
  onOpenSidebar: () => void;
  onToggleDesktopSidebar: () => void;
  onOpenCart: () => void;
  onOpenBranchModal: () => void;
  cartCount: number;
  cartTotal: number;
  orderMode: OrderMode;
  onChangeOrderMode: (mode: OrderMode) => void;
  selectedCity: string;
  selectedBranch: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function Header({
  onOpenSidebar,
  onToggleDesktopSidebar,
  onOpenCart,
  onOpenBranchModal,
  cartCount,
  cartTotal,
  orderMode,
  onChangeOrderMode,
  selectedCity,
  selectedBranch,
  searchQuery,
  onSearchChange,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-amber-500/20 bg-[#09090b]/92 backdrop-blur-xl">
      {/* Top Luxury Announcement Strip */}
      <div className="border-b border-white/5 bg-gradient-to-r from-[#1a070b] via-[#141118] to-[#1a1306] px-4 py-1.5 text-center text-[11px] font-medium tracking-wider text-amber-200/90 sm:text-xs">
        <span className="inline-flex items-center gap-2">
          <CrownIcon className="h-3.5 w-3.5 text-amber-400" />
          <span>
            FREE HOT DELIVERY ON ORDERS ABOVE <strong className="text-amber-300">Rs. 3,000</strong> · USE CODE{" "}
            <strong className="rounded bg-amber-400/15 px-1.5 py-0.5 font-mono text-amber-300">ROYAL10</strong> FOR 10% OFF
          </span>
        </span>
      </div>

      {/* Main Header Bar: Website Logo at Extreme Left, Cart Icon at Extreme Right */}
      <div className="flex h-[74px] w-full items-center justify-between gap-3 px-3 sm:px-5 lg:px-6">
        {/* EXTREME LEFT: Website Logo + Delicious Pizza Luxury Avatar + Hamburger Menu */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
          <a
            href="#top"
            className="group flex items-center gap-2.5 rounded-xl pr-1 focus:outline-none"
            aria-label="Delicious Pizza Home"
          >
            {/* Avatar of Delicious Pizza */}
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-amber-400/80 shadow-[0_0_18px_rgba(245,158,11,0.35)] transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12">
              <Image
                src="/images/pizza-avatar.jpg"
                alt="Delicious Pizza Luxury Avatar"
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="flex flex-col leading-none">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  DELICIOUS <span className="text-[#E4002B]">PIZZA</span>
                </span>
                <CrownIcon className="hidden h-4 w-4 text-amber-400 sm:inline-block" />
              </div>
              <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-400/90">
                Luxury Pizzeria · PK
              </span>
            </div>
          </a>

          {/* Hamburger Button (opens menu sidebar on mobile, toggles/opens menu drawer on desktop) */}
          <button
            type="button"
            onClick={onOpenSidebar}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#15151b] px-3 py-2 text-xs font-semibold text-zinc-100 transition hover:border-amber-400/50 hover:bg-[#1e1e26] hover:text-amber-300"
            aria-label="Open menu sidebar"
            title="Open Menu & Categories"
          >
            <HamburgerIcon className="h-5 w-5 text-[#E4002B]" />
            <span className="hidden sm:inline">Menu</span>
          </button>

          {/* Desktop Sidebar Collapse Toggle */}
          <button
            type="button"
            onClick={onToggleDesktopSidebar}
            className="hidden xl:inline-flex items-center gap-1.5 rounded-xl border border-amber-500/20 bg-amber-500/5 px-2.5 py-2 text-[11px] font-semibold text-amber-300 transition hover:border-amber-400/50 hover:bg-amber-500/15"
            title="Toggle Left Sidebar"
          >
            <span>Sidebar</span>
          </button>
        </div>

        {/* CENTER: KFC/Chunk N Cheese Inspired Delivery/Pickup Tabs + Location + Search */}
        <div className="hidden md:flex flex-1 items-center justify-center gap-3 max-w-2xl">
          {/* Order Mode Tabs */}
          <div className="flex items-center rounded-xl border border-white/10 bg-[#131318] p-1">
            {(
              [
                { id: "delivery", label: "Delivery", Icon: DeliveryBikeIcon },
                { id: "pickup", label: "Pickup", Icon: StoreIcon },
                { id: "dine-in", label: "Dine-In", Icon: CrownIcon },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = orderMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeOrderMode(id)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? "bg-[#E4002B] text-white shadow-[0_0_16px_rgba(228,0,43,0.45)]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* Branch Selector */}
          <button
            type="button"
            onClick={onOpenBranchModal}
            className="flex items-center gap-2 rounded-xl border border-amber-500/25 bg-[#14141a] px-3 py-2 text-left transition hover:border-amber-400/60"
          >
            <MapPinIcon className="h-4 w-4 shrink-0 text-[#E4002B]" />
            <div className="leading-tight">
              <div className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                {selectedCity}
              </div>
              <div className="max-w-[130px] truncate text-xs font-semibold text-amber-200">
                {selectedBranch}
              </div>
            </div>
          </button>

          {/* Search Input */}
          <div className="relative hidden lg:block flex-1 max-w-[230px]">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search pizza, zinger, deals..."
              className="w-full rounded-xl border border-white/10 bg-[#131318] py-2 pl-9 pr-3 text-xs text-white placeholder-zinc-500 outline-none transition focus:border-amber-400/60"
            />
          </div>
        </div>

        {/* EXTREME RIGHT: Luxury Delicious Pizza VIP Avatar + Cart Icon */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Mobile Branch Quick Pill */}
          <button
            type="button"
            onClick={onOpenBranchModal}
            className="flex md:hidden items-center gap-1 rounded-lg border border-white/10 bg-[#14141a] px-2.5 py-1.5 text-[11px] font-semibold text-amber-200"
          >
            <MapPinIcon className="h-3.5 w-3.5 text-[#E4002B]" />
            <span>{selectedCity}</span>
          </button>

          {/* Luxury Delicious Pizza VIP Avatar Pill */}
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-amber-500/30 bg-gradient-to-r from-[#1a1610] to-[#131318] py-1 pl-1.5 pr-3">
            <div className="relative h-7 w-7 overflow-hidden rounded-full border border-amber-400">
              <Image
                src="/images/pizza-avatar.jpg"
                alt="Royal Member Avatar"
                fill
                className="object-cover"
              />
            </div>
            <div className="leading-none">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                VIP Lounge
              </div>
              <div className="text-[11px] font-semibold text-zinc-200">PKR Menu</div>
            </div>
          </div>

          {/* EXTREME RIGHT: Cart Icon Button */}
          <button
            type="button"
            onClick={onOpenCart}
            className="group relative flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#E4002B] to-[#b80022] px-3.5 py-2.5 text-white shadow-[0_6px_22px_rgba(228,0,43,0.4)] transition hover:brightness-110 active:scale-[0.98]"
            aria-label="Open shopping cart"
          >
            <div className="relative">
              <CartIcon className="h-5 w-5 text-white" />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-extrabold text-black shadow">
                  {cartCount}
                </span>
              )}
            </div>
            <div className="hidden sm:flex flex-col items-start leading-none">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-red-100/85">
                My Bucket
              </span>
              <span className="font-mono text-xs font-extrabold text-white">
                {cartTotal > 0 ? formatPKR(cartTotal) : "Rs. 0"}
              </span>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
