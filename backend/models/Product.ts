export type ProductCategory =
  | 'Burgers Smash'
  | 'Completos Gourmet'
  | 'Papas Bravas'
  | 'Bebidas';

export interface BaseIngredient {
  id: string;
  label: string;
  removable: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  priceCLP: number;
  description: string;
  shortTag: string;
  image: string;
  mediaPath: string;
  baseIngredients: BaseIngredient[];
  featuredChapter?: string;
}

export interface StoryChapter {
  id: string;
  chapterNumber: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: {
    progressStart: number;
    progressEnd: number;
    kicker: string;
    heading: string;
    body: string;
  }[];
  framesFolder: string;
  totalFrames: number;
  linkedProductId: string;
}
