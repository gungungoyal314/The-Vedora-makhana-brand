import { User } from 'firebase/auth';
import {
  ArrowRight,
  Check,
  Instagram,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CartCheckoutDrawer, CartEntry } from './components/CartCheckoutDrawer';
import { FaqSection } from './components/FaqSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductVisual } from './components/ProductVisual';
import { RoyalDivider } from './components/RoyalDivider';
import { RoyalProcessionBackdrop } from './components/RoyalProcessionBackdrop';
import { TrackOrderModal } from './components/TrackOrderModal';
import {
  DIETARY_PROMISES,
  ProductItem,
  VEDORA_CATALOG,
  VEDORA_CONTACT,
} from './data/catalog';
import { OrderRecord, subscribeAuthState } from './lib/firebase';

type FilterTab = 'all' | 'jars' | 'spiced' | 'classic' | 'combo';

const CART_STORAGE_KEY = 'vedora_cart_v1';
const ORDERS_STORAGE_KEY = 'vedora_recent_orders_v1';

export default function App() {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [heroProductId, setHeroProductId] = useState<string>('pink-salt-pepper');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTrackOpen, setIsTrackOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const [cart, setCart] = useState<CartEntry[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved) as { id: string; qty: number }[];
      return parsed
        .map((entry) => {
          const product = VEDORA_CATALOG.find((p) => p.id === entry.id);
          return product && entry.qty > 0 ? { product, qty: entry.qty } : null;
        })
        .filter((x): x is CartEntry => x !== null);
    } catch {
      return [];
    }
  });

  const [recentOrders, setRecentOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const unsubscribe = subscribeAuthState((authUser) => {
      setUser(authUser);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart.map((c) => ({ id: c.product.id, qty: c.qty }))),
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const singleJars = VEDORA_CATALOG.filter((p) => p.category !== 'combo');
  const heroProduct =
    singleJars.find((p) => p.id === heroProductId) || singleJars[1];

  const filteredProducts = VEDORA_CATALOG.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'jars') return item.category !== 'combo';
    return item.category === activeFilter;
  });

  const totalCartItems = cart.reduce((sum, entry) => sum + entry.qty, 0);

  function handleAddToCart(
    product: ProductItem,
    qty = 1,
    openDrawer = false,
  ) {
    setCart((prev) => {
      const existing = prev.find((c) => c.product.id === product.id);
      if (existing) {
        return prev.map((c) =>
          c.product.id === product.id
            ? { ...c, qty: Math.min(20, c.qty + qty) }
            : c,
        );
      }
      return [...prev, { product, qty }];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    } else {
      setToastMessage(`Added ${product.name} (${product.weightLabel}) to bag`);
    }
  }

  function handleUpdateQty(productId: string, nextQty: number) {
    setCart((prev) => {
      if (nextQty <= 0) {
        return prev.filter((c) => c.product.id !== productId);
      }
      return prev.map((c) =>
        c.product.id === productId
          ? { ...c, qty: Math.min(20, nextQty) }
          : c,
      );
    });
  }

  function handleClearCart() {
    setCart([]);
  }

  function handleOrderComplete(order: OrderRecord) {
    setRecentOrders((prev) => {
      const next = [order, ...prev.filter((o) => o.orderNumber !== order.orderNumber)].slice(0, 15);
      try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota issues
      }
      return next;
    });
  }

  function getQtyInCart(productId: string): number {
    return cart.find((c) => c.product.id === productId)?.qty || 0;
  }

  return (
    <div className="min-h-screen vedora-silk-bg text-[#1F1412] flex flex-col">
      {/* Slim Dismissible Royal Announcement Strip */}
      {!bannerDismissed && (
        <div className="bg-[#260408] text-[#FAF6EC] text-xs h-9 px-4 flex items-center justify-center relative border-b border-[#C59B43]/35">
          <p className="truncate pr-8 tabular-nums font-medium tracking-wide">
            Royal Launch Offer: 80g Signature Makhana Jars at ₹270 (MRP ₹300) · Free Pan-India Shipping on ₹499+
          </p>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-[#E6C77A]/80 hover:text-[#E6C77A] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FBF7EE]/95 backdrop-blur-md border-b border-[#C59B43]/30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#5C0A14] rounded-md"
          >
            <img
              src="/assets/aistudio/insta_logo_15f63c0f.png"
              alt="THE VEDORA emblem"
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-full object-cover ring-1 ring-[#C59B43]/60"
            />
            <span className="font-display text-2xl font-bold tracking-tight text-[#5C0A14]">
              THE VEDORA
            </span>
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5E4E48]"
          >
            <a
              href="#collection"
              onClick={() => setActiveFilter('jars')}
              className="hover:text-[#5C0A14] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Shop Jars
            </a>
            <a
              href="#collection"
              onClick={() => setActiveFilter('combo')}
              className="hover:text-[#5C0A14] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Combos
            </a>
            <a
              href="#craft"
              className="hover:text-[#5C0A14] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Our Craft
            </a>
            <a
              href="#faq"
              className="hover:text-[#5C0A14] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              FAQs
            </a>
            <button
              type="button"
              onClick={() => setIsTrackOpen(true)}
              className="hover:text-[#5C0A14] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Track Order
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsTrackOpen(true)}
              className="md:hidden px-3 py-2 text-xs font-medium text-[#1F1412] hover:bg-[#F3EAD8] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              Track
            </button>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="px-4 py-2 bg-[#5C0A14] text-[#FAF6EC] border border-[#C59B43]/50 text-xs sm:text-sm font-medium rounded-lg hover:bg-[#43060E] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer tabular-nums shadow-sm"
            >
              <ShoppingBag className="w-4 h-4 text-[#E6C77A]" />
              <span>Bag ({totalCartItems})</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Section 1: Deep Royal Heritage Hero with Elephant & Horse Frieze */}
        <section className="relative overflow-hidden vedora-royal-bg text-[#FAF6EC] border-b border-[#C59B43]/40">
          <RoyalProcessionBackdrop />
          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-16 lg:pt-14 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-wider text-[#E6C77A]">
                  THE VEDORA · A Taste of Luxury
                </p>

                <h1
                  className="font-display font-semibold text-[#FAF6EC] mt-3 leading-[1.06]"
                  style={{ fontSize: 'clamp(2.4rem, 4.3vw, 3.85rem)' }}
                >
                  Slow-Roasted Lotus Seeds, Crafted for Royal Palates
                </h1>

                <p className="text-base text-[#E6DAC3] mt-5 leading-relaxed max-w-xl">
                  Handpicked Indian Phool Makhana slow-roasted in cold-pressed olive oil and sealed fresh in 80g airtight jars. Taste all six gourmet flavours at our ₹270 online offer price.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href="#collection"
                    onClick={() => setActiveFilter('all')}
                    className="px-6 py-3 bg-[#C59B43] text-[#1F1412] text-sm font-semibold rounded-lg hover:bg-[#D5AE59] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-md"
                  >
                    Shop All 6 Flavours
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#collection"
                    onClick={() => setActiveFilter('combo')}
                    className="px-5 py-3 border border-[#E6C77A]/45 text-[#FAF6EC] text-sm font-medium rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Gift Combos
                  </a>
                </div>

                {/* Clean Unboxed Dietary Metadata */}
                <div className="mt-8 pt-6 border-t border-[#C59B43]/25 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#E6DAC3]">
                  {DIETARY_PROMISES.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-3">
                      <span className="text-[#FAF6EC]">{item}</span>
                      {idx < DIETARY_PROMISES.length - 1 && (
                        <span aria-hidden="true" className="text-[#E6C77A]">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Interactive Mehrab Arch Jar Showcase */}
              <div className="lg:col-span-6 bg-[#2A050A]/85 rounded-t-[110px] sm:rounded-t-[135px] rounded-b-2xl p-5 sm:p-7 flex flex-col justify-between border border-[#C59B43]/45 shadow-2xl">
                <div
                  onClick={() => setSelectedProduct(heroProduct)}
                  className="aspect-[4/3] w-full rounded-t-[92px] sm:rounded-t-[114px] rounded-b-xl overflow-hidden cursor-pointer group border border-[#C59B43]/30"
                >
                  <ProductVisual product={heroProduct} />
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-medium text-[#E6C77A]">
                        {heroProduct.weightLabel} · {heroProduct.categoryLabel}
                      </span>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF6EC]">
                        {heroProduct.name}
                      </h2>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right tabular-nums">
                        <span className="text-xl font-semibold text-[#FAF6EC]">
                          ₹{heroProduct.offerPriceInr}
                        </span>
                        <span className="ml-1.5 text-xs text-[#E6DAC3]/70 line-through">
                          ₹{heroProduct.mrpInr}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAddToCart(heroProduct, 1, true)}
                        className="px-4 py-2 bg-[#C59B43] text-[#1F1412] text-xs font-semibold rounded-lg hover:bg-[#D5AE59] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Order Now
                      </button>
                    </div>
                  </div>

                  {/* 6-Flavour Switcher Tabs */}
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                    {singleJars.map((jar) => {
                      const active = jar.id === heroProduct.id;
                      return (
                        <button
                          key={jar.id}
                          type="button"
                          onClick={() => setHeroProductId(jar.id)}
                          className={`px-2 py-2 rounded-lg text-[11px] font-medium transition-colors truncate cursor-pointer ${
                            active
                              ? 'bg-[#C59B43] text-[#1F1412] font-semibold'
                              : 'bg-[#3B070E]/90 text-[#FAF6EC] hover:bg-[#520A13] border border-[#C59B43]/25'
                          }`}
                          title={jar.name}
                        >
                          {jar.name.split(' ')[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Signature 6-Flavour Collection on Silk Jali Background */}
        <section
          id="collection"
          className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-20"
        >
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs font-semibold tracking-wider text-[#5C0A14]">
              80g Airtight Jars · ₹270 Online Offer
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1F1412] mt-1">
              The Signature Collection
            </h2>
            <RoyalDivider tone="light" />
          </div>

          {/* Segmented Filter Control */}
          <div className="flex justify-center mb-10">
            <div className="flex flex-wrap items-center justify-center gap-1 p-1.5 vedora-sandstone-bg border border-[#C59B43]/30 rounded-xl">
              {[
                { id: 'all' as FilterTab, label: 'All Products' },
                { id: 'jars' as FilterTab, label: 'All 6 Flavours' },
                { id: 'spiced' as FilterTab, label: 'Spiced & Smoky' },
                { id: 'classic' as FilterTab, label: 'Classic & Creamy' },
                { id: 'combo' as FilterTab, label: 'Value Combos' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeFilter === tab.id
                      ? 'bg-[#5C0A14] text-[#FAF6EC] shadow-sm'
                      : 'text-[#5E4E48] hover:text-[#1F1412]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Column Uniform Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => {
              const inCartQty = getQtyInCart(product.id);
              const savings = product.mrpInr - product.offerPriceInr;

              return (
                <article
                  key={product.id}
                  className="group bg-[#FFFCF7] border border-[#C59B43]/30 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C59B43]/75 hover:shadow-lg"
                >
                  <div>
                    <div className="p-2.5 pb-0">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="w-full aspect-[4/3] block overflow-hidden rounded-t-xl rounded-b-md text-left cursor-pointer border border-[#C59B43]/20 focus-visible:outline-2 focus-visible:outline-[#5C0A14]"
                      >
                        <ProductVisual product={product} />
                      </button>
                    </div>

                    <div className="p-5 pb-4">
                      {/* Clean Unboxed Metadata */}
                      <div className="flex items-center justify-between gap-2 text-xs text-[#5E4E48]">
                        <span className="tabular-nums">
                          {product.weightLabel} · {product.categoryLabel}
                        </span>
                        {product.tagText && (
                          <span className="font-semibold text-[#5C0A14]">
                            {product.tagText}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="mt-1.5 text-left block w-full cursor-pointer"
                      >
                        <h3 className="font-display text-2xl font-semibold text-[#1F1412] group-hover:text-[#5C0A14] transition-colors leading-snug">
                          {product.name}
                        </h3>
                      </button>

                      <p className="text-xs text-[#5E4E48] mt-1 line-clamp-1">
                        {product.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[#C59B43]/20 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div className="flex items-baseline gap-2 tabular-nums">
                        <span className="text-lg font-semibold text-[#1F1412]">
                          ₹{product.offerPriceInr}
                        </span>
                        <span className="text-xs text-[#5E4E48] line-through">
                          ₹{product.mrpInr}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-[#1F512E] tabular-nums">
                        Save ₹{savings}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {inCartQty > 0 ? (
                        <div className="flex-1 h-10 inline-flex items-center justify-between border border-[#5C0A14] rounded-lg px-1 bg-[#5C0A14]/6">
                          <button
                            type="button"
                            onClick={() => handleUpdateQty(product.id, inCartQty - 1)}
                            aria-label={`Remove one ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#5C0A14] hover:bg-white rounded-md cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-semibold text-[#5C0A14] tabular-nums">
                            {inCartQty} in bag
                          </span>
                          <button
                            type="button"
                            onClick={() => handleUpdateQty(product.id, inCartQty + 1)}
                            aria-label={`Add one more ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#5C0A14] hover:bg-white rounded-md cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAddToCart(product, 1, false)}
                          className="flex-1 h-10 px-4 bg-[#5C0A14] text-[#FAF6EC] border border-[#C59B43]/40 text-xs font-semibold rounded-lg hover:bg-[#43060E] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Add to Bag
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="h-10 px-3.5 border border-[#C59B43]/45 text-[#1F1412] text-xs font-medium rounded-lg hover:bg-[#F3EAD8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 3: Royal Heritage & Craftsmanship */}
        <section
          id="craft"
          className="vedora-royal-bg text-[#FAF6EC] border-t border-[#C59B43]/40"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 vedora-sandstone-bg text-[#1F1412] rounded-t-[120px] rounded-b-2xl p-8 border-2 border-[#C59B43]/60 flex flex-col items-center text-center shadow-2xl">
                <img
                  src="/assets/aistudio/insta_logo_15f63c0f.png"
                  alt="THE VEDORA — A Taste of Luxury"
                  referrerPolicy="no-referrer"
                  className="w-44 h-44 object-contain"
                />
                <RoyalDivider tone="light" />
                <h3 className="font-display text-2xl font-semibold text-[#5C0A14] mt-2">
                  Rooted in Purity, Roasted to Perfection
                </h3>
                <p className="text-xs text-[#5E4E48] mt-2 leading-relaxed max-w-sm">
                  Every 80g PET jar is induction-sealed immediately after small-batch roasting so each lotus seed reaches you crisp, aromatic, and free of palm oil or preservatives.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#E6C77A]">
                    Indian Craft Heritage
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6EC] mt-1">
                    A Taste of Luxury in Every Crunch
                  </h2>
                </div>

                <div className="divide-y divide-[#C59B43]/25 border-y border-[#C59B43]/25">
                  <div className="py-4">
                    <h3 className="text-sm font-semibold text-[#E6C77A]">
                      01. Hand-Sorted Mithila Phool Makhana
                    </h3>
                    <p className="text-sm text-[#E6DAC3] mt-1 leading-relaxed">
                      We select jumbo, evenly popped Indian lotus seeds for an airy crunch that holds authentic spice blends without feeling heavy.
                    </p>
                  </div>
                  <div className="py-4">
                    <h3 className="text-sm font-semibold text-[#E6C77A]">
                      02. Slow-Roasted in Cold-Pressed Olive Oil
                    </h3>
                    <p className="text-sm text-[#E6DAC3] mt-1 leading-relaxed">
                      Never deep-fried and strictly zero palm oil. Each batch is slow-roasted at controlled heat to preserve plant protein and dietary fibre.
                    </p>
                  </div>
                  <div className="py-4">
                    <h3 className="text-sm font-semibold text-[#E6C77A]">
                      03. 80g Travel-Ready Airtight Jars
                    </h3>
                    <p className="text-sm text-[#E6DAC3] mt-1 leading-relaxed">
                      Packed in crystal-clear reusable PET jars so your Peri Peri, Pink Salt & Pepper, Butter Cheese, Pudina, Barbecue, and Cream & Onion jars stay fresh till the last seed.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Customer FAQs */}
        <FaqSection />
      </main>

      {/* Imperial Maroon Footer with Antique Gold Trim & Official Contact Details */}
      <footer className="bg-[#220408] text-[#FAF6EC] border-t border-[#C59B43]/40">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/aistudio/insta_logo_15f63c0f.png"
                alt="THE VEDORA"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover ring-1 ring-[#C59B43]/60"
              />
              <span className="font-display text-2xl font-semibold tracking-tight text-[#FAF6EC]">
                THE VEDORA
              </span>
            </div>
            <p className="text-xs text-[#E6DAC3]/80 mt-3 leading-relaxed max-w-xs">
              A Taste of Luxury. Small-batch Indian roasted gourmet makhana in 80g crystal-clear jars, crafted in Jaipur and delivered pan-India.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#E6C77A] mb-3">
              Signature 80g Flavours
            </h4>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-[#E6DAC3]/85">
              {singleJars.map((jar) => (
                <li key={jar.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(jar)}
                    className="hover:text-white hover:underline underline-offset-4 cursor-pointer text-left"
                  >
                    {jar.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#E6C77A] mb-3">
              Contact & Location
            </h4>
            <ul className="space-y-2.5 text-xs text-[#E6DAC3]/90">
              <li>
                <a
                  href={`tel:+91${VEDORA_CONTACT.phoneRaw}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E6C77A] shrink-0" />
                  <span>{VEDORA_CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${VEDORA_CONTACT.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#E6C77A] shrink-0" />
                  <span>{VEDORA_CONTACT.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={VEDORA_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#E6C77A] shrink-0" />
                  <span>{VEDORA_CONTACT.instagramHandle}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-[#E6DAC3]/85">
                <MapPin className="w-3.5 h-3.5 text-[#E6C77A] shrink-0" />
                <span>{VEDORA_CONTACT.location}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#E6C77A] mb-3">
              Orders & Payments
            </h4>
            <p className="text-xs text-[#E6DAC3]/80 leading-relaxed">
              UPI, Credit & Debit Cards, Netbanking, and Cash on Delivery accepted. Free shipping on orders ₹499 and above.
            </p>
            <div className="mt-4 flex items-center gap-4 text-xs">
              <button
                type="button"
                onClick={() => setIsTrackOpen(true)}
                className="text-[#E6C77A] font-medium underline underline-offset-4 cursor-pointer"
              >
                Track Your Order
              </button>
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="text-[#E6C77A] font-medium underline underline-offset-4 cursor-pointer"
              >
                Open Bag ({totalCartItems})
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#C59B43]/20 py-4 px-4 sm:px-6 text-center text-xs text-[#E6DAC3]/60">
          © {new Date().getFullYear()} THE VEDORA · Jaipur, Rajasthan. All rights reserved.
        </div>
      </footer>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-40 bg-[#260408] text-[#FAF6EC] border border-[#C59B43]/50 px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 text-xs">
          <Check className="w-4 h-4 text-[#E6C77A] shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="font-semibold text-[#E6C77A] hover:underline whitespace-nowrap cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartCheckoutDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onAddProduct={handleAddToCart}
        onClearCart={handleClearCart}
        user={user}
        onOrderComplete={handleOrderComplete}
      />

      <TrackOrderModal
        isOpen={isTrackOpen}
        onClose={() => setIsTrackOpen(false)}
        user={user}
        recentOrders={recentOrders}
      />
    </div>
  );
}
