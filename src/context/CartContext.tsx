import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { restaurantConfig } from '../config/restaurant';
import type {
  CartItem,
  Deal,
  MenuItem,
  MenuVariant,
  OrderDetails,
  PastOrder,
  SavedCustomerProfile,
} from '../types/menu';

const CART_STORAGE_KEY = 'desi_cravings_cart_v1';
const ORDERS_STORAGE_KEY = 'desi_cravings_recent_orders_v1';
const PROFILE_STORAGE_KEY = 'desi_cravings_customer_profile_v1';

const DEFAULT_PROFILE: SavedCustomerProfile = {
  customerName: '',
  phone: '',
  orderType: 'delivery',
  address: '',
  paymentMethod: 'Cash on Delivery',
};

export type DrawerTab = 'cart' | 'orders';

interface CartContextValue {
  items: CartItem[];
  recentOrders: PastOrder[];
  customerProfile: SavedCustomerProfile;
  isCartOpen: boolean;
  drawerTab: DrawerTab;
  totalItemsCount: number;
  subtotal: number;
  deliveryCharges: number;
  total: number;
  hasUnpricedItems: boolean;
  lastAddedLabel: string | null;
  openCart: () => void;
  openOrders: () => void;
  setDrawerTab: (tab: DrawerTab) => void;
  closeCart: () => void;
  addMenuItem: (item: MenuItem, quantity: number, variant?: MenuVariant) => void;
  addDeal: (deal: Deal, quantity: number) => void;
  updateQuantity: (cartKey: string, nextQuantity: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;
  saveCustomerProfile: (profile: SavedCustomerProfile) => void;
  recordOrder: (
    orderDetails: OrderDetails,
    whatsappMessage: string,
    whatsappUrl: string
  ) => PastOrder;
  reorderPastOrder: (orderId: string) => void;
  deletePastOrder: (orderId: string) => void;
  clearOrderHistory: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    const loaded = loadStorage<CartItem[]>(CART_STORAGE_KEY, []);
    return Array.isArray(loaded) ? loaded : [];
  });

  const [recentOrders, setRecentOrders] = useState<PastOrder[]>(() => {
    const loaded = loadStorage<PastOrder[]>(ORDERS_STORAGE_KEY, []);
    return Array.isArray(loaded) ? loaded : [];
  });

  const [customerProfile, setCustomerProfile] = useState<SavedCustomerProfile>(() => {
    const loaded = loadStorage<Partial<SavedCustomerProfile>>(PROFILE_STORAGE_KEY, {});
    return { ...DEFAULT_PROFILE, ...loaded };
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('cart');
  const [lastAddedLabel, setLastAddedLabel] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [items]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(recentOrders));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentOrders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(customerProfile));
    } catch {
      // Ignore storage quota errors
    }
  }, [customerProfile]);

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

  const saveCustomerProfile = (profile: SavedCustomerProfile) => {
    setCustomerProfile(profile);
  };

  const recordOrder = (
    orderDetails: OrderDetails,
    whatsappMessage: string,
    whatsappUrl: string
  ): PastOrder => {
    const newOrder: PastOrder = {
      id: `DC-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      items: items.map((entry) => ({ ...entry })),
      subtotal: totals.subtotal,
      deliveryCharges: totals.deliveryCharges,
      total: totals.total,
      orderDetails: { ...orderDetails },
      whatsappMessage,
      whatsappUrl,
    };

    setRecentOrders((prev) => [newOrder, ...prev].slice(0, 25));
    setCustomerProfile({
      customerName: orderDetails.customerName.trim(),
      phone: orderDetails.phone.trim(),
      orderType: orderDetails.orderType,
      address: orderDetails.address.trim(),
      paymentMethod: orderDetails.paymentMethod,
    });

    return newOrder;
  };

  const reorderPastOrder = (orderId: string) => {
    const target = recentOrders.find((order) => order.id === orderId);
    if (!target) return;

    setItems((prev) => {
      const next = [...prev];
      for (const pastItem of target.items) {
        const existingIdx = next.findIndex((entry) => entry.cartKey === pastItem.cartKey);
        if (existingIdx >= 0) {
          next[existingIdx] = {
            ...next[existingIdx],
            quantity: next[existingIdx].quantity + pastItem.quantity,
          };
        } else {
          next.push({ ...pastItem });
        }
      }
      return next;
    });

    setDrawerTab('cart');
    setLastAddedLabel(`Reordered ${target.id}`);
  };

  const deletePastOrder = (orderId: string) => {
    setRecentOrders((prev) => prev.filter((order) => order.id !== orderId));
  };

  const clearOrderHistory = () => {
    setRecentOrders([]);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        recentOrders,
        customerProfile,
        isCartOpen,
        drawerTab,
        ...totals,
        lastAddedLabel,
        openCart: () => {
          setDrawerTab('cart');
          setIsCartOpen(true);
        },
        openOrders: () => {
          setDrawerTab('orders');
          setIsCartOpen(true);
        },
        setDrawerTab,
        closeCart: () => setIsCartOpen(false),
        addMenuItem,
        addDeal,
        updateQuantity,
        removeItem,
        clearCart,
        saveCustomerProfile,
        recordOrder,
        reorderPastOrder,
        deletePastOrder,
        clearOrderHistory,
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
