import type { Extra } from './Extra';
import type { Product } from './Product';

export type DeliveryMethod = 'pickup' | 'delivery';

export interface CartItem {
  cartItemId: string;
  product: Product;
  quantity: number;
  removedIngredients: string[];
  selectedExtras: Extra[];
  kitchenNotes: string;
}

export interface OrderCalculation {
  subtotalCLP: number;
  deliveryFeeCLP: number;
  totalCLP: number;
  itemCount: number;
}

export interface OrderTicketPayload {
  items: CartItem[];
  deliveryMethod: DeliveryMethod;
  customerAddress?: string;
  customerName?: string;
}
