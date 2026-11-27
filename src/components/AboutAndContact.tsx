import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Clock,
  ExternalLink,
  FileImage,
  Flame,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';
import { restaurantConfig } from '../config/restaurant';
import { BRAND_IMAGES } from '../data/menuData';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { FoodImage } from './FoodImage';

export const AboutAndContact: React.FC = () => {
  const [flyerOpen, setFlyerOpen] = useState(false);

  const quickWhatsAppUrl = getWhatsAppUrl(
    `Assalam-o-Alaikum ${restaurantConfig.brandName}! I would like to place an order or confirm today's menu.`
  );

  return (
    <>
      {/* ABOUT US SECTION */}
      <section id="about" className="border-t border-white/10 bg-charcoal-900 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-charcoal-950 lg:col-span-6"
            >
              <FoodImage
                src={BRAND_IMAGES.aboutGrill}
                alt="Live charcoal BBQ grill roasting seekh kababs and tikka skewers at DESI CRAVINGS"
                className="h-72 w-full object-cover lg:h-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-950/75 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">
                About Desi Cravings
              </p>
              <h2 className="font-display mt-2 text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                THE REAL TASTE OF DESI CRAVINGS
              </h2>
              <p className="mt-4 text-base leading-relaxed text-stone-300">
                At DESI CRAVINGS, every order starts over glowing live charcoal. From tender
                chicken and beef seekh kababs to creamy malai boti, crispy burgers, freshly
                wrapped shawarmas, and flaky paratha rolls, our kitchen prepares each meal fresh to
                order.
              </p>
              <p className="mt-3 text-base leading-relaxed text-stone-300">
                We focus on quality ingredients, bold authentic BBQ marinades, and generous portions
                made for solo cravings, campus hangouts, and lively family dinners across Lahore.
              </p>

              <div className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div>
                  <Flame className="h-5 w-5 text-crimson-500" aria-hidden="true" />
                  <h3 className="mt-2 text-sm font-bold text-white">Live Charcoal Grill</h3>
                  <p className="mt-1 text-xs text-stone-400">
                    Authentic smoky BBQ sear on every kabab and tikka skewer.
                  </p>
                </div>
                <div>
                  <Utensils className="h-5 w-5 text-gold-400" aria-hidden="true" />
                  <h3 className="mt-2 text-sm font-bold text-white">Freshly Prepared</h3>
                  <p className="mt-1 text-xs text-stone-400">
                    Made to order with crisp salads, warm naan, and house sauces.
                  </p>
                </div>
                <div>
                  <Sparkles className="h-5 w-5 text-gold-400" aria-hidden="true" />
                  <h3 className="mt-2 text-sm font-bold text-white">Built for Sharing</h3>
                  <p className="mt-1 text-xs text-stone-400">
                    Dedicated Students, Friends, and Family combo platters.
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => setFlyerOpen(true)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-charcoal-950 px-4 py-2 text-xs font-semibold text-stone-200 transition-colors hover:border-gold-400/50 hover:text-gold-400 cursor-pointer"
                >
                  <FileImage className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span>View Original Menu Flyer</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LOCATION & CONTACT SECTION */}
      <section id="contact" className="border-t border-white/10 bg-charcoal-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-crimson-500">
              Visit Or Order Direct
            </p>
            <h2 className="font-display mt-1 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              LOCATION &amp; CONTACT
            </h2>
            <p className="mt-2 text-sm text-stone-300 sm:text-base">
              Order straight from our menu cart or reach us directly on WhatsApp and phone for fast
              delivery or pickup.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {/* Address Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-charcoal-900 p-6">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-400/10 text-gold-400">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-4 text-2xl font-bold text-white">Our Location</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                  {restaurantConfig.locationText}
                </p>
              </div>
              <a
                href={restaurantConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-gold-400 transition-colors hover:text-amber-300"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Contact & WhatsApp Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-charcoal-900 p-6">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-crimson-600/15 text-crimson-500">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-4 text-2xl font-bold text-white">
                  Phone &amp; WhatsApp
                </h3>
                <div className="mt-3 space-y-2 text-sm text-stone-300 tabular-nums">
                  <p>
                    <span className="text-stone-400">WhatsApp / {restaurantConfig.contactPerson}: </span>
                    <a
                      href={`tel:${restaurantConfig.primaryPhoneDisplay.replace(/-/g, '')}`}
                      className="font-semibold text-white hover:text-gold-400"
                    >
                      {restaurantConfig.primaryPhoneDisplay}
                    </a>
                  </p>
                  <p>
                    <span className="text-stone-400">Delivery Line: </span>
                    <a
                      href={`tel:${restaurantConfig.secondaryPhoneRaw}`}
                      className="font-semibold text-white hover:text-gold-400"
                    >
                      {restaurantConfig.secondaryPhoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Opening Hours Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-charcoal-900 p-6">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-400/10 text-gold-400">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-4 text-2xl font-bold text-white">Opening Hours</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                  {restaurantConfig.openingHours}
                </p>
              </div>
              <p className="mt-6 text-xs text-stone-400">
                Delivery &amp; self-pickup available. Call ahead for large Satrangi Platter or
                party orders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Original Menu Flyer Lightbox */}
      <AnimatePresence>
        {flyerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFlyerOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Original DESI CRAVINGS printed menu"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-2xl space-y-3 overflow-auto rounded-2xl border border-white/15 bg-charcoal-900 p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setFlyerOpen(false)}
                aria-label="Close original menu preview"
                className="sticky float-right right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-charcoal-950/90 text-white hover:text-gold-400 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={BRAND_IMAGES.originalMenuFront}
                alt="DESI CRAVINGS Rate List and Per-Kg Menu"
                className="w-full rounded-xl"
              />
              <img
                src={BRAND_IMAGES.originalMenuDeals}
                alt="DESI CRAVINGS Students, Friends, Family Deals and Satrangi Platter"
                className="w-full rounded-xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
