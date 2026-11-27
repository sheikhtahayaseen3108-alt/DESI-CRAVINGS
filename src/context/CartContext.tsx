import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { restaurantConfig } from '../config/restaurant';
import type { CartItem, Deal, MenuItem, MenuVariant } from '../types/menu';

const CART_STORAGE_KEY = 'desi_cravings_cart_v1';

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  totalItemsCount: number;
  subtotal: number;
  deliveryCharges: number;
  total: number;
  hasUnpricedItems: boolean;
  lastAddedLabel: string | null;
  openCart: () => void;
  closeCart: () => void;
  addMenuItem: (item: MenuItem, quantity: number, variant?: MenuVariant) => void;
  addDeal: (deal: Deal, quantity: number) => void;
  updateQuantity: (cartKey: string, nextQuantity: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastAddedLabel, setLastAddedLabel] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [items]);

  useEffect(() => {
    if (!lastAddedLabel) return;
    const timer = window.setTimeout(() => setLastAddedLabel(null), 2400);
    return () => window.clearTimeout(timer);
  }, [lastAddedLabel]);

  const addMenuItem = (item: MenuItem, quantity: number, variant?: MenuVariant) => {
    const safeQty = Math.max(1, quantity);
    const variantLabel = variant?.label;
    const unitPrice = variant ? variant.price : item.price;
    const cartKey = variantLabel ? `item:${item.id}:${variantLabel}` : `item:${item.id}`;

    setItems((prev) => {
      const existing = prev.find((entry) => entry.cartKey === cartKey);
      if (existing) {
        return prev.map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + safeQty }
            : entry
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: item.id,
          type: 'item',
          name: item.name,
          variantLabel,
          unitPrice,
          unitLabel: item.unit,
          quantity: safeQty,
          image: item.image,
          needsConfirmation: item.needsConfirmation,
        },
      ];
    });

    setLastAddedLabel(
      variantLabel ? `${safeQty}x ${item.name} (${variantLabel})` : `${safeQty}x ${item.name}`
    );
  };

  const addDeal = (deal: Deal, quantity: number) => {
    const safeQty = Math.max(1, quantity);
    const cartKey = `deal:${deal.id}`;
    const summary = deal.items.map((line) => `${line.qty} ${line.name}`).join(', ');

    setItems((prev) => {
      const existing = prev.find((entry) => entry.cartKey === cartKey);
      if (existing) {
        return prev.map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + safeQty }
            : entry
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: deal.id,
          type: 'deal',
          name: deal.title,
          unitPrice: deal.price,
          unitLabel: deal.serves ? `${deal.serves}` : 'Deal Package',
          quantity: safeQty,
          image: deal.image,
          summary,
          needsConfirmation: deal.needsConfirmation,
        },
      ];
    });

    setLastAddedLabel(`${safeQty}x ${deal.title}`);
  };

  const updateQuantity = (cartKey: string, nextQuantity: number) => {
    if (nextQuantity <= 0) {
      setItems((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.cartKey === cartKey ? { ...entry, quantity: nextQuantity } : entry
      )
    );
  };

  const removeItem = (cartKey: string) => {
    setItems((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  };

  const clearCart = () => {
    setItems([]);
  };

  const totals = useMemo(() => {
    const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + (item.unitPrice ?? 0) * item.quantity,
      0
    );
    const hasUnpricedItems = items.some((item) => item.unitPrice === null);
    const deliveryCharges = items.length > 0 ? restaurantConfig.deliveryCharges : 0;
    const total = subtotal + deliveryCharges;
    return { totalItemsCount, subtotal, deliveryCharges, total, hasUnpricedItems };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        ...totals,
        lastAddedLabel,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        addMenuItem,
        addDeal,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
