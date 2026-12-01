export type CategoryId =
  | "all"
  | "deals"
  | "signature-pizzas"
  | "classic-pizzas"
  | "burgers"
  | "pasta-platters"
  | "sides"
  | "drinks-desserts";

export interface Category {
  id: CategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
  badge?: string;
}

export interface PizzaSizeOption {
  id: "small" | "medium" | "large" | "party";
  label: string;
  inches: string;
  priceDelta: number;
}

export interface CrustOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface ToppingOption {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<CategoryId, "all">;
  description: string;
  basePrice: number; // In Pakistani Rupees (PKR)
  originalPrice?: number;
  image: string;
  badge?: "Best Seller" | "Chef's Royal" | "Hot & Spicy" | "Cheese Pull" | "Value Deal" | "New";
  rating: number;
  prepTime: string;
  isCustomizablePizza?: boolean;
  isSpicy?: boolean;
  isCheesy?: boolean;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  priceLabel: string;
  ctaLabel: string;
  targetCategory: CategoryId;
  featuredItemId: string;
  image: string;
}

export interface BranchCity {
  city: string;
  branches: string[];
  deliveryEta: string;
}

export function formatPKR(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString("en-PK")}`;
}

export const CATEGORIES: Category[] = [
  {
    id: "all",
    label: "All Menu",
    shortLabel: "All",
    tagline: "Complete Luxury Selection",
  },
  {
    id: "deals",
    label: "Royal Deals",
    shortLabel: "Deals",
    tagline: "Value Combos & Family Boxes",
    badge: "HOT",
  },
  {
    id: "signature-pizzas",
    label: "Signature Pizzas",
    shortLabel: "Signature",
    tagline: "Crown Crust & Molten Cheese",
    badge: "VIP",
  },
  {
    id: "classic-pizzas",
    label: "Classic & Desi",
    shortLabel: "Classic",
    tagline: "Pakistani Fusion Favorites",
  },
  {
    id: "burgers",
    label: "Loaded Burgers",
    shortLabel: "Burgers",
    tagline: "Crispy Zinger & Smash",
  },
  {
    id: "pasta-platters",
    label: "Pasta & Platters",
    shortLabel: "Pasta",
    tagline: "Oven-Baked & Stuffed Rolls",
  },
  {
    id: "sides",
    label: "Sides & Fries",
    shortLabel: "Sides",
    tagline: "Loaded Fries, Wings & Bread",
  },
  {
    id: "drinks-desserts",
    label: "Drinks & Desserts",
    shortLabel: "Desserts",
    tagline: "Molten Lava, Shakes & Sodas",
  },
];

export const PIZZA_SIZES: PizzaSizeOption[] = [
  { id: "small", label: "Small", inches: '8"', priceDelta: 0 },
  { id: "medium", label: "Medium", inches: '10"', priceDelta: 550 },
  { id: "large", label: "Large", inches: '13"', priceDelta: 1100 },
  { id: "party", label: "Royal Party", inches: '16"', priceDelta: 1750 },
];

export const PIZZA_CRUSTS: CrustOption[] = [
  { id: "artisan-pan", label: "Artisan Hand-Tossed Pan", priceDelta: 0 },
  { id: "crown-crust", label: "Stuffed Crown Crust", priceDelta: 350 },
  { id: "cheese-burst", label: "Molten Cheese Burst", priceDelta: 300 },
  { id: "thin-crispy", label: "Italian Thin & Crispy", priceDelta: 0 },
];

export const EXTRA_TOPPINGS: ToppingOption[] = [
  { id: "extra-mozzarella", label: "Extra Molten Mozzarella", price: 280 },
  { id: "smoked-tikka", label: "Charcoal Tikka Chunks", price: 320 },
  { id: "jalapenos", label: "Pickled Jalapeños & Olives", price: 160 },
  { id: "garlic-herb-dip", label: "Signature Garlic Herb Dip", price: 140 },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-royal-crown",
    eyebrow: "SIGNATURE LUXURY EDITION",
    title: "The Royal Crown",
    highlight: "Crust Feast",
    description:
      "Hand-stretched golden dough crowned with molten mozzarella pockets, charcoal-grilled malai & tikka chicken, smoked bell peppers, and signature garlic truffle drizzle.",
    priceLabel: "Starting at Rs. 1,350",
    ctaLabel: "Order Signature Pizza",
    targetCategory: "signature-pizzas",
    featuredItemId: "sig-royal-crown",
    image: "/images/pizza-avatar.jpg",
  },
  {
    id: "slide-double-up",
    eyebrow: "CHUNK & SHARE SPECIAL",
    title: "Grand Double Up",
    highlight: "Family Box",
    description:
      "2 Large Signature Pizzas, 6 Crispy Peri-Peri Wings, 4 Cheesy Garlic Breads, and a 1.5L Chilled Beverage. Crafted for Lahore & Islamabad feast nights.",
    priceLabel: "Only Rs. 3,890",
    ctaLabel: "Grab Royal Deal",
    targetCategory: "deals",
    featuredItemId: "deal-grand-double",
    image: "/images/pizza-cassava.jpg",
  },
  {
    id: "slide-chunky-duo",
    eyebrow: "CRISPY & CHEESE-LOADED",
    title: "Midnight Firehouse",
    highlight: "Burger & Fries",
    description:
      "Double crispy zinger fillets drenched in molten cheddar sauce paired with our iconic Loaded Pizza Fries — hot, bold, and delivered until 3:00 AM.",
    priceLabel: "Combo at Rs. 1,490",
    ctaLabel: "Explore Burgers & Sides",
    targetCategory: "burgers",
    featuredItemId: "deal-midnight-duo",
    image: "/images/burger-aussie.jpg",
  },
];

export const BRANCH_CITIES: BranchCity[] = [
  {
    city: "Lahore",
    branches: ["Gulberg III MM Alam Rd", "DHA Phase 5 Raya", "Johar Town Emporium"],
    deliveryEta: "25–35 mins",
  },
  {
    city: "Islamabad",
    branches: ["F-7 Markaz Jinnah Super", "F-11 Markaz", "Bahria Town Phase 7"],
    deliveryEta: "30–40 mins",
  },
  {
    city: "Karachi",
    branches: ["Clifton Block 4", "DHA Phase 6 Bukhari", "Gulshan-e-Iqbal"],
    deliveryEta: "30–45 mins",
  },
  {
    city: "Faisalabad",
    branches: ["Kohinoor City", "D-Ground Peoples Colony"],
    deliveryEta: "25–35 mins",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // ROYAL DEALS
  {
    id: "deal-grand-double",
    name: "Grand Double Up Feast",
    category: "deals",
    description:
      "2 Large Signature Pizzas + 6 Crispy Hot Wings + Cheesy Garlic Bread (4 pcs) + 1.5L Soft Drink.",
    basePrice: 3890,
    originalPrice: 4650,
    image: "/images/pizza-cassava.jpg",
    badge: "Value Deal",
    rating: 4.9,
    prepTime: "25–30 min",
    isCheesy: true,
  },
  {
    id: "deal-royal-solo",
    name: "Royal Solo Box",
    category: "deals",
    description:
      "1 Medium Signature Crown Crust Pizza + 4 Crispy Nuggets + Garlic Dip + 345ml Chilled Drink.",
    basePrice: 1790,
    originalPrice: 2150,
    image: "/images/pizza-margherita.jpg",
    badge: "Best Seller",
    rating: 4.8,
    prepTime: "20–25 min",
    isCheesy: true,
  },
  {
    id: "deal-midnight-duo",
    name: "Midnight Cheese & Zinger Duo",
    category: "deals",
    description:
      "2 Double Crispy Cheese Zinger Burgers + 1 Large Loaded Pizza Fries + 2 Regular Drinks.",
    basePrice: 1490,
    originalPrice: 1850,
    image: "/images/burger-aussie.jpg",
    badge: "Hot & Spicy",
    rating: 4.9,
    prepTime: "18–22 min",
    isSpicy: true,
    isCheesy: true,
  },
  {
    id: "deal-party-mansion",
    name: "The Imperial Party Crate",
    category: "deals",
    description:
      "2 Royal Party 16\" Pizzas + 1 Creamy Alfredo Pasta + 8 Stuffed Chicken Rolls + 2x 1.5L Drinks.",
    basePrice: 6490,
    originalPrice: 7600,
    image: "/images/pizza-avatar.jpg",
    badge: "Chef's Royal",
    rating: 5.0,
    prepTime: "30–35 min",
    isCheesy: true,
  },

  // SIGNATURE PIZZAS
  {
    id: "sig-royal-crown",
    name: "Royal Crown Crust Supreme",
    category: "signature-pizzas",
    description:
      "Signature mozzarella-stuffed crown crust loaded with smoky chicken fajita, beef pepperoni, mushrooms, olives & garlic butter finish.",
    basePrice: 1350,
    image: "/images/pizza-cassava.jpg",
    badge: "Chef's Royal",
    rating: 4.9,
    prepTime: "20–25 min",
    isCustomizablePizza: true,
    isCheesy: true,
  },
  {
    id: "sig-malai-truffle",
    name: "Mughlai Malai Cheese Pull",
    category: "signature-pizzas",
    description:
      "Velvety Afghani malai boti chunks, triple-blend cheddar & mozzarella, caramelized onions, jalapeños & white truffle ranch swirl.",
    basePrice: 1390,
    image: "/images/pizza-matambre.jpg",
    badge: "Cheese Pull",
    rating: 4.9,
    prepTime: "20–25 min",
    isCustomizablePizza: true,
    isCheesy: true,
  },
  {
    id: "sig-firehouse-peri",
    name: "Firehouse Peri-Peri Volcano",
    category: "signature-pizzas",
    description:
      "Flame-charred peri-peri chicken, smoked turkey strips, red chili flakes, roasted peppers & fiery habanero cheese drizzle.",
    basePrice: 1350,
    image: "/images/pizza-avatar.jpg",
    badge: "Hot & Spicy",
    rating: 4.8,
    prepTime: "20–25 min",
    isCustomizablePizza: true,
    isSpicy: true,
    isCheesy: true,
  },
  {
    id: "sig-quadra-cheese",
    name: "Quadra Gold Quattro Formaggi",
    category: "signature-pizzas",
    description:
      "Artisan wood-fired base layered with buffalo mozzarella, aged cheddar, parmesan crisp, cream cheese & fresh emerald basil.",
    basePrice: 1290,
    image: "/images/pizza-margherita.jpg",
    badge: "Best Seller",
    rating: 4.9,
    prepTime: "18–22 min",
    isCustomizablePizza: true,
    isCheesy: true,
  },

  // CLASSIC & DESI PIZZAS
  {
    id: "cls-behari-kabab",
    name: "Smoked Behari Kabab",
    category: "classic-pizzas",
    description:
      "Authentic Pakistani spiced behari chicken strips, red onions, green chilies, cilantro, and generous melted mozzarella.",
    basePrice: 1150,
    image: "/images/pizza-matambre.jpg",
    badge: "Best Seller",
    rating: 4.8,
    prepTime: "18–22 min",
    isCustomizablePizza: true,
    isSpicy: true,
  },
  {
    id: "cls-chicken-tikka",
    name: "Lahori Charcoal Tikka",
    category: "classic-pizzas",
    description:
      "Classic tandoori chicken tikka marinated in stone-ground spices with sweet corn, onions & rich tomato marinara.",
    basePrice: 1090,
    image: "/images/pizza-cassava.jpg",
    rating: 4.7,
    prepTime: "18–22 min",
    isCustomizablePizza: true,
    isSpicy: true,
  },
  {
    id: "cls-pepperoni-classic",
    name: "Artisan Beef Pepperoni",
    category: "classic-pizzas",
    description:
      "100% Halal crispy-edged beef pepperoni layered generously over slow-simmered San Marzano style tomato sauce & mozzarella.",
    basePrice: 1190,
    image: "/images/pizza-avatar.jpg",
    badge: "Cheese Pull",
    rating: 4.8,
    prepTime: "18–22 min",
    isCustomizablePizza: true,
    isCheesy: true,
  },

  // LOADED BURGERS
  {
    id: "brg-chunky-zinger",
    name: "Chunky Gold Cheese Zinger",
    category: "burgers",
    description:
      "Extra-crunchy thigh fillet, double melted cheddar slice, dynamite sauce, iceberg lettuce & brioche bun.",
    basePrice: 690,
    image: "/images/burger-aussie.jpg",
    badge: "Best Seller",
    rating: 4.9,
    prepTime: "15–18 min",
    isSpicy: true,
    isCheesy: true,
  },
  {
    id: "brg-royal-smash",
    name: "Double Wagyu-Style Beef Smash",
    category: "burgers",
    description:
      "Two seared halal beef patties, smoky caramelized onions, melted American cheese, pickles & truffle steak mayo.",
    basePrice: 950,
    image: "/images/burger-kofta.jpg",
    badge: "Chef's Royal",
    rating: 4.9,
    prepTime: "16–20 min",
    isCheesy: true,
  },

  // PASTA & PLATTERS
  {
    id: "pst-creamy-alfredo",
    name: "Oven-Baked Chicken Alfredo",
    category: "pasta-platters",
    description:
      "Penne pasta tossed in rich parmesan cream sauce, grilled herb chicken, sautéed mushrooms & baked mozzarella crust.",
    basePrice: 1050,
    image: "/images/pasta-alfredo.jpg",
    badge: "Cheese Pull",
    rating: 4.8,
    prepTime: "18–22 min",
    isCheesy: true,
  },
  {
    id: "pst-royal-platter",
    name: "Chunk & Cheese Royal Platter",
    category: "pasta-platters",
    description:
      "4 Stuffed Behari Chicken Rolls, spicy chicken wings, crispy seasoned fries, and twin signature dipping sauces.",
    basePrice: 1250,
    image: "/images/platter-shawarma.jpg",
    badge: "New",
    rating: 4.8,
    prepTime: "20–24 min",
    isSpicy: true,
  },

  // SIDES & FRIES
  {
    id: "sid-loaded-fries",
    name: "Loaded Pizza Fries",
    category: "sides",
    description:
      "Golden crispy fries smothered in molten cheddar-mozzarella blend, tikka chunks, jalapeños, olives & smoky chipotle drizzle.",
    basePrice: 790,
    image: "/images/fries-yuca.jpg",
    badge: "Cheese Pull",
    rating: 4.9,
    prepTime: "12–15 min",
    isCheesy: true,
  },
  {
    id: "sid-cheesy-garlic",
    name: "Stuffed Cheesy Mozzarella Sticks",
    category: "sides",
    description:
      "6 golden crispy mozzarella sticks seasoned with roasted garlic herb butter and served with marinara dip.",
    basePrice: 490,
    image: "/images/cheese-sticks.jpg",
    rating: 4.7,
    prepTime: "10–14 min",
    isCheesy: true,
  },
  {
    id: "sid-peri-wings",
    name: "Flaming Peri-Peri Wings (8 pcs)",
    category: "sides",
    description:
      "Crispy-glazed chicken wings tossed in fiery peri-peri reduction, served with cool garlic ranch.",
    basePrice: 690,
    image: "/images/wings-crispy.jpg",
    badge: "Hot & Spicy",
    rating: 4.8,
    prepTime: "14–18 min",
    isSpicy: true,
  },

  // DRINKS & DESSERTS
  {
    id: "drk-molten-lava",
    name: "Belgian Molten Lava Cake",
    category: "drinks-desserts",
    description:
      "Warm dark chocolate soufflé cake with a rich flowing ganache center, dusted with powdered sugar glaze.",
    basePrice: 590,
    image: "/images/dessert-lava.jpg",
    badge: "Chef's Royal",
    rating: 4.9,
    prepTime: "12–15 min",
  },
  {
    id: "drk-mint-margarita",
    name: "Chilled Mint Margarita Pitcher",
    category: "drinks-desserts",
    description:
      "Zesty fresh lime, crushed garden mint, sparkling chill & salted rim — crafted to pair with spicy pizzas.",
    basePrice: 380,
    image: "/images/drink-mint.jpg",
    rating: 4.8,
    prepTime: "5–8 min",
  },
];
