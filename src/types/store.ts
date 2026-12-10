export type GenderType = 'nam' | 'nu' | 'unisex';
export type GenderFilter = 'all' | GenderType;

export type CategoryType = 'ao-khoac' | 'ao-len-so-mi' | 'quan-set';
export type CategoryFilter = 'all' | CategoryType;

export type SortOption = 'featured' | 'price-asc' | 'price-desc';
export type SizeOption = 'S' | 'M' | 'L' | 'XL';
export type FitPreference = 'regular' | 'oversized';
export type PaymentMethod = 'cod' | 'bank';

export interface ProductColor {
  id: string;
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  gender: GenderType;
  genderLabel: string;
  category: CategoryType;
  categoryLabel: string;
  price: number;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  tag?: string;
  summary: string;
  description: string;
  material: string;
  fitNote: string;
  careNote: string;
  colors: ProductColor[];
  sizes: SizeOption[];
  inStock: boolean;
  featuredOrder: number;
}

export interface CartItem {
  key: string;
  productId: string;
  sku: string;
  name: string;
  genderLabel: string;
  price: number;
  image: string;
  colorName: string;
  colorHex: string;
  size: SizeOption;
  quantity: number;
}

export interface FilterCriteria {
  gender: GenderFilter;
  category: CategoryFilter;
  search: string;
  sort: SortOption;
  onlyWishlist: boolean;
  wishlistIds: string[];
}

export interface CartTotals {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  freeShippingThreshold: number;
  remainingForFreeShipping: number;
  appliedPromoCode: string | null;
  promoError: string | null;
}

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  note: string;
  paymentMethod: PaymentMethod;
}

export interface CheckoutValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof CheckoutFormData, string>>;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  totals: CartTotals;
}

export interface SizeRecommendation {
  size: SizeOption;
  chestCm: string;
  lengthCm: string;
  advice: string;
}
