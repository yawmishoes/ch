export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  category: string;
  sizes: number[];
  colors: string[];
  image: string;
  images: string[];
  description: string;
  badge?: string;
  fitNote?: string;
  active: boolean;
}

export interface RawSheetProduct {
  id?: string | number;
  name?: string;
  price?: string | number;
  old_price?: string | number;
  category?: string;
  sizes?: string | number[];
  colors?: string | string[];
  image?: string;
  images?: string | string[];
  description?: string;
  badge?: string;
  fit_note?: string;
  active?: string | boolean | number;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  size: number;
  color: string;
  quantity: number;
}

export type SortOption = 'default' | 'price-asc' | 'price-desc';

export type DeliveryType = 'home' | 'stopdesk';

export interface CatalogFilters {
  search: string;
  category: string;
  size: number | null;
  color: string;
  maxPrice: number | null;
  inStockOnly: boolean;
  sort: SortOption;
}

export interface OrderFormValues {
  fullName: string;
  phone: string;
  wilayaCode: string;
  commune: string;
  deliveryType: DeliveryType;
  notes: string;
}

export interface OrderReceipt {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  wilayaLabel: string;
  commune: string;
  deliveryType: DeliveryType;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  notes: string;
  syncedToSheets: boolean;
}
