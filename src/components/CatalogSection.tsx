import { useState } from 'react';
import { Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type {
  CategoryFilter,
  GenderFilter,
  Product,
  ProductColor,
  SortOption,
} from '../types/store';
import { formatVnd } from '../utils/storeLogic';
import { SafeImage } from './SafeImage';

interface CatalogSectionProps {
  allProducts: Product[];
  filteredProducts: Product[];
  gender: GenderFilter;
  category: CategoryFilter;
  search: string;
  sort: SortOption;
  onlyWishlist: boolean;
  wishlistIds: string[];
  onGenderChange: (gender: GenderFilter) => void;
  onCategoryChange: (category: CategoryFilter) => void;
  onSearchChange: (value: string) => void;
  onSortChange: (sort: SortOption) => void;
  onToggleOnlyWishlist: () => void;
  onResetFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: Product, color?: ProductColor) => void;
}

const GENDER_TABS: Array<{ id: GenderFilter; label: string }> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'nam', label: 'Nam' },
  { id: 'nu', label: 'Nữ' },
  { id: 'unisex', label: 'Unisex' },
];

const CATEGORY_TABS: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'Tất cả dòng' },
  { id: 'ao-khoac', label: 'Áo khoác' },
  { id: 'ao-len-so-mi', label: 'Áo len & Sơ mi' },
  { id: 'quan-set', label: 'Quần & Set' },
];

export function CatalogSection({
  allProducts,
  filteredProducts,
  gender,
  category,
  search,
  sort,
  onlyWishlist,
  wishlistIds,
  onGenderChange,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onToggleOnlyWishlist,
  onResetFilters,
  onSelectProduct,
  onToggleWishlist,
  onQuickAdd,
}: CatalogSectionProps) {
  const [selectedColorsByProduct, setSelectedColorsByProduct] = useState<
    Record<string, ProductColor>
  >({});

  const getGenderCount = (tabId: GenderFilter) => {
    if (tabId === 'all') return allProducts.length;
    return allProducts.filter((p) => p.gender === tabId).length;
  };

  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="py-16 sm:py-20 bg-[#F8F8F6]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4E4DF]"
        >
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.12em] text-[#52524E]">
              Danh mục chọn lọc
            </p>
            <h2
              id="collection-heading"
              className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.015em] text-[#141413]"
            >
              Thiết kế Nam, Nữ &amp; Unisex
            </h2>
          </div>

          {/* Interactive Gender Segmented Control with Spring Sliding Indicator */}
          <div
            role="tablist"
            aria-label="Lọc theo giới tính"
            className="inline-flex items-center p-1 bg-[#EFEFED] rounded-sm self-start md:self-auto overflow-x-auto max-w-full"
          >
            {GENDER_TABS.map((tab) => {
              const active = gender === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onGenderChange(tab.id)}
                  className={`relative px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] ${
                    active ? 'text-[#F8F8F6]' : 'text-[#52524E] hover:text-[#141413]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gender-tab-indicator"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute inset-0 bg-[#141413] rounded-sm"
                    />
                  )}
                  <span className="relative z-10">
                    {tab.label}{' '}
                    <span className="font-mono-tabular text-[11px] opacity-80">
                      ({getGenderCount(tab.id)})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Search, Category & Sort Toolbar */}
        <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Filter Links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {CATEGORY_TABS.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`relative text-sm py-1 transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'font-semibold text-[#141413]' : 'text-[#52524E] hover:text-[#141413]'
                  }`}
                >
                  {cat.label}
                  {active && (
                    <motion.span
                      layoutId="category-active-bar"
                      transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#141413]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search + Wishlist + Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial sm:w-72">
              <label htmlFor="catalog-search" className="sr-only">
                Tìm kiếm sản phẩm
              </label>
              <Search
                className="w-4 h-4 text-[#6B6B66] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Tìm blazer, trench, denim..."
                className="w-full h-10 pl-9 pr-8 text-sm bg-white border border-[#DCDCD6] rounded-sm text-[#141413] placeholder:text-[#787872] focus:border-[#141413] transition-colors"
              />
              {search.length > 0 && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#52524E] hover:text-[#141413]"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={onToggleOnlyWishlist}
              aria-pressed={onlyWishlist}
              className={`inline-flex items-center gap-1.5 h-10 px-3.5 text-xs sm:text-sm font-medium border rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                onlyWishlist
                  ? 'bg-[#141413] text-[#F8F8F6] border-[#141413]'
                  : 'bg-white text-[#141413] border-[#DCDCD6] hover:border-[#141413]'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${onlyWishlist ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>Đã lưu</span>
              <span className="font-mono-tabular text-xs">({wishlistIds.length})</span>
            </motion.button>

            <div className="relative inline-flex items-center">
              <label htmlFor="catalog-sort" className="sr-only">
                Sắp xếp sản phẩm
              </label>
              <SlidersHorizontal
                className="w-3.5 h-3.5 text-[#52524E] absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="catalog-sort"
                value={sort}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="h-10 pl-8 pr-8 text-xs sm:text-sm font-medium bg-white border border-[#DCDCD6] rounded-sm text-[#141413] focus:border-[#141413]"
              >
                <option value="featured">Sắp xếp: Nổi bật</option>
                <option value="price-asc">Giá: Thấp đến cao</option>
                <option value="price-desc">Giá: Cao đến thấp</option>
              </select>
            </div>
          </div>
        </div>

        {/* Result Count Line */}
        <div className="pb-6 flex items-center justify-between text-xs text-[#52524E]">
          <p data-testid="catalog-count" className="tabular-nums">
            Hiển thị {filteredProducts.length} / {allProducts.length} thiết kế
          </p>
          {(gender !== 'all' || category !== 'all' || search.trim() !== '' || onlyWishlist) && (
            <button
              type="button"
              onClick={onResetFilters}
              className="text-xs font-medium text-[#141413] underline underline-offset-4 hover:opacity-75"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>

        {/* Product Grid or Animated Empty State */}
        <AnimatePresence mode="wait">
          {filteredProducts.length === 0 ? (
            <motion.div
              key="empty-catalog"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="py-20 px-6 text-center bg-white border border-[#E4E4DF] rounded-sm"
            >
              <p className="font-display text-xl text-[#141413] mb-2">
                Không tìm thấy thiết kế phù hợp
              </p>
              <p className="text-sm text-[#52524E] mb-6 max-w-md mx-auto">
                Thử đổi danh mục giới tính, bỏ lọc sản phẩm đã lưu hoặc tìm với từ khóa khác.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="px-5 py-2.5 text-sm font-medium bg-[#141413] text-[#F8F8F6] hover:bg-[#2C2C2A] transition-colors rounded-sm"
              >
                Xem lại toàn bộ sản phẩm
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${gender}-${category}-${sort}-${onlyWishlist}-${search.trim()}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              data-testid="product-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12"
            >
              {filteredProducts.map((product, index) => {
                const isSaved = wishlistIds.includes(product.id);
                const activeColor =
                  selectedColorsByProduct[product.id] || product.colors[0];

                return (
                  <motion.article
                    key={product.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.32,
                      delay: Math.min(index * 0.045, 0.22),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex flex-col"
                  >
                    {/* Uniform 3:4 Studio Image Frame */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFEFED] mb-4 transition-shadow duration-200 group-hover:shadow-[0_14px_30px_-18px_rgba(20,20,19,0.28)]">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        aria-label={`Xem chi tiết ${product.name}`}
                        className="block w-full h-full text-left focus-visible:outline-offset-[-2px]"
                      >
                        <SafeImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackTitle={product.name}
                          className={`w-full h-full object-cover ${
                            product.imagePosition || 'object-top'
                          } transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
                        />
                      </button>

                      {/* Accessible Wishlist Button with Tactile Bounce */}
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.88 }}
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label={
                          isSaved
                            ? `Bỏ lưu ${product.name}`
                            : `Lưu ${product.name} vào yêu thích`
                        }
                        aria-pressed={isSaved}
                        className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-[#F8F8F6]/90 hover:bg-white text-[#141413] border border-[#E4E4DF] rounded-sm transition-colors"
                      >
                        <Heart
                          className={`w-4 h-4 transition-transform duration-150 ${
                            isSaved ? 'fill-[#141413] scale-110' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </motion.button>

                      {/* Slide-Up Quick-Add Action Bar on Hover / Focus */}
                      <div className="absolute inset-x-3 bottom-3 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] flex gap-2">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => onQuickAdd(product, activeColor)}
                          aria-label={`Thêm nhanh ${product.name} màu ${activeColor.name} size M vào giỏ hàng`}
                          className="flex-1 py-2.5 px-3 text-xs font-medium bg-[#141413]/95 text-[#F8F8F6] hover:bg-[#141413] rounded-sm whitespace-nowrap"
                        >
                          Thêm nhanh (Size M)
                        </motion.button>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          aria-label={`Chọn size cho ${product.name}`}
                          className="py-2.5 px-3 text-xs font-medium bg-[#F8F8F6]/95 text-[#141413] hover:bg-white border border-[#DCDCD6] rounded-sm whitespace-nowrap"
                        >
                          Chi tiết
                        </button>
                      </div>
                    </div>

                    {/* Identical Card Metadata Order (Zero Pills) */}
                    <div className="flex flex-col flex-1">
                      <div className="flex items-center gap-2 text-xs text-[#52524E] mb-1.5">
                        <span>{product.genderLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.categoryLabel}</span>
                        {product.tag && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#141413] font-medium">{product.tag}</span>
                          </>
                        )}
                      </div>

                      <h3 className="text-base font-semibold text-[#141413] leading-snug mb-2">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left hover:underline underline-offset-4"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="text-xs leading-relaxed text-[#52524E] mb-3 line-clamp-2">
                        {product.summary}
                      </p>

                      <div className="mt-auto pt-3 border-t border-[#E4E4DF] flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5" role="group" aria-label={`Chọn màu cho ${product.name}`}>
                          {product.colors.map((color) => {
                            const selected = activeColor.id === color.id;
                            return (
                              <button
                                key={color.id}
                                type="button"
                                onClick={() =>
                                  setSelectedColorsByProduct((prev) => ({
                                    ...prev,
                                    [product.id]: color,
                                  }))
                                }
                                title={color.name}
                                aria-label={`Màu ${color.name}`}
                                aria-pressed={selected}
                                className={`w-5 h-5 rounded-full flex items-center justify-center transition-transform duration-150 ${
                                  selected
                                    ? 'ring-1 ring-[#141413] ring-offset-1 ring-offset-[#F8F8F6] scale-105'
                                    : 'opacity-80 hover:opacity-100'
                                }`}
                              >
                                <span
                                  style={{ backgroundColor: color.hex }}
                                  className="w-3.5 h-3.5 rounded-full border border-black/20 block"
                                />
                              </button>
                            );
                          })}
                          <span className="text-[11px] text-[#6B6B66] ml-1 truncate max-w-[96px]">
                            {activeColor.name}
                          </span>
                        </div>

                        <p className="text-[15px] font-semibold text-[#141413] font-mono-tabular whitespace-nowrap shrink-0">
                          {formatVnd(product.price)}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
