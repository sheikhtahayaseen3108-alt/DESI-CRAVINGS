export type MenuCategory =
  | 'BBQ & Kababs'
  | 'Shawarma'
  | 'Burgers'
  | 'Rolls & Paratha'
  | 'By The Kg';

export interface MenuVariant {
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  /** Exact category label matching original menu grouping */
  menuCategory: string;
  category: MenuCategory;
  /** Price in PKR; null when the uploaded flyer rate requires confirmation */
  price: number | null;
  unit: string;
  variants?: MenuVariant[];
  description: string;
  image: string;
  spiceLevel?: 'Mild' | 'Medium' | 'Spicy';
  needsConfirmation?: boolean;
  confirmationNote?: string;
}

export interface DealItemLine {
  qty: string;
  name: string;
  needsConfirmation?: boolean;
}

export type DealGroup = 'students' | 'friends' | 'family' | 'satrangi';

export interface Deal {
  id: string;
  group: DealGroup;
  dealNumber: string;
  title: string;
  subtitle?: string;
  price: number;
  serves?: string;
  items: DealItemLine[];
  image: string;
  description: string;
  needsConfirmation?: boolean;
  confirmationNote?: string;
}

export interface CartItem {
  cartKey: string;
  id: string;
  type: 'item' | 'deal';
  name: string;
  variantLabel?: string;
  unitPrice: number | null;
  unitLabel: string;
  quantity: number;
  image: string;
  summary?: string;
  needsConfirmation?: boolean;
}

export type OrderType = 'delivery' | 'pickup';
export type PaymentMethod =
  | 'Cash on Delivery'
  | 'JazzCash / EasyPaisa'
  | 'Cash on Pickup';

export interface OrderDetails {
  customerName: string;
  phone: string;
  orderType: OrderType;
  address: string;
  paymentMethod: PaymentMethod;
  specialInstructions: string;
}

export interface SavedCustomerProfile {
  customerName: string;
  phone: string;
  orderType: OrderType;
  address: string;
  paymentMethod: PaymentMethod;
}

export interface PastOrder {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  deliveryCharges: number;
  total: number;
  orderDetails: OrderDetails;
  whatsappMessage: string;
  whatsappUrl: string;
}

export interface CustomerReview {
  id: string;
  customerName: string;
  area: string;
  dishOrdered: string;
  categoryTag: 'BBQ & Kababs' | 'Rolls & Shawarma' | 'Burgers' | 'Deals';
  rating: number;
  dateLabel: string;
  comment: string;
}
