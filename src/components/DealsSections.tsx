import React from 'react';
import { motion } from 'motion/react';
import { Check, ShoppingBag, Users, Zap } from 'lucide-react';
import {
  FAMILY_DEALS,
  FRIENDS_DEALS,
  SATRANGI_PLATTER,
  STUDENTS_DEALS,
} from '../data/menuData';
import type { Deal } from '../types/menu';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/whatsapp';
import { FoodImage } from './FoodImage';

export const DealsSections: React.FC = () => {
  const { addDeal, openCart } = useCart();

  const handleOrderDealNow = (deal: Deal) => {
    addDeal(deal, 1);
    openCart();
  };

  return (
    <>
      {/* STUDENTS DEALS — Rs. 499/- */}
      <section id="students-deals" className="border-t border-white/10 bg-charcoal-900 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">
                Value Solo Combos
              </p>
              <h2 className="font-display mt-1 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                STUDENTS DEALS
              </h2>
              <p className="mt-2 max-w-xl text-sm text-stone-300 sm:text-base">
                Five freshly grilled solo BBQ combos complete with naan, raita, special BBQ sauce,
                and a chilled 350ml drink.
              </p>
            </div>
            <div className="inline-flex items-center gap-3 self-start rounded-2xl border border-crimson-500/40 bg-crimson-600/15 px-5 py-3 sm:self-auto">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-200">
                Every Student Deal
              </span>
              <span className="tabular-nums font-display text-3xl font-extrabold text-gold-400">
                499/-
              </span>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STUDENTS_DEALS.map((deal, idx) => (
              <motion.article
                key={deal.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-charcoal-950 transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-500/50"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-800">
                  <FoodImage
                    src={deal.image}
                    alt={`${deal.title} — ${deal.items.map((i) => i.name).join(', ')}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 rounded-lg bg-crimson-600 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg">
                    {deal.dealNumber}
                  </div>
                  <div className="tabular-nums absolute right-4 top-4 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-gold-400 text-charcoal-950 shadow-xl">
                    <span className="font-display text-lg font-extrabold leading-none">
                      {deal.price}/-
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-2xl font-bold text-white">{deal.title}</h3>
                  <p className="mt-1 text-xs text-stone-400">{deal.description}</p>

                  <ul className="mt-4 flex-1 space-y-1.5 border-t border-white/10 pt-3.5 text-sm text-stone-200">
                    {deal.items.map((line, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-gold-400" aria-hidden="true" />
                        <span className="tabular-nums font-semibold text-gold-400">{line.qty}</span>
                        <span>{line.name}</span>
                      </li>
                    ))}
                  </ul>

                  {deal.needsConfirmation && deal.confirmationNote && (
                    <p className="mt-3 text-xs text-amber-300/90">{deal.confirmationNote}</p>
                  )}

                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => addDeal(deal, 1)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-gold-400/40 bg-gold-400/10 px-3 py-2 text-xs font-bold text-gold-400 transition-colors hover:bg-gold-400 hover:text-charcoal-950 whitespace-nowrap cursor-pointer"
                    >
                      <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Add to Cart</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOrderDealNow(deal)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-crimson-600 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-crimson-500 whitespace-nowrap cursor-pointer"
                    >
                      <Zap className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Order Now</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FRIENDS DEALS — Rs. 999/- */}
      <section id="friends-deals" className="border-t border-white/10 bg-charcoal-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-crimson-500">
                Made For Sharing
              </p>
              <h2 className="font-display mt-1 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                FRIENDS DEALS
              </h2>
              <p className="mt-2 max-w-xl text-sm text-stone-300 sm:text-base">
                Three crowd-pleasing BBQ combos served with warm naans, 0.5L drink, raita, and
                special BBQ sauce.
              </p>
            </div>
            <div className="inline-flex items-center gap-3 self-start rounded-2xl border border-gold-400/40 bg-gold-400/10 px-5 py-3 sm:self-auto">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-200">
                Friends Deals
              </span>
              <span className="tabular-nums font-display text-3xl font-extrabold text-gold-400">
                999/-
              </span>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {FRIENDS_DEALS.map((deal, idx) => (
              <motion.article
                key={deal.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-charcoal-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-400/50"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-800">
                  <FoodImage
                    src={deal.image}
                    alt={`${deal.title} platter`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 rounded-lg bg-crimson-600 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                    {deal.dealNumber}
                  </div>
                  {/* Glowing Yellow Price Circle */}
                  <div className="tabular-nums absolute bottom-3 right-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold-400 text-charcoal-950 shadow-[0_0_25px_rgba(250,204,21,0.5)]">
                    <span className="font-display text-xl font-extrabold">{deal.price}/-</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-3xl font-bold text-white">{deal.title}</h3>
                  <p className="mt-1 text-sm text-stone-300">{deal.description}</p>

                  <ul className="mt-4 flex-1 space-y-2 border-t border-white/10 pt-4 text-sm text-stone-200">
                    {deal.items.map((line, i) => (
                      <li key={i} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                        <span className="tabular-nums font-bold text-gold-400">{line.qty}</span>
                        <span>{line.name}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => addDeal(deal, 1)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-gold-400/40 bg-gold-400/10 px-4 py-2.5 text-xs font-bold text-gold-400 transition-colors hover:bg-gold-400 hover:text-charcoal-950 whitespace-nowrap cursor-pointer"
                    >
                      <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Add to Cart</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOrderDealNow(deal)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-crimson-600 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-crimson-500 whitespace-nowrap cursor-pointer"
                    >
                      <Zap className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Order Now</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FAMILY DEALS */}
      <section id="family-deals" className="border-t border-white/10 bg-charcoal-900 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              Feasts For The Whole Table
            </p>
            <h2 className="font-display mt-1 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              FAMILY DEALS
            </h2>
            <p className="mt-2 text-sm text-stone-300 sm:text-base">
              Generous charcoal BBQ packages built for family dinners and celebrations, complete
              with 1L or 1.5L drinks, warm naans, raita, and signature BBQ sauce.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {FAMILY_DEALS.map((deal, idx) => (
              <motion.article
                key={deal.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-charcoal-950 transition-all duration-200 hover:border-gold-400/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-800">
                  <FoodImage
                    src={deal.image}
                    alt={`${deal.title} grand BBQ platter`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/20 to-transparent" />
                  <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-lg bg-crimson-600 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{deal.dealNumber}</span>
                  </div>
                  <div className="tabular-nums absolute bottom-4 right-5 rounded-full bg-crimson-600 px-5 py-2.5 text-white shadow-2xl ring-2 ring-gold-400/70">
                    <span className="font-display text-2xl font-extrabold">
                      {formatCurrency(deal.price)}/-
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                    {deal.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-300">{deal.description}</p>

                  <div className="mt-5 grid flex-1 gap-2 border-t border-white/10 pt-5 sm:grid-cols-2">
                    {deal.items.map((line, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-stone-200">
                        <Check className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                        <span className="tabular-nums font-bold text-gold-400">{line.qty}</span>
                        <span>{line.name}</span>
                      </div>
                    ))}
                  </div>

                  {deal.needsConfirmation && deal.confirmationNote && (
                    <p className="mt-3 text-xs text-amber-300/90">{deal.confirmationNote}</p>
                  )}

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleOrderDealNow(deal)}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-400 to-amber-500 px-5 py-3 text-sm font-bold text-charcoal-950 transition-all hover:brightness-105 whitespace-nowrap cursor-pointer"
                    >
                      <Zap className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Order {deal.title}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => addDeal(deal, 1)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-charcoal-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-gold-400/50 hover:text-gold-400 whitespace-nowrap cursor-pointer"
                    >
                      <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIAL SAVING PACKAGE — SATRANGI PLATTER */}
      <section id="special-package" className="border-t border-white/10 bg-charcoal-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="overflow-hidden rounded-3xl border border-gold-400/30 bg-gradient-to-br from-charcoal-900 via-charcoal-900 to-charcoal-950 shadow-2xl"
          >
            <div className="grid items-stretch lg:grid-cols-12">
              {/* Platter HD Photograph */}
              <div className="relative min-h-[300px] lg:col-span-6">
                <FoodImage
                  src={SATRANGI_PLATTER.image}
                  alt="Satrangi Platter Special Saving Package"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-transparent to-charcoal-950/30 lg:bg-gradient-to-r lg:from-transparent lg:to-charcoal-900/90" />
                <div className="tabular-nums absolute left-6 top-6 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-gold-400 text-center text-charcoal-950 shadow-[0_0_35px_rgba(250,204,21,0.55)]">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Only</span>
                  <span className="font-display text-2xl font-extrabold leading-none">
                    3,999/-
                  </span>
                </div>
              </div>

              {/* Platter Full Contents */}
              <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-crimson-500">
                  {SATRANGI_PLATTER.dealNumber}
                </p>
                <h2 className="font-display mt-1 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  {SATRANGI_PLATTER.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-300 sm:text-base">
                  {SATRANGI_PLATTER.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-2.5 border-y border-white/10 py-5 sm:grid-cols-2">
                  {SATRANGI_PLATTER.items.map((line, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-stone-200">
                      <Check className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                      <span className="tabular-nums font-bold text-gold-400">{line.qty}</span>
                      <span>{line.name}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleOrderDealNow(SATRANGI_PLATTER)}
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-400 to-amber-500 px-6 py-3 text-sm font-bold text-charcoal-950 shadow-lg shadow-gold-500/20 transition-all hover:brightness-105 whitespace-nowrap cursor-pointer"
                  >
                    <Zap className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Order Satrangi Platter — {formatCurrency(SATRANGI_PLATTER.price)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => addDeal(SATRANGI_PLATTER, 1)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-charcoal-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-gold-400/50 hover:text-gold-400 whitespace-nowrap cursor-pointer"
                  >
                    <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};
