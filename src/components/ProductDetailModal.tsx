import { useEffect, useState } from 'react';
import { Check, Heart, Ruler, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Product, ProductColor, SizeOption } from '../types/store';
import { formatVnd } from '../utils/storeLogic';
import { SafeImage } from './SafeImage';

interface ProductDetailModalProps {
  product: Product | null;
  isSaved: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, color: ProductColor, size: SizeOption) => void;
  onToggleWishlist: (productId: string) => void;
  onOpenSizeGuide: () => void;
}

export function ProductDetailModal({
  product,
  isSaved,
  onClose,
  onAddToCart,
  onToggleWishlist,
  onOpenSizeGuide,
}: ProductDetailModalProps) {
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  const activeColor = selectedColor || (product ? product.colors[0] : null);

  const handleAdd = () => {
    if (!product || !activeColor) return;
    onAddToCart(product, activeColor, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <AnimatePresence>
      {product && activeColor && (
        <motion.div
          key="pdp-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdp-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-black/50 backdrop-blur-[2px]"
        >
          <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full h-full sm:h-auto sm:max-h-[90vh] max-w-[1040px] bg-[#F8F8F6] border border-[#E4E4DF] sm:rounded-sm overflow-y-auto grid grid-cols-1 md:grid-cols-12 shadow-xl"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng chi tiết sản phẩm"
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-[#F8F8F6]/90 hover:bg-white border border-[#DCDCD6] text-[#141413] rounded-sm transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Left: Product Studio Portrait */}
            <div className="md:col-span-6 bg-[#EFEFED] min-h-[340px] md:min-h-[580px] relative overflow-hidden">
              <SafeImage
                src={product.image}
                alt={product.imageAlt}
                fallbackTitle={product.name}
                className={`w-full h-full object-cover ${product.imagePosition || 'object-top'}`}
              />
            </div>

            {/* Right: Contiguous Purchase Module */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                {/* Unboxed Metadata */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#52524E] pr-10">
                  <span>{product.genderLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{product.sku}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#234236] font-medium">
                    {product.inStock ? 'Còn hàng' : 'Tạm hết'}
                  </span>
                </div>

                <div className="space-y-2">
                  <h2
                    id="pdp-title"
                    className="font-display text-2xl sm:text-[28px] leading-tight font-medium text-[#141413]"
                  >
                    {product.name}
                  </h2>
                  <p className="text-xl font-semibold text-[#141413] font-mono-tabular">
                    {formatVnd(product.price)}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#454542]">
                  {product.description}
                </p>

                {/* Color Selector */}
                <div className="space-y-2.5 pt-2 border-t border-[#E4E4DF]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#52524E]">Màu sắc</span>
                    <span className="font-medium text-[#141413]">{activeColor.name}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {product.colors.map((color) => {
                      const active = color.id === activeColor.id;
                      return (
                        <motion.button
                          key={color.id}
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setSelectedColor(color)}
                          aria-label={`Chọn màu ${color.name}`}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium border rounded-sm transition-colors min-h-[40px] ${
                            active
                              ? 'border-[#141413] bg-white text-[#141413]'
                              : 'border-[#DCDCD6] bg-transparent text-[#52524E] hover:border-[#8C8C86]'
                          }`}
                        >
                          <span
                            style={{ backgroundColor: color.hex }}
                            className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{color.name}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Size Selector */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#52524E]">Kích cỡ ({product.genderLabel})</span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenSizeGuide();
                      }}
                      className="inline-flex items-center gap-1 font-medium text-[#141413] underline underline-offset-4 hover:opacity-75"
                    >
                      <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Bảng quy đổi size</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {product.sizes.map((size) => {
                      const active = size === selectedSize;
                      return (
                        <motion.button
                          key={size}
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => setSelectedSize(size)}
                          aria-label={`Chọn size ${size}`}
                          aria-pressed={active}
                          className={`h-11 text-sm font-medium border rounded-sm transition-colors ${
                            active
                              ? 'bg-[#141413] text-[#F8F8F6] border-[#141413]'
                              : 'bg-white text-[#141413] border-[#DCDCD6] hover:border-[#141413]'
                          }`}
                        >
                          {size}
                        </motion.button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-[#52524E] leading-relaxed">
                    {product.fitNote}
                  </p>
                </div>

                {/* Primary CTA & Wishlist Action */}
                <div className="flex items-stretch gap-3 pt-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.985 }}
                    onClick={handleAdd}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#141413] text-[#F8F8F6] hover:bg-[#2C2C2A] transition-colors rounded-sm min-h-[48px]"
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Đã thêm vào giỏ hàng</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                        <span>Thêm vào giỏ hàng</span>
                      </>
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={isSaved ? 'Bỏ lưu sản phẩm' : 'Lưu sản phẩm'}
                    aria-pressed={isSaved}
                    className="w-12 flex items-center justify-center border border-[#DCDCD6] bg-white hover:border-[#141413] text-[#141413] rounded-sm transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 ${isSaved ? 'fill-[#141413]' : ''}`}
                      aria-hidden="true"
                    />
                  </motion.button>
                </div>
              </div>

              {/* Fabric & Care Details */}
              <div className="pt-5 border-t border-[#E4E4DF] space-y-2 text-xs text-[#52524E]">
                <p>
                  <strong className="font-semibold text-[#141413]">Chất liệu: </strong>
                  {product.material}
                </p>
                <p>
                  <strong className="font-semibold text-[#141413]">Bảo quản: </strong>
                  {product.careNote}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
