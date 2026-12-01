"use client";

import Image from "next/image";
import React, { useState } from "react";
import { formatPKR } from "@/data/menu";
import {
  CartIcon,
  CheckIcon,
  CloseIcon,
  CrownIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from "./Icons";
import type { OrderMode } from "./Header";

export interface CartLineItem {
  cartKey: string;
  id: string;
  name: string;
  image: string;
  sizeLabel?: string;
  crustLabel?: string;
  toppings: string[];
  notes?: string;
  unitPrice: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartLineItem[];
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
  orderMode: OrderMode;
  selectedCity: string;
  selectedBranch: string;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  orderMode,
  selectedCity,
  selectedBranch,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "details" | "done">("cart");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "JazzCash / EasyPaisa" | "Card">("COD");
  const [orderRef, setOrderRef] = useState("");

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const discount = appliedPromo === "ROYAL10" ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const deliveryFee =
    orderMode !== "delivery" || afterDiscount === 0 || afterDiscount >= 3000
      ? 0
      : 150;
  const grandTotal = afterDiscount + deliveryFee;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (code === "ROYAL10") {
      setAppliedPromo("ROYAL10");
    } else {
      setAppliedPromo(null);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `DP-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(ref);
    setCheckoutStep("done");
    onClearCart();
  };

  const resetAndClose = () => {
    setCheckoutStep("cart");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={resetAndClose}
        aria-hidden="true"
      />
      <aside
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-amber-500/25 bg-[#0b0b0f] shadow-2xl"
        aria-label="Shopping Cart Drawer"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E4002B] text-white">
              <CartIcon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-white">
                Your Order Bucket
              </h2>
              <p className="text-[11px] text-amber-300">
                {orderMode.toUpperCase()} · {selectedCity} ({selectedBranch})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="rounded-lg border border-white/10 p-2 text-zinc-400 transition hover:border-amber-400/50 hover:text-white"
            aria-label="Close cart"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        {checkoutStep === "done" ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-400/15 text-amber-300 shadow-[0_0_25px_rgba(245,158,11,0.35)]">
              <CheckIcon className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-extrabold text-white">
              Order Confirmed!
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              Shukriya, <strong className="text-white">{customerName || "Valued Guest"}</strong>! Your fresh, wood-fired Delicious Pizza order is now being prepared at{" "}
              <strong className="text-amber-300">{selectedBranch}</strong>.
            </p>
            <div className="mt-5 w-full rounded-2xl border border-amber-500/25 bg-[#131319] p-4 text-left text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-zinc-400">Order Reference</span>
                <span className="font-mono font-bold text-amber-300">{orderRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Payment</span>
                <span className="font-semibold text-white">{paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Estimated Time</span>
                <span className="font-semibold text-emerald-400">25–35 Minutes</span>
              </div>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 w-full rounded-xl bg-[#E4002B] py-3 text-sm font-extrabold text-white transition hover:brightness-110"
            >
              Back to Menu
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-amber-400/60 shadow-[0_0_24px_rgba(245,158,11,0.2)]">
              <Image
                src="/images/pizza-avatar.jpg"
                alt="Delicious Pizza Empty Bucket"
                fill
                className="object-cover opacity-90"
              />
            </div>
            <h3 className="mt-4 font-serif text-xl font-bold text-white">
              Your Bucket is Empty
            </h3>
            <p className="mt-1.5 max-w-xs text-xs text-zinc-400">
              Add a Signature Crown Crust Pizza, Loaded Zinger, or Royal Deal in PKR to get started.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-5 rounded-xl bg-[#E4002B] px-6 py-2.5 text-xs font-extrabold text-white transition hover:brightness-110"
            >
              Explore Menu
            </button>
          </div>
        ) : checkoutStep === "details" ? (
          <form
            onSubmit={handlePlaceOrder}
            className="flex flex-1 flex-col justify-between overflow-y-auto p-5"
          >
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setCheckoutStep("cart")}
                className="text-xs font-semibold text-amber-300 hover:underline"
              >
                ← Back to Bucket Items
              </button>

              <h3 className="font-serif text-lg font-bold text-white">
                Delivery & Payment Details
              </h3>

              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-400">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g., Hamza Tariq"
                  className="w-full rounded-xl border border-white/10 bg-[#15151c] px-3.5 py-2.5 text-xs text-white outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-400">
                  Mobile Number (Pakistan) *
                </label>
                <input
                  required
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+92 300 1234567"
                  className="w-full rounded-xl border border-white/10 bg-[#15151c] px-3.5 py-2.5 text-xs text-white outline-none focus:border-amber-400"
                />
              </div>

              {orderMode === "delivery" && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-zinc-400">
                    Complete Delivery Address *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder={`House / Street / Block in ${selectedCity}...`}
                    className="w-full rounded-xl border border-white/10 bg-[#15151c] px-3.5 py-2.5 text-xs text-white outline-none focus:border-amber-400"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-zinc-400">
                  Payment Method
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {(["COD", "JazzCash / EasyPaisa", "Card"] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-bold transition ${
                        paymentMethod === method
                          ? "border-amber-400 bg-amber-400/15 text-white"
                          : "border-white/10 bg-[#15151c] text-zinc-300"
                      }`}
                    >
                      <span>
                        {method === "COD" ? "Cash on Delivery (COD)" : method}
                      </span>
                      {paymentMethod === method && (
                        <CheckIcon className="h-4 w-4 text-amber-400" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <div className="mb-3 flex items-center justify-between text-sm font-extrabold">
                <span className="text-zinc-300">Payable Total</span>
                <span className="font-mono text-lg text-amber-300">
                  {formatPKR(grandTotal)}
                </span>
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-[#E4002B] to-[#be0022] py-3.5 text-sm font-extrabold text-white shadow-[0_8px_24px_rgba(228,0,43,0.4)] transition hover:brightness-110"
              >
                Place Order · {formatPKR(grandTotal)}
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Cart Items List */}
            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {items.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex gap-3 rounded-2xl border border-white/10 bg-[#131319] p-3"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-xs font-extrabold text-white">
                          {item.name}
                        </h4>
                        {(item.sizeLabel || item.crustLabel) && (
                          <p className="mt-0.5 text-[11px] text-amber-300/90">
                            {[item.sizeLabel, item.crustLabel]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                        {item.toppings.length > 0 && (
                          <p className="mt-0.5 text-[10px] text-zinc-400">
                            + {item.toppings.join(", ")}
                          </p>
                        )}
                        {item.notes && (
                          <p className="mt-0.5 text-[10px] italic text-zinc-500">
                            &ldquo;{item.notes}&rdquo;
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        className="text-zinc-500 transition hover:text-[#E4002B]"
                        aria-label={`Remove ${item.name}`}
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-mono text-xs font-extrabold text-amber-300">
                        {formatPKR(item.unitPrice * item.quantity)}
                      </span>
                      <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0b0b0f] p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, -1)}
                          className="rounded p-1 text-zinc-300 hover:bg-white/10"
                          aria-label="Decrease quantity"
                        >
                          <MinusIcon className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center font-mono text-xs font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, 1)}
                          className="rounded p-1 text-zinc-300 hover:bg-white/10"
                          aria-label="Increase quantity"
                        >
                          <PlusIcon className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Promo + PKR Totals Footer */}
            <div className="space-y-3 border-t border-white/10 bg-[#09090c] p-5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (try ROYAL10)"
                  className="flex-1 rounded-xl border border-white/10 bg-[#14141b] px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="rounded-xl border border-amber-400/40 bg-amber-400/15 px-3.5 py-2 text-xs font-bold text-amber-300 transition hover:bg-amber-400/25"
                >
                  Apply
                </button>
              </div>
              {appliedPromo === "ROYAL10" && (
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
                  <CrownIcon className="h-3.5 w-3.5" />
                  <span>ROYAL10 applied — 10% Royal Discount!</span>
                </div>
              )}

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal</span>
                  <span className="font-mono text-zinc-200">{formatPKR(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Royal Discount (10%)</span>
                    <span className="font-mono">-{formatPKR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-400">
                  <span>
                    {orderMode === "delivery" ? "Express Delivery" : "Pickup / Dine-In"}
                  </span>
                  <span className="font-mono text-zinc-200">
                    {deliveryFee === 0 ? "FREE" : formatPKR(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-2 text-sm font-extrabold text-white">
                  <span>Grand Total (PKR)</span>
                  <span className="font-mono text-base text-amber-300">
                    {formatPKR(grandTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCheckoutStep("details")}
                className="w-full rounded-xl bg-gradient-to-r from-[#E4002B] to-[#be0022] py-3.5 text-sm font-extrabold text-white shadow-[0_8px_24px_rgba(228,0,43,0.4)] transition hover:brightness-110"
              >
                Proceed to Checkout · {formatPKR(grandTotal)}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
