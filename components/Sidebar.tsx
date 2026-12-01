"use client";

import Image from "next/image";
import React from "react";
import {
  CATEGORIES,
  CategoryId,
  MENU_ITEMS,
  formatPKR,
} from "@/data/menu";
import {
  ChevronRightIcon,
  ClockIcon,
  CloseIcon,
  CrownIcon,
  DeliveryBikeIcon,
  FlameIcon,
  HamburgerIcon,
  MapPinIcon,
  PhoneIcon,
  StoreIcon,
} from "./Icons";
import type { OrderMode } from "./Header";

interface SidebarProps {
  isDrawerOpen: boolean;
  onCloseDrawer: () => void;
  showDesktopSidebar: boolean;
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
  orderMode: OrderMode;
  onChangeOrderMode: (mode: OrderMode) => void;
  selectedCity: string;
  selectedBranch: string;
  onOpenBranchModal: () => void;
  onQuickOrderDeal: () => void;
}

export function Sidebar({
  isDrawerOpen,
  onCloseDrawer,
  showDesktopSidebar,
  activeCategory,
  onSelectCategory,
  orderMode,
  onChangeOrderMode,
  selectedCity,
  selectedBranch,
  onOpenBranchModal,
  onQuickOrderDeal,
}: SidebarProps) {
  const getCount = (id: CategoryId) =>
    id === "all"
      ? MENU_ITEMS.length
      : MENU_ITEMS.filter((item) => item.category === id).length;

  const sidebarContent = (isDrawer: boolean) => (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="space-y-5">
        {/* Luxury Delicious Pizza Avatar Card */}
        <div className="relative overflow-hidden rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#1b1512] via-[#131318] to-[#0d0d11] p-4">
          <div className="flex items-center gap-3">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-amber-400 shadow-[0_0_20px_rgba(212,175,55,0.35)]">
              <Image
                src="/images/pizza-avatar.jpg"
                alt="Delicious Pizza Avatar"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                <CrownIcon className="h-3 w-3" />
                <span>Royal Kitchen</span>
              </div>
              <h3 className="mt-1 font-serif text-base font-bold text-white">
                Delicious Pizza
              </h3>
              <p className="text-[11px] text-zinc-400">
                Wood-Fired & Cheese-Loaded
              </p>
            </div>
          </div>
        </div>

        {/* Order Mode Switcher inside Sidebar */}
        <div>
          <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-400">
            Fulfillment Mode
          </p>
          <div className="grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-[#101014] p-1">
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
                  className={`flex flex-col items-center gap-1 rounded-lg py-2 text-[11px] font-bold transition ${
                    active
                      ? "bg-[#E4002B] text-white shadow"
                      : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hamburger Menu Options (Categories) */}
        <div>
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-400">
              <HamburgerIcon className="h-3.5 w-3.5 text-[#E4002B]" />
              <span>Menu Options</span>
            </span>
            <span className="text-[10px] font-semibold text-amber-400">PKR</span>
          </div>

          <nav className="space-y-1" aria-label="Menu categories">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.id);
                    if (isDrawer) onCloseDrawer();
                  }}
                  className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition ${
                    isActive
                      ? "border border-amber-400/40 bg-gradient-to-r from-[#E4002B]/20 via-[#E4002B]/10 to-amber-500/10 text-white shadow-[0_0_18px_rgba(228,0,43,0.16)]"
                      : "border border-transparent text-zinc-300 hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-2 w-2 rounded-full transition ${
                        isActive
                          ? "bg-amber-400 shadow-[0_0_8px_#f59e0b]"
                          : "bg-zinc-600 group-hover:bg-[#E4002B]"
                      }`}
                    />
                    <span>{cat.label}</span>
                    {cat.badge && (
                      <span className="rounded bg-[#E4002B] px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider text-white">
                        {cat.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                    <span>{getCount(cat.id)}</span>
                    <ChevronRightIcon className="h-3.5 w-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Highlighted Deal Card inside Sidebar */}
        <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#23090f] via-[#171216] to-[#111116] p-3.5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-400">
            <FlameIcon className="h-3.5 w-3.5 text-[#E4002B]" />
            <span>Tonight&apos;s Best Seller</span>
          </div>
          <h4 className="mt-1 font-serif text-sm font-bold text-white">
            Grand Double Up Feast
          </h4>
          <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-400">
            2 Large Pizzas, 6 Wings, Garlic Bread & 1.5L Drink.
          </p>
          <div className="mt-2.5 flex items-center justify-between">
            <span className="font-mono text-sm font-extrabold text-amber-300">
              {formatPKR(3890)}
            </span>
            <button
              type="button"
              onClick={() => {
                onQuickOrderDeal();
                if (isDrawer) onCloseDrawer();
              }}
              className="rounded-lg bg-[#E4002B] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#c80025]"
            >
              Add Deal
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Branch & Timings Info */}
      <div className="space-y-2.5 border-t border-white/10 pt-4 text-xs">
        <button
          type="button"
          onClick={() => {
            onOpenBranchModal();
            if (isDrawer) onCloseDrawer();
          }}
          className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-[#111116] px-3 py-2.5 text-left transition hover:border-amber-400/40"
        >
          <div className="flex items-center gap-2">
            <MapPinIcon className="h-4 w-4 text-[#E4002B]" />
            <div>
              <div className="text-[10px] uppercase tracking-wider text-zinc-400">
                {selectedCity} Branch
              </div>
              <div className="text-xs font-semibold text-zinc-100">
                {selectedBranch}
              </div>
            </div>
          </div>
          <ChevronRightIcon className="h-4 w-4 text-zinc-500" />
        </button>

        <div className="flex items-center justify-between px-1 text-[11px] text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <ClockIcon className="h-3.5 w-3.5 text-amber-400" />
            <span>12 PM – 3 AM</span>
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-zinc-300">
            <PhoneIcon className="h-3.5 w-3.5 text-[#E4002B]" />
            <span>111-749-920</span>
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Persistent Desktop Left Sidebar */}
      {showDesktopSidebar && (
        <aside
          className="hidden lg:block w-[272px] shrink-0 border-r border-white/10 bg-[#0d0d11]/90 p-4"
          aria-label="Restaurant Menu Sidebar"
        >
          <div className="sticky top-[120px] max-h-[calc(100vh-140px)] overflow-y-auto no-scrollbar">
            {sidebarContent(false)}
          </div>
        </aside>
      )}

      {/* Slide-out Hamburger Drawer Sidebar (Mobile & Desktop Menu Button) */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={onCloseDrawer}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-[310px] max-w-[85vw] flex-col border-r border-amber-500/25 bg-[#0b0b0f] p-5 shadow-2xl overflow-y-auto">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <HamburgerIcon className="h-5 w-5 text-[#E4002B]" />
                <span className="font-serif text-base font-bold text-white">
                  Explore Menu
                </span>
              </div>
              <button
                type="button"
                onClick={onCloseDrawer}
                className="rounded-lg border border-white/10 p-1.5 text-zinc-400 transition hover:border-amber-400/50 hover:text-white"
                aria-label="Close menu sidebar"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            {sidebarContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
