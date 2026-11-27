import React from 'react';
import { Facebook, History, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { restaurantConfig } from '../config/restaurant';
import { useCart } from '../context/CartContext';
import { getWhatsAppUrl } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const { openOrders, recentOrders } = useCart();
  const quickWhatsAppUrl = getWhatsAppUrl(
    `Assalam-o-Alaikum ${restaurantConfig.brandName}! I would like to place an order.`
  );

  return (
    <footer className="border-t border-white/10 bg-charcoal-950 py-14 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" className="font-display text-3xl font-extrabold tracking-tight text-gold-400">
              {restaurantConfig.brandName}
            </a>
            <p className="mt-2 text-sm font-medium text-stone-200">{restaurantConfig.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-400">
              Charcoal-grilled BBQ, seekh kababs, malai boti, burgers, shawarma, and loaded paratha
              rolls prepared fresh to order.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={restaurantConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-charcoal-900 text-stone-300 transition-colors hover:border-gold-400/50 hover:text-gold-400"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={restaurantConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-charcoal-900 text-stone-300 transition-colors hover:border-gold-400/50 hover:text-gold-400"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-charcoal-900 text-stone-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-bold text-white">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#home" className="text-stone-400 transition-colors hover:text-gold-400">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="text-stone-400 transition-colors hover:text-gold-400">
                  Our Menu
                </a>
              </li>
              <li>
                <a href="#students-deals" className="text-stone-400 transition-colors hover:text-gold-400">
                  Students Deals
                </a>
              </li>
              <li>
                <a href="#friends-deals" className="text-stone-400 transition-colors hover:text-gold-400">
                  Friends Deals
                </a>
              </li>
              <li>
                <a href="#family-deals" className="text-stone-400 transition-colors hover:text-gold-400">
                  Family Deals
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-stone-400 transition-colors hover:text-gold-400">
                  Customer Reviews
                </a>
              </li>
              <li>
                <a href="#special-package" className="text-stone-400 transition-colors hover:text-gold-400">
                  Satrangi Platter
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openOrders}
                  className="inline-flex items-center gap-1.5 text-gold-400 transition-colors hover:text-amber-300 cursor-pointer"
                >
                  <History className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="tabular-nums">Recent Orders ({recentOrders.length})</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-bold text-white">Order &amp; Location</h3>
            <ul className="mt-3 space-y-3 text-sm text-stone-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span>{restaurantConfig.locationText}</span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-crimson-500" aria-hidden="true" />
                <span>
                  {restaurantConfig.primaryPhoneDisplay} ({restaurantConfig.contactPerson}) /{' '}
                  {restaurantConfig.secondaryPhoneDisplay}
                </span>
              </li>
            </ul>
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {restaurantConfig.brandName}. All rights reserved.
          </p>
          <p>{restaurantConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
