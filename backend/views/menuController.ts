import {
  CATEGORIES,
  CUSTOMER_REVIEWS,
  MENU_EXTRAS,
  MENU_PRODUCTS,
  SPOT_LOCATION,
  STORY_CHAPTERS,
} from '../data/menuData';
import type { Extra } from '../models/Extra';
import type { Product, ProductCategory, StoryChapter } from '../models/Product';
import type { CustomerReview, SpotLocationInfo } from '../models/Schedule';

export function getCategories(): Array<'Todos' | ProductCategory> {
  return CATEGORIES;
}

export function getMenuCatalog(): Product[] {
  return MENU_PRODUCTS;
}

export function getProductsByCategory(category: 'Todos' | ProductCategory): Product[] {
  if (category === 'Todos') {
    return MENU_PRODUCTS;
  }
  return MENU_PRODUCTS.filter((product) => product.category === category);
}

export function getProductById(id: string): Product | undefined {
  return MENU_PRODUCTS.find((product) => product.id === id);
}

export function getAvailableExtras(category?: ProductCategory): Extra[] {
  if (!category) {
    return MENU_EXTRAS;
  }
  return MENU_EXTRAS.filter((extra) => extra.appliesToCategories.includes(category));
}

export function getStoryChapters(): StoryChapter[] {
  return STORY_CHAPTERS;
}

export function getSpotLocation(): SpotLocationInfo {
  return SPOT_LOCATION;
}

export function getCustomerReviews(): CustomerReview[] {
  return CUSTOMER_REVIEWS;
}
