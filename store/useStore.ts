import { create } from 'zustand';
import { CartItem, Product } from '@/types/product';

interface StoreState {
  cart: CartItem[];
  wishlist: Product[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  getCartTotal: () => number;
  getCartItemCount: () => number;
}

export const useStore = create<StoreState>((set, get) => ({
  cart: [],
  wishlist: [],
  
  addToCart: (product: Product, quantity = 1) => {
    set((state) => {
      const existingItem = state.cart.find(item => item.product.id === product.id);
      if (existingItem) {
        return {
          cart: state.cart.map(item =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        };
      }
      return {
        cart: [...state.cart, { product, quantity }]
      };
    });
  },
  
  removeFromCart: (productId: string) => {
    set((state) => ({
      cart: state.cart.filter(item => item.product.id !== productId)
    }));
  },
  
  updateCartQuantity: (productId: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set((state) => ({
      cart: state.cart.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    }));
  },
  
  clearCart: () => {
    set({ cart: [] });
  },
  
  addToWishlist: (product: Product) => {
    set((state) => {
      if (state.wishlist.find(item => item.id === product.id)) {
        return state;
      }
      return {
        wishlist: [...state.wishlist, product]
      };
    });
  },
  
  removeFromWishlist: (productId: string) => {
    set((state) => ({
      wishlist: state.wishlist.filter(item => item.id !== productId)
    }));
  },
  
  isInWishlist: (productId: string) => {
    return get().wishlist.some(item => item.id === productId);
  },
  
  getCartTotal: () => {
    return get().cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  },
  
  getCartItemCount: () => {
    return get().cart.reduce((total, item) => total + item.quantity, 0);
  }
}));