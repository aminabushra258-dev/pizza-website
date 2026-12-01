"use client";

import Image from "next/image";
import React, { useMemo, useState } from "react";
import {
  CATEGORIES,
  CategoryId,
  MENU_ITEMS,
  MenuItem,
  formatPKR,
} from "@/data/menu";
import { Header, OrderMode } from "./Header";
import { Sidebar } from "./Sidebar";
import { HeroCarousel } from "./HeroCarousel";
import { CategoryTabs, CravingFilter } from "./CategoryTabs";
import { MenuCard } from "./MenuCard";
import { CustomizeModal, CustomizedCartPayload } from "./CustomizeModal";
import { CartDrawer, CartLineItem } from "./CartDrawer";
import { BranchModal } from "./BranchModal";
import { Footer } from "./Footer";
import { CrownIcon, FlameIcon, StarIcon } from "./Icons";

export function PizzaStorefront() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [cravingFilter, setCravingFilter] = useState<CravingFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [orderMode, setOrderMode] = useState<OrderMode>("delivery");
  const [selectedCity, setSelectedCity] = useState("Lahore");
  const [selectedBranch, setSelectedBranch] = useState("Gulberg III MM Alam Rd");

  const [isDrawerSidebarOpen, setIsDrawerSidebarOpen] = useState(false);
  const [showDesktopSidebar, setShowDesktopSidebar] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBranchModalOpen, setIsBranchModalOpen] = useState(false);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartLineItem[]>([
    {
      cartKey: "sig-royal-crown__Large__Crown",
      id: "sig-royal-crown",
      name: "Royal Crown Crust Supreme",
      image: "/images/pizza-cassava.jpg",
      sizeLabel: 'Large (13")',
      crustLabel: "Stuffed Crown Crust",
      toppings: ["Extra Molten Mozzarella"],
      unitPrice: 3080,
      quantity: 1,
    },
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const addQuickItem = (item: MenuItem) => {
    const cartKey = `${item.id}__standard`;
    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: item.id,
          name: item.name,
          image: item.image,
          toppings: [],
          unitPrice: item.basePrice,
          quantity: 1,
        },
      ];
    });
    showToast(`Added ${item.name} (${formatPKR(item.basePrice)})`);
  };

  const addCustomizedItem = (payload: CustomizedCartPayload) => {
    const toppingsKey = payload.toppings.slice().sort().join("|");
    const cartKey = `${payload.item.id}__${payload.sizeLabel ?? ""}__${payload.crustLabel ?? ""}__${toppingsKey}__${payload.notes}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey
            ? { ...i, quantity: i.quantity + payload.quantity }
            : i
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: payload.item.id,
          name: payload.item.name,
          image: payload.item.image,
          sizeLabel: payload.sizeLabel,
          crustLabel: payload.crustLabel,
          toppings: payload.toppings,
          notes: payload.notes || undefined,
          unitPrice: payload.unitPrice,
          quantity: payload.quantity,
        },
      ];
    });
    showToast(
      `Added ${payload.quantity}x ${payload.item.name} to your bucket`
    );
  };

  const updateCartQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const removeCartItem = (cartKey: string) => {
    setCart((prev) => prev.filter((i) => i.cartKey !== cartKey));
  };

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }
      if (
        cravingFilter === "bestsellers" &&
        item.badge !== "Best Seller" &&
        item.badge !== "Chef's Royal"
      ) {
        return false;
      }
      if (cravingFilter === "spicy" && !item.isSpicy) {
        return false;
      }
      if (cravingFilter === "cheesy" && !item.isCheesy) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, cravingFilter, searchQuery]);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

  const handleOrderFeatured = (itemId: string) => {
    const found = MENU_ITEMS.find((i) => i.id === itemId);
    if (!found) return;
    if (found.isCustomizablePizza) {
      setCustomizingItem(found);
    } else {
      addQuickItem(found);
      setIsCartOpen(true);
    }
  };

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <div className="flex min-h-screen flex-col bg-[#09090b]">
      {/* Top Header: Extreme Left Logo + Hamburger, Extreme Right Cart */}
      <Header
        onOpenSidebar={() => setIsDrawerSidebarOpen(true)}
        onToggleDesktopSidebar={() => setShowDesktopSidebar((s) => !s)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenBranchModal={() => setIsBranchModalOpen(true)}
        cartCount={cartCount}
        cartTotal={cartTotal}
        orderMode={orderMode}
        onChangeOrderMode={setOrderMode}
        selectedCity={selectedCity}
        selectedBranch={selectedBranch}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Content Shell with Left Sidebar + Main Area */}
      <div className="flex flex-1">
        <Sidebar
          isDrawerOpen={isDrawerSidebarOpen}
          onCloseDrawer={() => setIsDrawerSidebarOpen(false)}
          showDesktopSidebar={showDesktopSidebar}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          orderMode={orderMode}
          onChangeOrderMode={setOrderMode}
          selectedCity={selectedCity}
          selectedBranch={selectedBranch}
          onOpenBranchModal={() => setIsBranchModalOpen(true)}
          onQuickOrderDeal={() => {
            const deal = MENU_ITEMS.find((i) => i.id === "deal-grand-double");
            if (deal) addQuickItem(deal);
          }}
        />

        <main className="min-w-0 flex-1">
          {/* Hero Carousel inspired by KFC Pakistan & Chunk N Cheese */}
          <HeroCarousel
            onSelectCategory={setActiveCategory}
            onOrderFeatured={handleOrderFeatured}
          />

          {/* Explore Categories Strip (KFC Pakistan style quick visual cards) */}
          <section className="mx-auto max-w-7xl px-4 py-7 sm:px-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl font-extrabold text-white sm:text-2xl">
                  Explore <span className="text-amber-400">Signature</span> Categories
                </h2>
                <p className="text-xs text-zinc-400">
                  Crafted for cheese lovers · All prices in Pakistani Rupees (PKR)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsDrawerSidebarOpen(true)}
                className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-300 transition hover:bg-amber-500/20"
              >
                Open Menu Sidebar
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {CATEGORIES.filter((c) => c.id !== "all").map((cat) => {
                const sample = MENU_ITEMS.find((m) => m.category === cat.id);
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat.id);
                      document
                        .getElementById("menu-grid")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`group flex flex-col items-center rounded-2xl border p-3 text-center transition ${
                      active
                        ? "border-amber-400 bg-gradient-to-b from-[#230b11] to-[#131318] shadow-[0_0_24px_rgba(245,158,11,0.18)]"
                        : "border-white/10 bg-[#121217] hover:border-amber-400/45 hover:bg-[#181820]"
                    }`}
                  >
                    <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-amber-400/50 transition-transform duration-300 group-hover:scale-105">
                      <Image
                        src={sample?.image ?? "/images/pizza-avatar.jpg"}
                        alt={cat.label}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="mt-2.5 text-xs font-extrabold text-white">
                      {cat.shortLabel}
                    </span>
                    <span className="mt-0.5 line-clamp-1 text-[10px] text-zinc-400">
                      {cat.tagline}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Sticky Menu Tabs & Filters */}
          <CategoryTabs
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            cravingFilter={cravingFilter}
            onChangeCravingFilter={setCravingFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          {/* Main Menu Grid */}
          <section
            id="menu-grid"
            className="mx-auto max-w-7xl px-4 py-8 sm:px-6"
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E4002B]">
                  <FlameIcon className="h-3.5 w-3.5" />
                  <span>Fresh Out Of The Oven</span>
                </div>
                <h2 className="mt-1 font-serif text-2xl font-extrabold text-white sm:text-3xl">
                  {activeCategoryMeta?.label ?? "Menu"}{" "}
                  <span className="text-base font-normal text-zinc-400">
                    ({filteredItems.length} items)
                  </span>
                </h2>
              </div>

              {(activeCategory !== "all" ||
                cravingFilter !== "all" ||
                searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("all");
                    setCravingFilter("all");
                    setSearchQuery("");
                  }}
                  className="rounded-xl border border-white/10 bg-[#14141a] px-3.5 py-2 text-xs font-bold text-zinc-300 transition hover:border-amber-400/50 hover:text-amber-300"
                >
                  Reset Filters
                </button>
              )}
            </div>

            {filteredItems.length === 0 ? (
              <div className="rounded-3xl border border-white/10 bg-[#121217] p-12 text-center">
                <p className="font-serif text-xl font-bold text-white">
                  No items matched your filter
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Try clearing your search or switching back to All Menu.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredItems.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    onSelect={(selected) => setCustomizingItem(selected)}
                    onQuickAdd={addQuickItem}
                  />
                ))}
              </div>
            )}
          </section>

          {/* Luxury Brand Avatar & Heritage Section */}
          <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
            <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-r from-[#1b080d] via-[#131218] to-[#1a1409] p-6 sm:p-10">
              <div className="grid items-center gap-8 md:grid-cols-12">
                <div className="flex justify-center md:col-span-4">
                  <div className="relative h-48 w-48 overflow-hidden rounded-full border-4 border-amber-400 shadow-[0_0_45px_rgba(212,175,55,0.3)] sm:h-56 sm:w-56">
                    <Image
                      src="/images/pizza-avatar.jpg"
                      alt="Luxury Avatar of Delicious Pizza"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4 md:col-span-8">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    <CrownIcon className="h-3.5 w-3.5" />
                    <span>The Delicious Pizza Luxury Standard</span>
                  </div>
                  <h2 className="font-serif text-2xl font-extrabold text-white sm:text-3xl">
                    Golden Cheese Pull Meets Artisan Wood-Fired Craft
                  </h2>
                  <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    Every Delicious Pizza dough ball is cold-fermented for 36 hours, topped with 100% Halal premium cuts, Pakistani charcoal tikka & behari infusions, and triple-blend molten mozzarella — delivered piping hot in our signature black-and-gold thermal boxes.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1 text-xs">
                    <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/40 px-3.5 py-2 text-amber-200">
                      <StarIcon className="h-4 w-4 text-amber-400" />
                      <span className="font-bold">4.9★ Customer Rating</span>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-black/40 px-3.5 py-2 font-bold text-white">
                      Starting at {formatPKR(380)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Footer */}
      <Footer onSelectCategory={setActiveCategory} />

      {/* Modals & Drawers */}
      <CustomizeModal
        key={customizingItem?.id ?? "closed"}
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onAddToCart={addCustomizedItem}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onClearCart={() => setCart([])}
        orderMode={orderMode}
        selectedCity={selectedCity}
        selectedBranch={selectedBranch}
      />

      <BranchModal
        isOpen={isBranchModalOpen}
        onClose={() => setIsBranchModalOpen(false)}
        selectedCity={selectedCity}
        selectedBranch={selectedBranch}
        onSelectLocation={(city, branch) => {
          setSelectedCity(city);
          setSelectedBranch(branch);
        }}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl border border-amber-400/50 bg-[#121218]/95 px-4 py-3 text-xs font-bold text-white shadow-2xl backdrop-blur">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="ml-2 rounded-lg bg-[#E4002B] px-2.5 py-1 text-[11px] font-extrabold text-white"
          >
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}
