import { create } from 'zustand';
import { User, Category, Product, Address, Order, CartItem, OrderStatus, ProductVariant } from '../types';
import { MOCK_CATEGORIES, MOCK_PRODUCTS, MOCK_ADDRESSES, MOCK_ORDERS } from '../constants/mockData';

interface AppState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  cart: CartItem[];
  wishlist: string[];
  addresses: Address[];
  orders: Order[];
  categories: Category[];
  products: Product[];
  
  // Auth actions
  login: (phone: string, name: string) => void;
  logout: () => void;
  updateUser: (name: string, email?: string) => void;
  
  // Cart actions
  addToCart: (productId: string, variantId: string, quantity?: number) => void;
  updateCartQty: (productId: string, variantId: string, quantity: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  
  // Wishlist actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  
  // Address actions
  addAddress: (address: Omit<Address, 'id' | 'userId'>) => void;
  updateAddress: (id: string, updated: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  
  // Order actions
  addOrder: (order: Omit<Order, 'id' | 'userId' | 'createdAt' | 'eta' | 'status'>) => Order;
  cancelOrder: (orderId: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

export const useStore = create<AppState>((set, get) => ({
  user: {
    id: 'user1',
    phone: '+91 9876543210',
    name: 'Ravi Teja',
    email: 'ravi@example.com',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  token: 'mock-jwt-token',
  isAuthenticated: true, // Auto-logged in for mock testing
  cart: [],
  wishlist: ['prod1'],
  addresses: MOCK_ADDRESSES,
  orders: MOCK_ORDERS,
  categories: MOCK_CATEGORIES,
  products: MOCK_PRODUCTS,

  login: (phone: string, name: string) => set({
    user: {
      id: 'user1',
      phone,
      name,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    token: 'mock-jwt-token',
    isAuthenticated: true,
  }),
  
  logout: () => set({
    user: null,
    token: null,
    isAuthenticated: false,
    cart: [],
    wishlist: [],
  }),

  updateUser: (name: string, email?: string) => set((state) => ({
    user: state.user ? { ...state.user, name, email, updatedAt: new Date().toISOString() } : null
  })),

  addToCart: (productId: string, variantId: string, quantity = 1) => set((state) => {
    const existingIndex = state.cart.findIndex(
      (item) => item.productId === productId && item.variantId === variantId
    );
    
    let newCart = [...state.cart];
    if (existingIndex > -1) {
      newCart[existingIndex].quantity += quantity;
    } else {
      newCart.push({ productId, variantId, quantity });
    }
    return { cart: newCart };
  }),

  updateCartQty: (productId: string, variantId: string, quantity: number) => set((state) => {
    if (quantity <= 0) {
      return {
        cart: state.cart.filter((item) => !(item.productId === productId && item.variantId === variantId))
      };
    }
    const newCart = state.cart.map((item) => {
      if (item.productId === productId && item.variantId === variantId) {
        return { ...item, quantity };
      }
      return item;
    });
    return { cart: newCart };
  }),

  removeFromCart: (productId: string, variantId: string) => set((state) => ({
    cart: state.cart.filter((item) => !(item.productId === productId && item.variantId === variantId))
  })),

  clearCart: () => set({ cart: [] }),

  toggleWishlist: (productId: string) => set((state) => {
    const exists = state.wishlist.includes(productId);
    const newWishlist = exists 
      ? state.wishlist.filter((id) => id !== productId)
      : [...state.wishlist, productId];
    return { wishlist: newWishlist };
  }),

  isInWishlist: (productId: string) => {
    return get().wishlist.includes(productId);
  },

  addAddress: (addressData) => set((state) => {
    const id = 'addr_' + Math.random().toString(36).substr(2, 9);
    const newAddress: Address = {
      ...addressData,
      id,
      userId: state.user?.id || 'guest',
    };
    
    let updatedAddresses = [...state.addresses];
    if (newAddress.isDefault) {
      updatedAddresses = updatedAddresses.map(a => ({ ...a, isDefault: false }));
    }
    updatedAddresses.push(newAddress);
    return { addresses: updatedAddresses };
  }),

  updateAddress: (id, updated) => set((state) => {
    let updatedAddresses = state.addresses.map((a) => {
      if (a.id === id) {
        return { ...a, ...updated };
      }
      return a;
    });

    if (updated.isDefault) {
      updatedAddresses = updatedAddresses.map((a) => {
        if (a.id !== id) return { ...a, isDefault: false };
        return a;
      });
    }

    return { addresses: updatedAddresses };
  }),

  deleteAddress: (id) => set((state) => ({
    addresses: state.addresses.filter((a) => a.id !== id)
  })),

  setDefaultAddress: (id) => set((state) => ({
    addresses: state.addresses.map((a) => ({
      ...a,
      isDefault: a.id === id
    }))
  })),

  addOrder: (orderData) => {
    const orderId = 'ABR-' + Math.floor(10000 + Math.random() * 90000);
    const newOrder: Order = {
      ...orderData,
      id: orderId,
      userId: get().user?.id || 'guest',
      status: 'PENDING',
      createdAt: new Date().toISOString(),
      eta: '30-45 mins'
    };
    
    set((state) => ({
      orders: [newOrder, ...state.orders]
    }));
    
    return newOrder;
  },

  cancelOrder: (orderId) => set((state) => ({
    orders: state.orders.map((o) => {
      if (o.id === orderId && o.status === 'PENDING') {
        return { ...o, status: 'CANCELLED' as const };
      }
      return o;
    })
  })),

  updateOrderStatus: (orderId, status) => set((state) => ({
    orders: state.orders.map((o) => {
      if (o.id === orderId) {
        return { ...o, status };
      }
      return o;
    })
  }))
}));
