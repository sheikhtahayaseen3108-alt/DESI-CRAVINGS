import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  History,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Settings,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { restaurantConfig } from '../config/restaurant';
import type { OrderDetails, OrderType, PaymentMethod } from '../types/menu';
import { buildWhatsAppOrderMessage, formatCurrency, getWhatsAppUrl } from '../utils/whatsapp';
import { FoodImage } from './FoodImage';

function formatOrderTimestamp(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat('en-PK', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export const CartDrawer: React.FC = () => {
  const {
    items,
    recentOrders,
    customerProfile,
    isCartOpen,
    drawerTab,
    totalItemsCount,
    subtotal,
    deliveryCharges,
    total,
    hasUnpricedItems,
    setDrawerTab,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    saveCustomerProfile,
    recordOrder,
    reorderPastOrder,
    deletePastOrder,
    clearOrderHistory,
  } = useCart();

  // Checkout Form State (hydrated from saved profile)
  const [customerName, setCustomerName] = useState(customerProfile.customerName);
  const [phone, setPhone] = useState(customerProfile.phone);
  const [orderType, setOrderType] = useState<OrderType>(customerProfile.orderType);
  const [address, setAddress] = useState(customerProfile.address);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(customerProfile.paymentMethod);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [preparedOrder, setPreparedOrder] = useState<{
    orderId: string;
    message: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  // User Settings Form State inside Recent Orders & Settings Mini-Dashboard
  const [settingsName, setSettingsName] = useState(customerProfile.customerName);
  const [settingsPhone, setSettingsPhone] = useState(customerProfile.phone);
  const [settingsOrderType, setSettingsOrderType] = useState<OrderType>(customerProfile.orderType);
  const [settingsAddress, setSettingsAddress] = useState(customerProfile.address);
  const [settingsPayment, setSettingsPayment] = useState<PaymentMethod>(
    customerProfile.paymentMethod
  );
  const [settingsSavedMsg, setSettingsSavedMsg] = useState(false);

  // Sync checkout fields when saved profile updates
  useEffect(() => {
    setCustomerName((prev) => prev || customerProfile.customerName);
    setPhone((prev) => prev || customerProfile.phone);
    setAddress((prev) => prev || customerProfile.address);
    setSettingsName(customerProfile.customerName);
    setSettingsPhone(customerProfile.phone);
    setSettingsOrderType(customerProfile.orderType);
    setSettingsAddress(customerProfile.address);
    setSettingsPayment(customerProfile.paymentMethod);
  }, [customerProfile]);

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (items.length === 0) {
      setValidationError('Your cart is empty. Please add food items or deals first.');
      return;
    }

    if (customerName.trim().length < 2) {
      setValidationError('Please enter your full name.');
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setValidationError('Please enter a valid mobile number (at least 10 digits).');
      return;
    }

    if (orderType === 'delivery' && address.trim().length < 5) {
      setValidationError('Please enter your complete delivery address.');
      return;
    }

    const order: OrderDetails = {
      customerName,
      phone,
      orderType,
      address,
      paymentMethod,
      specialInstructions,
    };

    const message = buildWhatsAppOrderMessage(
      items,
      order,
      subtotal,
      deliveryCharges,
      total
    );
    const url = getWhatsAppUrl(message);

    const saved = recordOrder(order, message, url);
    setPreparedOrder({ orderId: saved.id, message, url });

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!preparedOrder) return;
    try {
      await navigator.clipboard.writeText(preparedOrder.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleOrderTypeChange = (nextType: OrderType) => {
    setOrderType(nextType);
    if (nextType === 'pickup' && paymentMethod === 'Cash on Delivery') {
      setPaymentMethod('Cash on Pickup');
    } else if (nextType === 'delivery' && paymentMethod === 'Cash on Pickup') {
      setPaymentMethod('Cash on Delivery');
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveCustomerProfile({
      customerName: settingsName.trim(),
      phone: settingsPhone.trim(),
      orderType: settingsOrderType,
      address: settingsAddress.trim(),
      paymentMethod: settingsPayment,
    });
    setCustomerName(settingsName.trim());
    setPhone(settingsPhone.trim());
    setOrderType(settingsOrderType);
    setAddress(settingsAddress.trim());
    setPaymentMethod(settingsPayment);
    setSettingsSavedMsg(true);
    window.setTimeout(() => setSettingsSavedMsg(false), 2200);
  };

  const lifetimeSpent = recentOrders.reduce((sum, ord) => sum + ord.total, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart and Recent Orders"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-charcoal-950 text-stone-100 shadow-2xl"
          >
            {/* Header + Segmented View Switcher */}
            <div className="border-b border-white/10 px-5 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  {drawerTab === 'cart' ? (
                    <ShoppingBag className="h-5 w-5 text-gold-400" aria-hidden="true" />
                  ) : (
                    <History className="h-5 w-5 text-gold-400" aria-hidden="true" />
                  )}
                  <h2 className="font-display text-2xl font-bold text-white">
                    {drawerTab === 'cart' ? 'Your Order Cart' : 'Recent Orders & Settings'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeCart}
                  aria-label="Close drawer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-stone-300 transition-colors hover:border-gold-400/50 hover:text-gold-400 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Drawer Mode Tabs */}
              <div
                className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl bg-charcoal-900 p-1"
                role="tablist"
                aria-label="Cart and Recent Orders switcher"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={drawerTab === 'cart'}
                  onClick={() => setDrawerTab('cart')}
                  className={`min-h-[38px] rounded-lg px-3 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    drawerTab === 'cart'
                      ? 'bg-gold-400 text-charcoal-950'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  Active Cart ({totalItemsCount})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={drawerTab === 'orders'}
                  onClick={() => setDrawerTab('orders')}
                  className={`min-h-[38px] rounded-lg px-3 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    drawerTab === 'orders'
                      ? 'bg-gold-400 text-charcoal-950'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  Recent Orders ({recentOrders.length})
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {drawerTab === 'cart' ? (
                items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center py-14 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-charcoal-900 text-gold-400/70">
                      <ShoppingBag className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <h3 className="font-display mt-4 text-2xl font-bold text-white">
                      Your cart is empty
                    </h3>
                    <p className="mt-2 max-w-xs text-sm text-stone-400">
                      Add charcoal kababs, shawarmas, burgers, paratha rolls, or value deals from
                      the menu to begin your WhatsApp order.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          closeCart();
                          document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex min-h-[44px] items-center rounded-xl bg-gold-400 px-5 py-2.5 text-sm font-bold text-charcoal-950 cursor-pointer"
                      >
                        Browse Menu
                      </button>
                      {recentOrders.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setDrawerTab('orders')}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-charcoal-900 px-4 py-2.5 text-sm font-semibold text-stone-200 hover:text-gold-400 cursor-pointer"
                        >
                          <History className="h-4 w-4" aria-hidden="true" />
                          <span>View Past Orders</span>
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Cart Line Items */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                          Selected Items ({totalItemsCount})
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            clearCart();
                            setPreparedOrder(null);
                          }}
                          className="text-xs font-medium text-crimson-500 hover:underline cursor-pointer"
                        >
                          Clear Cart
                        </button>
                      </div>

                      {items.map((item) => (
                        <div
                          key={item.cartKey}
                          className="flex gap-3.5 rounded-xl border border-white/10 bg-charcoal-900 p-3"
                        >
                          <FoodImage
                            src={item.image}
                            alt={item.name}
                            className="h-20 w-20 shrink-0 rounded-lg object-cover"
                          />
                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h3 className="truncate text-sm font-bold text-white">
                                  {item.name}
                                </h3>
                                <p className="text-xs text-stone-400">
                                  {item.variantLabel ?? item.unitLabel}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  removeItem(item.cartKey);
                                  setPreparedOrder(null);
                                }}
                                aria-label={`Remove ${item.name} from cart`}
                                className="p-1 text-stone-400 transition-colors hover:text-crimson-500 cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-2 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center rounded-lg border border-white/15 bg-charcoal-950">
                                <button
                                  type="button"
                                  onClick={() => {
                                    updateQuantity(item.cartKey, item.quantity - 1);
                                    setPreparedOrder(null);
                                  }}
                                  aria-label={`Decrease ${item.name} quantity`}
                                  className="flex h-8 w-8 items-center justify-center text-stone-300 hover:text-gold-400 cursor-pointer"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="tabular-nums min-w-[1.75rem] text-center text-xs font-bold text-white">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    updateQuantity(item.cartKey, item.quantity + 1);
                                    setPreparedOrder(null);
                                  }}
                                  aria-label={`Increase ${item.name} quantity`}
                                  className="flex h-8 w-8 items-center justify-center text-stone-300 hover:text-gold-400 cursor-pointer"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              <span className="tabular-nums text-sm font-bold text-gold-400">
                                {item.unitPrice !== null
                                  ? formatCurrency(item.unitPrice * item.quantity)
                                  : 'Confirm Rate'}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bill Summary */}
                    <div className="space-y-2 rounded-xl border border-white/10 bg-charcoal-900 p-4 text-sm tabular-nums">
                      <div className="flex justify-between text-stone-300">
                        <span>Subtotal</span>
                        <span>{formatCurrency(subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-stone-300">
                        <span>Delivery Charges</span>
                        <span>
                          {deliveryCharges > 0
                            ? formatCurrency(deliveryCharges)
                            : restaurantConfig.deliveryNote}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-white/10 pt-2.5 text-base font-extrabold text-white">
                        <span>{hasUnpricedItems ? 'Estimated Total' : 'Grand Total'}</span>
                        <span className="text-gold-400">{formatCurrency(total)}</span>
                      </div>
                    </div>

                    {/* Customer Checkout Form */}
                    <form
                      id="whatsapp-checkout-form"
                      onSubmit={handleConfirmOrder}
                      className="space-y-4"
                    >
                      <h3 className="font-display text-xl font-bold text-white">
                        Delivery &amp; Customer Information
                      </h3>

                      {/* Order Type Toggle */}
                      <div className="grid grid-cols-2 gap-2 rounded-xl bg-charcoal-900 p-1">
                        <button
                          type="button"
                          onClick={() => handleOrderTypeChange('delivery')}
                          className={`min-h-[40px] rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                            orderType === 'delivery'
                              ? 'bg-gold-400 text-charcoal-950'
                              : 'text-stone-300 hover:text-white'
                          }`}
                        >
                          Home Delivery
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOrderTypeChange('pickup')}
                          className={`min-h-[40px] rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                            orderType === 'pickup'
                              ? 'bg-gold-400 text-charcoal-950'
                              : 'text-stone-300 hover:text-white'
                          }`}
                        >
                          Self Pickup
                        </button>
                      </div>

                      <div>
                        <label
                          htmlFor="customer-name"
                          className="mb-1 block text-xs font-medium text-stone-300"
                        >
                          Full Name <span className="text-crimson-500">*</span>
                        </label>
                        <input
                          id="customer-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Ali Raza"
                          className="h-11 w-full rounded-xl border border-white/15 bg-charcoal-900 px-3.5 text-sm text-white placeholder:text-stone-500 focus:border-gold-400 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="customer-phone"
                          className="mb-1 block text-xs font-medium text-stone-300"
                        >
                          Mobile Number <span className="text-crimson-500">*</span>
                        </label>
                        <input
                          id="customer-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. 0300-1234567"
                          className="h-11 w-full rounded-xl border border-white/15 bg-charcoal-900 px-3.5 text-sm text-white placeholder:text-stone-500 focus:border-gold-400 focus:outline-none"
                        />
                      </div>

                      {orderType === 'delivery' ? (
                        <div>
                          <label
                            htmlFor="delivery-address"
                            className="mb-1 block text-xs font-medium text-stone-300"
                          >
                            Complete Delivery Address <span className="text-crimson-500">*</span>
                          </label>
                          <textarea
                            id="delivery-address"
                            rows={2}
                            required
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="House #, Street, Area / Block, Landmark in Lahore"
                            className="w-full rounded-xl border border-white/15 bg-charcoal-900 px-3.5 py-2.5 text-sm text-white placeholder:text-stone-500 focus:border-gold-400 focus:outline-none"
                          />
                        </div>
                      ) : (
                        <div className="rounded-xl border border-white/10 bg-charcoal-900 p-3 text-xs text-stone-300">
                          Pickup Location:{' '}
                          <span className="font-semibold text-gold-400">
                            {restaurantConfig.locationText}
                          </span>
                        </div>
                      )}

                      <div>
                        <label
                          htmlFor="payment-method"
                          className="mb-1 block text-xs font-medium text-stone-300"
                        >
                          Payment Preference
                        </label>
                        <select
                          id="payment-method"
                          value={paymentMethod}
                          onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                          className="h-11 w-full rounded-xl border border-white/15 bg-charcoal-900 px-3.5 text-sm text-white focus:border-gold-400 focus:outline-none"
                        >
                          <option value="Cash on Delivery">Cash on Delivery</option>
                          <option value="JazzCash / EasyPaisa">JazzCash / EasyPaisa</option>
                          <option value="Cash on Pickup">Cash on Pickup</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="special-instructions"
                          className="mb-1 block text-xs font-medium text-stone-300"
                        >
                          Special Instructions (Optional)
                        </label>
                        <textarea
                          id="special-instructions"
                          rows={2}
                          value={specialInstructions}
                          onChange={(e) => setSpecialInstructions(e.target.value)}
                          placeholder="Spice level, extra raita/sauce, gate bell note..."
                          className="w-full rounded-xl border border-white/15 bg-charcoal-900 px-3.5 py-2.5 text-sm text-white placeholder:text-stone-500 focus:border-gold-400 focus:outline-none"
                        />
                      </div>

                      {validationError && (
                        <div
                          role="alert"
                          className="flex items-start gap-2 rounded-xl border border-crimson-500/50 bg-crimson-600/15 p-3 text-xs text-red-200"
                        >
                          <AlertCircle
                            className="mt-0.5 h-4 w-4 shrink-0 text-crimson-500"
                            aria-hidden="true"
                          />
                          <span>{validationError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-500 active:scale-[0.99] cursor-pointer"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          Confirm Order via WhatsApp ({restaurantConfig.primaryPhoneDisplay})
                        </span>
                      </button>
                    </form>

                    {/* Pre-filled WhatsApp Order Preview after Confirm */}
                    {preparedOrder && (
                      <div className="space-y-3 rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-4">
                        <div className="flex items-center justify-between gap-2 text-sm font-bold text-emerald-400">
                          <span className="inline-flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Order {preparedOrder.orderId} Saved &amp; Ready</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => setDrawerTab('orders')}
                            className="text-xs font-semibold text-gold-400 hover:underline cursor-pointer"
                          >
                            View in Recent Orders
                          </button>
                        </div>
                        <pre className="max-h-44 overflow-y-auto whitespace-pre-wrap rounded-lg bg-charcoal-950 p-3 font-sans text-xs text-stone-200">
                          {preparedOrder.message}
                        </pre>
                        <div className="flex flex-wrap gap-2">
                          <a
                            href={preparedOrder.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                          >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Open WhatsApp</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyMessage}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-charcoal-900 px-3 py-2 text-xs font-semibold text-stone-200 hover:text-gold-400 cursor-pointer"
                          >
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{copied ? 'Copied' : 'Copy Text'}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )
              ) : (
                /* RECENT ORDERS & CUSTOMER SETTINGS MINI-DASHBOARD */
                <div className="space-y-6">
                  {/* Mini-Dashboard Stats */}
                  <div className="grid grid-cols-2 gap-3 tabular-nums">
                    <div className="rounded-xl border border-white/10 bg-charcoal-900 p-3.5">
                      <span className="text-xs text-stone-400">Past Orders</span>
                      <p className="font-display mt-0.5 text-3xl font-extrabold text-white">
                        {recentOrders.length}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-charcoal-900 p-3.5">
                      <span className="text-xs text-stone-400">Total Ordered</span>
                      <p className="font-display mt-0.5 text-3xl font-extrabold text-gold-400">
                        {formatCurrency(lifetimeSpent)}
                      </p>
                    </div>
                  </div>

                  {/* Past Orders List */}
                  <section aria-label="Past Orders History" className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-bold text-white">Recent Orders</h3>
                      {recentOrders.length > 0 && (
                        <button
                          type="button"
                          onClick={clearOrderHistory}
                          className="text-xs font-medium text-crimson-500 hover:underline cursor-pointer"
                        >
                          Clear History
                        </button>
                      )}
                    </div>

                    {recentOrders.length === 0 ? (
                      <div className="rounded-xl border border-white/10 bg-charcoal-900 p-6 text-center">
                        <Clock className="mx-auto h-7 w-7 text-stone-500" aria-hidden="true" />
                        <p className="mt-2 text-sm font-semibold text-white">No past orders yet</p>
                        <p className="mt-1 text-xs text-stone-400">
                          Orders confirmed via WhatsApp are saved automatically in your browser so
                          you can inspect receipts or reorder in one click.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {recentOrders.map((past) => (
                          <article
                            key={past.id}
                            className="rounded-xl border border-white/10 bg-charcoal-900 p-4"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <div className="flex items-center gap-2 text-xs text-stone-400">
                                  <span className="font-bold text-gold-400">{past.id}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{formatOrderTimestamp(past.createdAt)}</span>
                                </div>
                                <p className="mt-1 text-xs text-stone-300">
                                  {past.orderDetails.orderType === 'delivery'
                                    ? `Delivery to ${past.orderDetails.address}`
                                    : 'Self Pickup'}
                                </p>
                              </div>
                              <span className="tabular-nums shrink-0 font-display text-xl font-extrabold text-gold-400">
                                {formatCurrency(past.total)}
                              </span>
                            </div>

                            <ul className="mt-3 space-y-1 border-t border-white/10 pt-2.5 text-xs text-stone-300">
                              {past.items.map((line) => (
                                <li
                                  key={line.cartKey}
                                  className="flex items-center justify-between gap-2 tabular-nums"
                                >
                                  <span className="truncate">
                                    {line.quantity}x {line.name}
                                    {line.variantLabel ? ` (${line.variantLabel})` : ''}
                                  </span>
                                  <span className="shrink-0 text-stone-400">
                                    {line.unitPrice !== null
                                      ? formatCurrency(line.unitPrice * line.quantity)
                                      : 'Confirm Rate'}
                                  </span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                              <button
                                type="button"
                                onClick={() => reorderPastOrder(past.id)}
                                className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-gold-400 px-3 py-1.5 text-xs font-bold text-charcoal-950 transition-colors hover:bg-gold-500 cursor-pointer"
                              >
                                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Reorder</span>
                              </button>
                              <a
                                href={past.whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-600/15 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-600 hover:text-white"
                              >
                                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>WhatsApp</span>
                              </a>
                              <button
                                type="button"
                                onClick={() => deletePastOrder(past.id)}
                                aria-label={`Delete order ${past.id}`}
                                className="inline-flex min-h-[36px] items-center justify-center rounded-lg border border-white/10 px-2.5 text-stone-400 transition-colors hover:border-crimson-500/40 hover:text-crimson-500 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </section>

                  {/* User Settings / Default Checkout Preferences */}
                  <section
                    aria-label="Saved Customer Settings"
                    className="rounded-xl border border-white/10 bg-charcoal-900 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <Settings className="h-4 w-4 text-gold-400" aria-hidden="true" />
                      <h3 className="font-display text-xl font-bold text-white">
                        Saved Customer Settings
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-stone-400">
                      Save your default contact and delivery details locally for faster checkout.
                    </p>

                    <form onSubmit={handleSaveSettings} className="mt-4 space-y-3">
                      <div>
                        <label
                          htmlFor="settings-name"
                          className="mb-1 block text-xs font-medium text-stone-300"
                        >
                          Default Name
                        </label>
                        <input
                          id="settings-name"
                          type="text"
                          value={settingsName}
                          onChange={(e) => setSettingsName(e.target.value)}
                          placeholder="Your full name"
                          className="h-10 w-full rounded-lg border border-white/15 bg-charcoal-950 px-3 text-sm text-white placeholder:text-stone-500 focus:border-gold-400 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="settings-phone"
                          className="mb-1 block text-xs font-medium text-stone-300"
                        >
                          Default Mobile Number
                        </label>
                        <input
                          id="settings-phone"
                          type="tel"
                          value={settingsPhone}
                          onChange={(e) => setSettingsPhone(e.target.value)}
                          placeholder="03XX-XXXXXXX"
                          className="h-10 w-full rounded-lg border border-white/15 bg-charcoal-950 px-3 text-sm text-white placeholder:text-stone-500 focus:border-gold-400 focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label
                            htmlFor="settings-type"
                            className="mb-1 block text-xs font-medium text-stone-300"
                          >
                            Default Order Type
                          </label>
                          <select
                            id="settings-type"
                            value={settingsOrderType}
                            onChange={(e) => setSettingsOrderType(e.target.value as OrderType)}
                            className="h-10 w-full rounded-lg border border-white/15 bg-charcoal-950 px-3 text-xs text-white focus:border-gold-400 focus:outline-none"
                          >
                            <option value="delivery">Home Delivery</option>
                            <option value="pickup">Self Pickup</option>
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="settings-payment"
                            className="mb-1 block text-xs font-medium text-stone-300"
                          >
                            Payment Preference
                          </label>
                          <select
                            id="settings-payment"
                            value={settingsPayment}
                            onChange={(e) => setSettingsPayment(e.target.value as PaymentMethod)}
                            className="h-10 w-full rounded-lg border border-white/15 bg-charcoal-950 px-3 text-xs text-white focus:border-gold-400 focus:outline-none"
                          >
                            <option value="Cash on Delivery">Cash on Delivery</option>
                            <option value="JazzCash / EasyPaisa">JazzCash / EasyPaisa</option>
                            <option value="Cash on Pickup">Cash on Pickup</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="settings-address"
                          className="mb-1 block text-xs font-medium text-stone-300"
                        >
                          Default Delivery Address
                        </label>
                        <textarea
                          id="settings-address"
                          rows={2}
                          value={settingsAddress}
                          onChange={(e) => setSettingsAddress(e.target.value)}
                          placeholder="Street, block, area in Lahore"
                          className="w-full rounded-lg border border-white/15 bg-charcoal-950 px-3 py-2 text-sm text-white placeholder:text-stone-500 focus:border-gold-400 focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-gold-400/40 bg-gold-400/15 px-4 py-2 text-xs font-bold text-gold-400 transition-colors hover:bg-gold-400 hover:text-charcoal-950 cursor-pointer"
                      >
                        {settingsSavedMsg ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>Settings Saved</span>
                          </>
                        ) : (
                          <span>Save Customer Settings</span>
                        )}
                      </button>
                    </form>
                  </section>
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
