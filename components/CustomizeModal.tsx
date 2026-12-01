"use client";

import Image from "next/image";
import React, { useMemo, useState } from "react";
import {
  EXTRA_TOPPINGS,
  MenuItem,
  PIZZA_CRUSTS,
  PIZZA_SIZES,
  formatPKR,
} from "@/data/menu";
import { CheckIcon, CloseIcon, CrownIcon, MinusIcon, PlusIcon } from "./Icons";

export interface CustomizedCartPayload {
  item: MenuItem;
  sizeLabel?: string;
  crustLabel?: string;
  toppings: string[];
  notes: string;
  quantity: number;
  unitPrice: number;
}

interface CustomizeModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (payload: CustomizedCartPayload) => void;
}

export function CustomizeModal({
  item,
  onClose,
  onAddToCart,
}: CustomizeModalProps) {
  const [selectedSize, setSelectedSize] = useState(PIZZA_SIZES[2].id); // Default Large
  const [selectedCrust, setSelectedCrust] = useState(PIZZA_CRUSTS[1].id); // Default Crown Crust
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [quantity, setQuantity] = useState(1);

  const sizeObj =
    PIZZA_SIZES.find((s) => s.id === selectedSize) ?? PIZZA_SIZES[0];
  const crustObj =
    PIZZA_CRUSTS.find((c) => c.id === selectedCrust) ?? PIZZA_CRUSTS[0];

  const unitPrice = useMemo(() => {
    if (!item) return 0;
    const sizeDelta = item.isCustomizablePizza ? sizeObj.priceDelta : 0;
    const crustDelta = item.isCustomizablePizza ? crustObj.priceDelta : 0;
    const toppingsDelta = EXTRA_TOPPINGS.filter((t) =>
      selectedToppings.includes(t.id)
    ).reduce((sum, t) => sum + t.price, 0);

    return item.basePrice + sizeDelta + crustDelta + toppingsDelta;
  }, [item, sizeObj, crustObj, selectedToppings]);

  if (!item) return null;

  const toggleTopping = (id: string) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleConfirm = () => {
    const toppingNames = EXTRA_TOPPINGS.filter((t) =>
      selectedToppings.includes(t.id)
    ).map((t) => t.label);

    onAddToCart({
      item,
      sizeLabel: item.isCustomizablePizza
        ? `${sizeObj.label} (${sizeObj.inches})`
        : undefined,
      crustLabel: item.isCustomizablePizza ? crustObj.label : undefined,
      toppings: toppingNames,
      notes: notes.trim(),
      quantity,
      unitPrice,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-amber-500/30 bg-[#101015] shadow-2xl">
        {/* Top Banner */}
        <div className="relative h-48 w-full shrink-0 overflow-hidden bg-[#0a0a0d] sm:h-56">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101015] via-black/40 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/60 p-2 text-white backdrop-blur transition hover:border-amber-400"
            aria-label="Close customization modal"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
          <div className="absolute bottom-4 left-6 right-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur">
              <CrownIcon className="h-3 w-3" />
              <span>Customize Your Order</span>
            </div>
            <h2 className="mt-1 font-serif text-2xl font-extrabold text-white">
              {item.name}
            </h2>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          <p className="text-xs leading-relaxed text-zinc-400 sm:text-sm">
            {item.description}
          </p>

          {/* Size Tabs */}
          {item.isCustomizablePizza && (
            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  1. Choose Pizza Size
                </span>
                <span className="text-[11px] text-zinc-400">Required</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {PIZZA_SIZES.map((sz) => {
                  const active = selectedSize === sz.id;
                  return (
                    <button
                      key={sz.id}
                      type="button"
                      onClick={() => setSelectedSize(sz.id)}
                      className={`rounded-xl border p-3 text-left transition ${
                        active
                          ? "border-amber-400 bg-amber-400/15 shadow-[0_0_18px_rgba(245,158,11,0.18)]"
                          : "border-white/10 bg-[#17171f] hover:border-white/25"
                      }`}
                    >
                      <div className="text-xs font-extrabold text-white">
                        {sz.label}
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        {sz.inches}
                      </div>
                      <div className="mt-1 font-mono text-xs font-bold text-amber-300">
                        {formatPKR(item.basePrice + sz.priceDelta)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Crust Tabs */}
          {item.isCustomizablePizza && (
            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  2. Select Luxury Crust
                </span>
                <span className="text-[11px] text-zinc-400">Required</span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {PIZZA_CRUSTS.map((cr) => {
                  const active = selectedCrust === cr.id;
                  return (
                    <button
                      key={cr.id}
                      type="button"
                      onClick={() => setSelectedCrust(cr.id)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                        active
                          ? "border-[#E4002B] bg-[#E4002B]/15 text-white"
                          : "border-white/10 bg-[#17171f] text-zinc-300 hover:border-white/25"
                      }`}
                    >
                      <span className="text-xs font-bold">{cr.label}</span>
                      <span className="font-mono text-xs font-semibold text-amber-300">
                        {cr.priceDelta > 0 ? `+${formatPKR(cr.priceDelta)}` : "Included"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Extra Toppings / Add-ons */}
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                {item.isCustomizablePizza ? "3. Extra Indulgences" : "Extra Add-Ons"}
              </span>
              <span className="text-[11px] text-zinc-400">Optional</span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {EXTRA_TOPPINGS.map((top) => {
                const checked = selectedToppings.includes(top.id);
                return (
                  <button
                    key={top.id}
                    type="button"
                    onClick={() => toggleTopping(top.id)}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                      checked
                        ? "border-amber-400 bg-amber-400/15 text-white"
                        : "border-white/10 bg-[#17171f] text-zinc-300 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded border ${
                          checked
                            ? "border-amber-400 bg-amber-400 text-black"
                            : "border-zinc-500"
                        }`}
                      >
                        {checked && <CheckIcon className="h-3 w-3" />}
                      </span>
                      <span className="text-xs font-semibold">{top.label}</span>
                    </div>
                    <span className="font-mono text-xs font-bold text-amber-300">
                      +{formatPKR(top.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chef Instructions */}
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-400">
              Special Kitchen Instructions
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Extra crispy crust, less spicy, extra oregano..."
              className="w-full rounded-xl border border-white/10 bg-[#17171f] px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-400/60"
            />
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0c0c10] px-6 py-4">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#17171f] p-1">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="rounded-lg p-2 text-zinc-300 hover:bg-white/10 hover:text-white"
              aria-label="Decrease quantity"
            >
              <MinusIcon className="h-4 w-4" />
            </button>
            <span className="w-7 text-center font-mono text-sm font-extrabold text-white">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="rounded-lg p-2 text-zinc-300 hover:bg-white/10 hover:text-white"
              aria-label="Increase quantity"
            >
              <PlusIcon className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="flex-1 rounded-xl bg-gradient-to-r from-[#E4002B] to-[#be0022] px-6 py-3 text-sm font-extrabold text-white shadow-[0_8px_24px_rgba(228,0,43,0.4)] transition hover:brightness-110 sm:flex-none"
          >
            Add to Bucket · {formatPKR(unitPrice * quantity)}
          </button>
        </div>
      </div>
    </div>
  );
}
