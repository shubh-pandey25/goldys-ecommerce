import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      // --- CART STATE ---
      cart: [],
      addToCart: (product, weightOption, quantity = 1) => {
        const { cart } = get();
        const existingItem = cart.find(
          (item) => item.product.id === product.id && item.weightOption.weight === weightOption.weight
        );

        if (existingItem) {
          set({
            cart: cart.map((item) =>
              item.product.id === product.id && item.weightOption.weight === weightOption.weight
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({ cart: [...cart, { product, weightOption, quantity }] });
        }
      },
      removeFromCart: (productId, weight) => {
        set({
          cart: get().cart.filter(
            (item) => !(item.product.id === productId && item.weightOption.weight === weight)
          ),
        });
      },
      updateQuantity: (productId, weight, quantity) => {
        if (quantity < 1) return;
        set({
          cart: get().cart.map((item) =>
            item.product.id === productId && item.weightOption.weight === weight
              ? { ...item, quantity }
              : item
          ),
        });
      },
      clearCart: () => set({ cart: [] }),
      
      getCartTotal: () => {
        return get().cart.reduce((total, item) => total + item.weightOption.price * item.quantity, 0);
      },
      getCartItemCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0);
      },

      // --- WISHLIST STATE ---
      wishlist: [],
      toggleWishlist: (productId) => {
        const { wishlist } = get();
        if (wishlist.includes(productId)) {
          set({ wishlist: wishlist.filter((id) => id !== productId) });
        } else {
          set({ wishlist: [...wishlist, productId] });
        }
      },
      isInWishlist: (productId) => {
        return get().wishlist.includes(productId);
      },
      clearWishlist: () => set({ wishlist: [] }),
      
      // --- UI STATE ---
      isCartOpen: false,
      toggleCart: () => set({ isCartOpen: !get().isCartOpen }),
      setCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
    }),
    {
      name: 'goldys-storage',
      partialize: (state) => ({ cart: state.cart, wishlist: state.wishlist }),
    }
  )
);
