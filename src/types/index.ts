export interface User {
  id: string;
  phone: string;
  name: string;
  email?: string;
  fcmToken?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string; // emoji or icon name
  sortOrder: number;
  isActive: boolean;
}

export interface ProductVariant {
  id: string;
  productId: string;
  weight: string; // e.g. "250g", "500g", "1kg"
  price: number;
  mrp: number;
  stock: number;
  isDefault: boolean;
}

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  images: string[];
  ingredients: string;
  isAvailable: boolean;
  createdAt: string;
  variants: ProductVariant[];
  reviews: Review[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  productId: string;
  orderId: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
}

export type OrderStatus = 'PENDING' | 'ACCEPTED' | 'PREPARING' | 'PACKED' | 'DISPATCHED' | 'DELIVERED' | 'CANCELLED';

export interface OrderItem {
  id: string;
  orderId: string;
  variantId: string;
  productName: string;
  weight: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Address {
  id: string;
  userId: string;
  label: string; // Home | Work | Other
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  userId: string;
  status: OrderStatus;
  totalAmount: number;
  paymentMethod: 'UPI' | 'WALLET' | 'COD';
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED';
  addressId: string;
  addressDetails: Address;
  notes?: string;
  items: OrderItem[];
  createdAt: string;
  eta: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}
export interface CartItemWithDetails {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}
export interface WishlistItem {
  productId: string;
}
export interface DashboardStats {
  todayRevenue: number;
  todayOrdersCount: number;
  popularProducts: { name: string; count: number }[];
}
