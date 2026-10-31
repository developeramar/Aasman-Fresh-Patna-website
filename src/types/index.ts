export interface Category {
  id: string;
  name: string;
  hindiName?: string;
  image: string;
  itemCount: string;
  description: string;
  popularItems: string[];
  tag: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  badge?: string;
  availability: 'Available In Store';
  description: string;
  shelfLocation: string;
  tags: string[];
}

export interface StoreFeature {
  icon: string;
  title: string;
  description: string;
  highlight: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'all' | 'storefront' | 'aisles' | 'dairy' | 'personal-care' | 'snacks' | 'ambiance';
  description: string;
  image: string;
  isFeatured?: boolean;
  aspect?: 'landscape' | 'portrait' | 'tall';
  tag: string;
}
