import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, Flame, History, MapPin, PhoneCall, ShoppingBag } from 'lucide-react';
import { restaurantConfig } from '../config/restaurant';
import { useCart } from '../context/CartContext';

interface HeroSectionProps {
  heroImage: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ heroImage }) => {
  const { openCart, openOrders, totalItemsCount, recentOrders } = useCart();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 90]);
  const bgScale = useTransform(scrollY, [0, 700], [1.03, 1.12]);

  const handleOrderNow = () => {
    if (totalItemsCount > 0) {
      openCart();
      return;
    }
    const menuEl = document.getElementById('menu');
    menuEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-charcoal-950"
    >
      {/* Parallax Slow-Zoom Hero Background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={heroImage}
          alt="DESI CRAVINGS signature BBQ feast featuring seekh kababs, malai boti, crispy chicken burger, and paratha roll"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/80 to-charcoal-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/50" />
      </motion.div>

      {/* Subtle Ambient Ember Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-crimson-600/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/4 h-72 w-72 rounded-full bg-gold-500/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 flex flex-wrap items-center gap-3 text-sm font-medium text-gold-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <Flame className="h-4 w-4 text-crimson-500" aria-hidden="true" />
                {restaurantConfig.brandName}
              </span>
              <span className="text-stone-500" aria-hidden="true">
                ·
              </span>
              <span className="text-stone-200">{restaurantConfig.tagline}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display max-w-3xl text-balance text-5xl font-extrabold leading-[0.96] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              CRAVING SOMETHING{' '}
              <span className="bg-gradient-to-r from-gold-400 via-amber-300 to-crimson-500 bg-clip-text text-transparent">
                DELICIOUS?
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg"
            >
              Experience the Real Taste of Desi Food. Freshly grilled charcoal seekh kababs,
              creamy malai boti, loaded paratha rolls, burgers, and sharing platters crafted hot
              to order in Lahore.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={handleOrderNow}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-gold-400 to-amber-500 px-6 py-3.5 text-sm font-bold text-charcoal-950 shadow-xl shadow-gold-500/20 transition-all duration-150 hover:brightness-105 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Order Now</span>
              </button>

              <a
                href="#menu"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/20 bg-charcoal-900/70 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-150 hover:border-gold-400/60 hover:bg-charcoal-800/90 hover:text-gold-400 whitespace-nowrap shrink-0"
              >
                <span>Explore Our Menu</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Quick Verified Branch Details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs font-medium text-stone-300 sm:text-sm"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold-400 shrink-0" aria-hidden="true" />
                <span>{restaurantConfig.locationText}</span>
              </span>
              <span className="inline-flex items-center gap-2 tabular-nums">
                <PhoneCall className="h-4 w-4 text-crimson-500 shrink-0" aria-hidden="true" />
                <span>
                  WhatsApp: {restaurantConfig.primaryPhoneDisplay} ({restaurantConfig.contactPerson})
                </span>
              </span>
              <button
                type="button"
                onClick={openOrders}
                className="inline-flex items-center gap-1.5 text-gold-400 transition-colors hover:text-amber-300 cursor-pointer"
              >
                <History className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Recent Orders ({recentOrders.length})</span>
              </button>
            </motion.div>
          </div>

          {/* Floating Deal Spotlight Card (Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:col-span-4 lg:block"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-2xl border border-white/15 bg-charcoal-900/80 p-5 shadow-2xl backdrop-blur-md"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-400">
                Original Value Combos
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold text-white">
                BBQ Deals Starting at Rs. 499
              </h2>
              <p className="mt-2 text-sm text-stone-300">
                Students Deals at Rs. 499, Friends Deals at Rs. 999, Family Deals from Rs. 1,499,
                and the Satrangi Platter at Rs. 3,999.
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center tabular-nums">
                <a
                  href="#students-deals"
                  className="rounded-lg bg-charcoal-800/80 px-2 py-2 transition-colors hover:bg-crimson-600/20"
                >
                  <span className="block text-[11px] text-stone-400">Students</span>
                  <span className="font-display text-lg font-bold text-gold-400">Rs. 499</span>
                </a>
                <a
                  href="#friends-deals"
                  className="rounded-lg bg-charcoal-800/80 px-2 py-2 transition-colors hover:bg-crimson-600/20"
                >
                  <span className="block text-[11px] text-stone-400">Friends</span>
                  <span className="font-display text-lg font-bold text-gold-400">Rs. 999</span>
                </a>
                <a
                  href="#family-deals"
                  className="rounded-lg bg-charcoal-800/80 px-2 py-2 transition-colors hover:bg-crimson-600/20"
                >
                  <span className="block text-[11px] text-stone-400">Family</span>
                  <span className="font-display text-lg font-bold text-gold-400">Rs. 1,499</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
