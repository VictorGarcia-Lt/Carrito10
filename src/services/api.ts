import type { Extra } from '../../backend/models/Extra';
import type {
  CartItem,
  DeliveryMethod,
  OrderCalculation,
  OrderTicketPayload,
} from '../../backend/models/Order';
import type { Product, ProductCategory, StoryChapter } from '../../backend/models/Product';
import type {
  CustomerReview,
  ScheduleStatus,
  SpotLocationInfo,
} from '../../backend/models/Schedule';
import {
  getAvailableExtras,
  getCategories,
  getCustomerReviews,
  getMenuCatalog,
  getProductById,
  getProductsByCategory,
  getSpotLocation,
  getStoryChapters,
} from '../../backend/views/menuController';
import {
  buildWhatsAppUrl,
  calculateItemLineTotal,
  calculateItemUnitPrice,
  calculateOrderTotals,
  formatCLP,
  generateWhatsAppTicket,
  getStoreOpenStatus,
} from '../../backend/views/orderController';

export const api = {
  menu: {
    getCategories: (): Array<'Todos' | ProductCategory> => getCategories(),
    getAll: (): Product[] => getMenuCatalog(),
    getByCategory: (category: 'Todos' | ProductCategory): Product[] =>
      getProductsByCategory(category),
    getById: (id: string): Product | undefined => getProductById(id),
    getExtras: (category?: ProductCategory): Extra[] => getAvailableExtras(category),
    getStoryChapters: (): StoryChapter[] => getStoryChapters(),
  },
  spot: {
    getLocationInfo: (): SpotLocationInfo => getSpotLocation(),
    getReviews: (): CustomerReview[] => getCustomerReviews(),
    getOpenStatus: (now?: Date): ScheduleStatus => getStoreOpenStatus(now),
  },
  orders: {
    formatCLP: (amount: number): string => formatCLP(amount),
    calculateItemUnitPrice: (item: Pick<CartItem, 'product' | 'selectedExtras'>): number =>
      calculateItemUnitPrice(item),
    calculateItemLineTotal: (item: CartItem): number => calculateItemLineTotal(item),
    calculateTotals: (items: CartItem[], deliveryMethod: DeliveryMethod): OrderCalculation =>
      calculateOrderTotals(items, deliveryMethod),
    generateWhatsAppTicket: (payload: OrderTicketPayload): string =>
      generateWhatsAppTicket(payload),
    buildWhatsAppUrl: (payload: OrderTicketPayload): string => buildWhatsAppUrl(payload),
  },
};
