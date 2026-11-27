import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { History, Minus, Plus, Search, ShoppingBag, Zap } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import type { MenuCategory, MenuItem } from '../types/menu';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/whatsapp';
import { FoodImage } from './FoodImage';

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  const { addMenuItem, openCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  const activeVariant = item.variants ? item.variants[selectedVariantIdx] : undefined;
  const activePrice = activeVariant ? activeVariant.price : item.price;

  const handleAdd = () => {
    addMenuItem(item, quantity, activeVariant);
  };

  const handleOrderNow = () => {
    addMenuItem(item, quantity, activeVariant);
    openCart();
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-charcoal-900 transition-transform duration-200 hover:-translate-y-0.5 hover:border-gold-400/35"
    >
      {/* 4:3 Individual Food Photograph */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal-800">
        <FoodImage
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-900/70 via-transparent to-transparent" />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Clean Unboxed Metadata (Zero-Pill Discipline) */}
        <div className="flex items-center justify-between gap-2 text-xs text-stone-400">
          <span className="font-medium uppercase tracking-wider text-gold-400/90">
            {item.menuCategory}
          </span>
          <span>
            {item.unit}
            {item.spiceLevel ? ` · ${item.spiceLevel}` : ''}
          </span>
        </div>

        {/* Title & Tabular Price */}
        <div className="mt-2 flex items-baseline justify-between gap-3">
          <h3 className="font-display text-2xl font-bold tracking-tight text-white">
            {item.name}
          </h3>
          <span className="tabular-nums shrink-0 font-display text-2xl font-extrabold text-gold-400">
            {activePrice !== null ? `${formatCurrency(activePrice)}` : 'Confirm Rate'}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-300">
          {item.description}
        </p>

        {item.needsConfirmation && item.confirmationNote && (
          <p className="mt-2 text-xs text-amber-300/90">{item.confirmationNote}</p>
        )}

        {/* Variant Switcher (e.g. Kabab Roll 150 / 250) */}
        {item.variants && (
          <div
            className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl bg-charcoal-950 p-1"
            role="group"
            aria-label={`${item.name} size options`}
          >
            {item.variants.map((variant, idx) => (
              <button
                key={variant.label}
                type="button"
                onClick={() => setSelectedVariantIdx(idx)}
                className={`min-h-[36px] rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  selectedVariantIdx === idx
                    ? 'bg-gold-400 text-charcoal-950'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                {variant.label}
              </button>
            ))}
          </div>
        )}

        {/* Quantity Stepper + Cart Actions */}
        <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-stone-400">Quantity</span>
            <div className="inline-flex items-center rounded-lg border border-white/15 bg-charcoal-950">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label={`Decrease quantity for ${item.name}`}
                className="flex h-10 w-10 items-center justify-center text-stone-300 transition-colors hover:text-gold-400 cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="tabular-nums min-w-[2.25rem] text-center text-sm font-bold text-white">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label={`Increase quantity for ${item.name}`}
                className="flex h-10 w-10 items-center justify-center text-stone-300 transition-colors hover:text-gold-400 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-gold-400/40 bg-gold-400/10 px-3 py-2 text-xs font-bold text-gold-400 transition-all duration-150 hover:bg-gold-400 hover:text-charcoal-950 active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Add to Cart</span>
            </button>

            <button
              type="button"
              onClick={handleOrderNow}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-crimson-600 px-3 py-2 text-xs font-bold text-white transition-all duration-150 hover:bg-crimson-500 active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Order Now</span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export const MenuSection: React.FC = () => {
  const { recentOrders, openOrders } = useCart();
  const [activeCategory, setActiveCategory] = useState<'All' | MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.menuCategory.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="menu" className="bg-charcoal-950 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-crimson-500">
              Official Rate List
            </p>
            <h2 className="font-display mt-1 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              OUR COMPLETE MENU
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-stone-300 sm:text-base">
              Every skewer, burger, shawarma, and paratha roll prepared fresh over live charcoal
              with authentic Desi spices. Original menu rates and serving units preserved.
            </p>
          </div>

          {/* Search & Recent Orders Mini-Dashboard Trigger */}
          <div className="flex w-full flex-col gap-2.5 sm:flex-row lg:w-auto">
            <div className="relative w-full sm:w-64 lg:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search kabab, burger, roll..."
                aria-label="Search menu items"
                className="h-11 w-full rounded-xl border border-white/15 bg-charcoal-900 pl-10 pr-4 text-sm text-white placeholder:text-stone-500 focus:border-gold-400 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={openOrders}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-charcoal-900 px-4 text-xs font-semibold text-stone-200 transition-colors hover:border-gold-400/50 hover:text-gold-400 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <History className="h-4 w-4 text-gold-400 shrink-0" aria-hidden="true" />
              <span>Recent Orders</span>
              <span className="tabular-nums text-gold-400">({recentOrders.length})</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-6 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter menu by category"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                  isActive
                    ? 'bg-gold-400 text-charcoal-950 shadow-lg shadow-gold-500/15'
                    : 'border border-white/10 bg-charcoal-900 text-stone-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-white/10 bg-charcoal-900 p-12 text-center">
            <p className="font-display text-2xl font-bold text-white">No dishes matched your search</p>
            <p className="mt-2 text-sm text-stone-400">
              Try clearing your search filter or switching to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-xl bg-gold-400 px-5 py-2 text-sm font-bold text-charcoal-950 cursor-pointer"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
