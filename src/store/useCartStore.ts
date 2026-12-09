import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Extra } from '../../backend/models/Extra';
import type { CartItem, DeliveryMethod } from '../../backend/models/Order';
import type { Product } from '../../backend/models/Product';

interface AddToCartPayload {
  product: Product;
  quantity?: number;
  removedIngredients?: string[];
  selectedExtras?: Extra[];
  kitchenNotes?: string;
}

interface CartState {
  items: CartItem[];
  deliveryMethod: DeliveryMethod;
  customerName: string;
  customerAddress: string;
  isDrawerOpen: boolean;
  addItem: (payload: AddToCartPayload) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  setDeliveryMethod: (method: DeliveryMethod) => void;
  setCustomerName: (name: string) => void;
  setCustomerAddress: (address: string) => void;
  setDrawerOpen: (open: boolean) => void;
  clearCart: () => void;
}

function createCustomizationSignature(
  productId: string,
  removedIngredients: string[],
  selectedExtras: Extra[],
  kitchenNotes: string
): string {
  const removedKey = [...removedIngredients].sort().join('|');
  const extrasKey = selectedExtras
    .map((e) => e.id)
    .sort()
    .join('|');
  const notesKey = kitchenNotes.trim().toLowerCase();
  return `${productId}::${removedKey}::${extrasKey}::${notesKey}`;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      deliveryMethod: 'pickup',
      customerName: '',
      customerAddress: '',
      isDrawerOpen: false,

      addItem: ({
        product,
        quantity = 1,
        removedIngredients = [],
        selectedExtras = [],
        kitchenNotes = '',
      }) => {
        const signature = createCustomizationSignature(
          product.id,
          removedIngredients,
          selectedExtras,
          kitchenNotes
        );

        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) => item.cartItemId === signature
          );

          if (existingIndex !== -1) {
            const updatedItems = [...state.items];
            const current = updatedItems[existingIndex];
            updatedItems[existingIndex] = {
              ...current,
              quantity: current.quantity + quantity,
            };
            return { items: updatedItems };
          }

          const newItem: CartItem = {
            cartItemId: signature,
            product,
            quantity,
            removedIngredients,
            selectedExtras,
            kitchenNotes: kitchenNotes.trim(),
          };

          return { items: [...state.items, newItem] };
        });
      },

      removeItem: (cartItemId) =>
        set((state) => ({
          items: state.items.filter((item) => item.cartItemId !== cartItemId),
        })),

      updateQuantity: (cartItemId, delta) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.cartItemId === cartItemId
                ? { ...item, quantity: item.quantity + delta }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),

      setDeliveryMethod: (deliveryMethod) => set({ deliveryMethod }),
      setCustomerName: (customerName) => set({ customerName }),
      setCustomerAddress: (customerAddress) => set({ customerAddress }),
      setDrawerOpen: (isDrawerOpen) => set({ isDrawerOpen }),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'carrito10-cart-v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        deliveryMethod: state.deliveryMethod,
        customerName: state.customerName,
        customerAddress: state.customerAddress,
      }),
    }
  )
);
