import type {
  CartItem,
  CartTotals,
  CheckoutFormData,
  CheckoutValidationResult,
  FilterCriteria,
  FitPreference,
  Product,
  ProductColor,
  SizeOption,
  SizeRecommendation,
} from '../types/store';

export const FREE_SHIPPING_THRESHOLD = 1500000;
export const STANDARD_SHIPPING_FEE = 35000;
export const VALID_PROMO_CODE = 'KHOANG10';
export const PROMO_DISCOUNT_RATE = 0.1;

export function formatVnd(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}₫`;
}

export function normalizeVietnamese(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export function filterAndSortProducts(
  products: Product[],
  criteria: FilterCriteria
): Product[] {
  const query = normalizeVietnamese(criteria.search);
  const wishlistSet = new Set(criteria.wishlistIds);

  const filtered = products.filter((product) => {
    if (criteria.gender !== 'all' && product.gender !== criteria.gender) {
      return false;
    }
    if (criteria.category !== 'all' && product.category !== criteria.category) {
      return false;
    }
    if (criteria.onlyWishlist && !wishlistSet.has(product.id)) {
      return false;
    }
    if (query.length > 0) {
      const searchable = normalizeVietnamese(
        `${product.name} ${product.genderLabel} ${product.summary} ${product.material} ${product.sku}`
      );
      if (!searchable.includes(query)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  if (criteria.sort === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (criteria.sort === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price);
  } else {
    sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
  }
  return sorted;
}

export function createCartItemKey(
  productId: string,
  colorName: string,
  size: SizeOption
): string {
  return `${productId}__${colorName}__${size}`;
}

export function addItemToCart(
  items: CartItem[],
  product: Product,
  color: ProductColor,
  size: SizeOption,
  quantity = 1
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(quantity));
  const key = createCartItemKey(product.id, color.name, size);
  const existing = items.find((item) => item.key === key);

  if (existing) {
    return items.map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + safeQty } : item
    );
  }

  return [
    ...items,
    {
      key,
      productId: product.id,
      sku: product.sku,
      name: product.name,
      genderLabel: product.genderLabel,
      price: product.price,
      image: product.image,
      colorName: color.name,
      colorHex: color.hex,
      size,
      quantity: safeQty,
    },
  ];
}

export function updateCartItemQty(
  items: CartItem[],
  key: string,
  delta: number
): CartItem[] {
  return items
    .map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(items: CartItem[], key: string): CartItem[] {
  return items.filter((item) => item.key !== key);
}

export function getCartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function calculateCartTotals(
  items: CartItem[],
  rawPromoCode: string
): CartTotals {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const normalizedCode = rawPromoCode.trim().toUpperCase();

  let discount = 0;
  let appliedPromoCode: string | null = null;
  let promoError: string | null = null;

  if (normalizedCode.length > 0) {
    if (normalizedCode === VALID_PROMO_CODE) {
      discount = Math.round(subtotal * PROMO_DISCOUNT_RATE);
      appliedPromoCode = VALID_PROMO_CODE;
    } else {
      promoError = `Mã "${normalizedCode}" chưa hợp lệ. Thử mã ${VALID_PROMO_CODE} để giảm 10%.`;
    }
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping =
    items.length === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;

  const remainingForFreeShipping =
    items.length === 0
      ? FREE_SHIPPING_THRESHOLD
      : Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);

  return {
    subtotal,
    discount,
    shipping,
    total: afterDiscount + shipping,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    remainingForFreeShipping,
    appliedPromoCode,
    promoError,
  };
}

export function recommendUnisexSize(
  heightCm: number,
  weightKg: number,
  fitPreference: FitPreference
): SizeRecommendation {
  const clampedHeight = Math.min(200, Math.max(145, heightCm));
  const clampedWeight = Math.min(115, Math.max(38, weightKg));

  // Weighted composite index calibrated for Vietnamese unisex relaxed tailoring
  const score = (clampedHeight - 150) * 0.55 + (clampedWeight - 44) * 1.15;

  let index = 0;
  if (score >= 46) {
    index = 3;
  } else if (score >= 31) {
    index = 2;
  } else if (score >= 16) {
    index = 1;
  } else {
    index = 0;
  }

  if (fitPreference === 'oversized' && index < 3) {
    index += 1;
  }

  const table: Record<SizeOption, SizeRecommendation> = {
    S: {
      size: 'S',
      chestCm: '104 – 108 cm',
      lengthCm: '68 cm',
      advice: 'Phom gọn vai, phù hợp vóc dáng nhỏ hoặc nữ thích độ rũ vừa phải.',
    },
    M: {
      size: 'M',
      chestCm: '110 – 114 cm',
      lengthCm: '71 cm',
      advice: 'Tỷ lệ cân bằng nhất cho cả nam vóc trung bình và nữ mặc dáng rộng.',
    },
    L: {
      size: 'L',
      chestCm: '116 – 120 cm',
      lengthCm: '74 cm',
      advice: 'Độ rũ vai kiến trúc rõ nét, thoải mái khi phối nhiều lớp áo bên trong.',
    },
    XL: {
      size: 'XL',
      chestCm: '122 – 126 cm',
      lengthCm: '77 cm',
      advice: 'Phom rộng tối đa, lý tưởng cho dáng cao lớn hoặc phong cách oversized sâu.',
    },
  };

  const sizes: SizeOption[] = ['S', 'M', 'L', 'XL'];
  return table[sizes[index]];
}

export function validateCheckoutForm(
  form: CheckoutFormData
): CheckoutValidationResult {
  const errors: Partial<Record<keyof CheckoutFormData, string>> = {};

  if (form.fullName.trim().length < 2) {
    errors.fullName = 'Vui lòng nhập họ và tên người nhận.';
  }

  const digits = form.phone.replace(/[\s.-]/g, '');
  if (!/^(0|\+84)[0-9]{9,10}$/.test(digits)) {
    errors.phone = 'Số điện thoại Việt Nam chưa đúng định dạng (ví dụ: 0901234567).';
  }

  if (form.address.trim().length < 6) {
    errors.address = 'Vui lòng nhập số nhà và tên đường cụ thể.';
  }

  if (form.city.trim().length < 2) {
    errors.city = 'Vui lòng nhập tỉnh hoặc thành phố.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
