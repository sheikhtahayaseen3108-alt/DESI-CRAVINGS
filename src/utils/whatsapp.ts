import { restaurantConfig } from '../config/restaurant';
import type { CartItem, OrderDetails } from '../types/menu';

export function formatCurrency(amount: number): string {
  return `${restaurantConfig.currency} ${amount.toLocaleString('en-PK')}`;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  order: OrderDetails,
  subtotal: number,
  deliveryCharges: number,
  total: number
): string {
  const foodItems = items.filter((item) => item.type === 'item');
  const dealItems = items.filter((item) => item.type === 'deal');
  const hasUnpricedItems = items.some((item) => item.unitPrice === null);

  const lines: string[] = [
    `*${restaurantConfig.brandName} — NEW ORDER*`,
    `_${restaurantConfig.tagline}_`,
    '',
    '*Customer Details*',
    `Name: ${order.customerName.trim()}`,
    `Mobile: ${order.phone.trim()}`,
    `Order Type: ${order.orderType === 'delivery' ? 'Home Delivery' : 'Self Pickup'}`,
    order.orderType === 'delivery'
      ? `Delivery Address: ${order.address.trim()}`
      : `Pickup Branch: ${restaurantConfig.locationText}`,
    `Payment Preference: ${order.paymentMethod}`,
    '',
  ];

  if (foodItems.length > 0) {
    lines.push('*Ordered Food Items*');
    foodItems.forEach((item, index) => {
      const label = item.variantLabel
        ? `${item.name} (${item.variantLabel})`
        : item.name;
      const pricePart =
        item.unitPrice !== null
          ? `${formatCurrency(item.unitPrice)} x ${item.quantity} = ${formatCurrency(
              item.unitPrice * item.quantity
            )}`
          : `Rate to confirm (${item.unitLabel}) x ${item.quantity}`;
      lines.push(`${index + 1}. ${label} — ${pricePart}`);
    });
    lines.push('');
  }

  if (dealItems.length > 0) {
    lines.push('*Selected Deals*');
    dealItems.forEach((deal, index) => {
      const pricePart =
        deal.unitPrice !== null
          ? `${formatCurrency(deal.unitPrice)} x ${deal.quantity} = ${formatCurrency(
              deal.unitPrice * deal.quantity
            )}`
          : `Rate to confirm x ${deal.quantity}`;
      lines.push(`${index + 1}. ${deal.name} — ${pricePart}`);
      if (deal.summary) {
        lines.push(`   Includes: ${deal.summary}`);
      }
    });
    lines.push('');
  }

  lines.push('*Bill Summary*');
  lines.push(`Subtotal: ${formatCurrency(subtotal)}`);
  lines.push(
    deliveryCharges > 0
      ? `Delivery Charges: ${formatCurrency(deliveryCharges)}`
      : `Delivery Charges: ${restaurantConfig.deliveryNote}`
  );
  lines.push(
    hasUnpricedItems
      ? `Estimated Total: ${formatCurrency(total)} (+ By-Kg items to confirm)`
      : `*Final Total: ${formatCurrency(total)}*`
  );

  if (order.specialInstructions.trim()) {
    lines.push('');
    lines.push('*Special Instructions*');
    lines.push(order.specialInstructions.trim());
  }

  return lines.join('\n');
}

export function getWhatsAppUrl(
  message: string,
  whatsappNumber = restaurantConfig.whatsappNumber
): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
