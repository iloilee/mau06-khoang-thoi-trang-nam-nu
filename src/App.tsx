import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { PRODUCTS } from './data/products';
import type {
  CartItem,
  CategoryFilter,
  CheckoutFormData,
  GenderFilter,
  OrderRecord,
  Product,
  ProductColor,
  SizeOption,
  SortOption,
} from './types/store';
import {
  addItemToCart,
  calculateCartTotals,
  filterAndSortProducts,
  getCartCount,
  removeCartItem,
  updateCartItemQty,
} from './utils/storeLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { CraftsmanshipAndSizeSection } from './components/CraftsmanshipAndSizeSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';

const CART_STORAGE_KEY = 'khoang_store_cart_v1';
const WISHLIST_STORAGE_KEY = 'khoang_store_wishlist_v1';
const ORDERS_STORAGE_KEY = 'khoang_store_orders_v1';

function readLocalStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [gender, setGender] = useState<GenderFilter>('all');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortOption>('featured');
  const [onlyWishlist, setOnlyWishlist] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readLocalStorage<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readLocalStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readLocalStorage<OrderRecord[]>(ORDERS_STORAGE_KEY, [])
  );

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(PRODUCTS, {
        gender,
        category,
        search,
        sort,
        onlyWishlist,
        wishlistIds,
      }),
    [gender, category, search, sort, onlyWishlist, wishlistIds]
  );

  const cartCount = useMemo(() => getCartCount(cartItems), [cartItems]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavGenderSelect = (nextGender: GenderFilter) => {
    setGender(nextGender);
    setOnlyWishlist(false);
    scrollToSection('collection');
  };

  const handleResetFilters = () => {
    setGender('all');
    setCategory('all');
    setSearch('');
    setSort('featured');
    setOnlyWishlist(false);
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (
    product: Product,
    color: ProductColor,
    size: SizeOption
  ) => {
    setCartItems((prev) => addItemToCart(prev, product, color, size, 1));
    setToastMessage(`Đã thêm ${product.name} (${color.name}, Size ${size})`);
  };

  const handleQuickAdd = (product: Product, chosenColor?: ProductColor) => {
    const defaultSize: SizeOption = product.sizes.includes('M')
      ? 'M'
      : product.sizes[0];
    handleAddToCart(product, chosenColor || product.colors[0], defaultSize);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) => updateCartItemQty(prev, key, delta));
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => removeCartItem(prev, key));
  };

  const handlePlaceOrder = (
    form: CheckoutFormData,
    promoCode: string
  ): OrderRecord => {
    const totals = calculateCartTotals(cartItems, promoCode);
    const orderNumber = `#KH-${String(1042 + orders.length)}`;
    const record: OrderRecord = {
      orderNumber,
      createdAt: new Date().toISOString(),
      customerName: form.fullName.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      paymentMethod: form.paymentMethod,
      items: cartItems,
      totals,
    };

    setOrders((prev) => [record, ...prev]);
    setLastOrder(record);
    setCartItems([]);
    return record;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#141413]">
        <Navbar
          activeGender={gender}
          cartCount={cartCount}
          onSelectGender={handleNavGenderSelect}
          onScrollToSizeGuide={() => scrollToSection('size-guide')}
          onOpenCart={() => setCartOpen(true)}
        />

        <main className="flex-1">
          <HeroSection
            onExploreCatalog={() => scrollToSection('collection')}
            onOpenSizeGuide={() => scrollToSection('size-guide')}
            onSelectProduct={setSelectedProduct}
          />

          <CatalogSection
            allProducts={PRODUCTS}
            filteredProducts={filteredProducts}
            gender={gender}
            category={category}
            search={search}
            sort={sort}
            onlyWishlist={onlyWishlist}
            wishlistIds={wishlistIds}
            onGenderChange={setGender}
            onCategoryChange={setCategory}
            onSearchChange={setSearch}
            onSortChange={setSort}
            onToggleOnlyWishlist={() => setOnlyWishlist((prev) => !prev)}
            onResetFilters={handleResetFilters}
            onSelectProduct={setSelectedProduct}
            onToggleWishlist={handleToggleWishlist}
            onQuickAdd={handleQuickAdd}
          />

          <CraftsmanshipAndSizeSection />
        </main>

        <Footer
          onSelectGender={handleNavGenderSelect}
          onScrollToSizeGuide={() => scrollToSection('size-guide')}
        />

        <ProductDetailModal
          product={selectedProduct}
          isSaved={
            selectedProduct ? wishlistIds.includes(selectedProduct.id) : false
          }
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onOpenSizeGuide={() => scrollToSection('size-guide')}
        />

        <CartDrawer
          open={cartOpen}
          items={cartItems}
          lastOrder={lastOrder}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onPlaceOrder={handlePlaceOrder}
          onResetLastOrder={() => setLastOrder(null)}
        />

        {/* Animated Add-to-Cart Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              key={toastMessage}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-5 right-5 z-40 max-w-sm bg-[#141413] text-[#F8F8F6] px-4 py-3 rounded-sm shadow-lg flex items-center justify-between gap-4 text-xs sm:text-sm"
            >
              <span className="inline-flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{toastMessage}</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setToastMessage(null);
                  setCartOpen(true);
                }}
                className="underline underline-offset-4 font-medium whitespace-nowrap shrink-0"
              >
                Xem giỏ
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
