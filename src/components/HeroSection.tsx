import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { HERO_CAMPAIGN_IMAGE, PRODUCTS } from '../data/products';
import type { Product } from '../types/store';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onExploreCatalog: () => void;
  onOpenSizeGuide: () => void;
  onSelectProduct: (product: Product) => void;
}

interface HeroLook {
  id: string;
  indexLabel: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  productId: string;
}

const HERO_LOOKS: HeroLook[] = [
  {
    id: 'look-01',
    indexLabel: '01',
    title: 'Chiến dịch Thu – Đông',
    caption: 'Look 01 · Áo Blazer Wool-Blend & Set Raw Selvedge Unisex',
    image: HERO_CAMPAIGN_IMAGE,
    imageAlt:
      'Chiến dịch Thu-Đông KHOẢNG với hai người mẫu nam và nữ mặc blazer phom rộng và quần raw selvedge denim',
    imagePosition: 'object-center',
    productId: 'unisex-studio-denim-set',
  },
  {
    id: 'look-02',
    indexLabel: '02',
    title: 'Blazer Kiến Trúc',
    caption: 'Look 02 · Áo Blazer Phom Rộng Wool-Blend (Unisex)',
    image: PRODUCTS[0].image,
    imageAlt: PRODUCTS[0].imageAlt,
    imagePosition: 'object-top',
    productId: PRODUCTS[0].id,
  },
  {
    id: 'look-03',
    indexLabel: '03',
    title: 'Trench Dáng Lửng',
    caption: 'Look 03 · Áo Khoác Trench Dáng Lửng Cotton (Nữ)',
    image: PRODUCTS[2].image,
    imageAlt: PRODUCTS[2].imageAlt,
    imagePosition: 'object-top',
    productId: PRODUCTS[2].id,
  },
];

const MARQUEE_ITEMS = [
  'Cotton Twill Nhật 340gsm',
  'Len Merino Pha Thoáng Khí',
  'Phom Kiến Trúc Nam · Nữ · Unisex',
  'Raw Selvedge Denim 13oz',
  'Sài Gòn & Hà Nội Studio',
  'Đổi Size Miễn Phí 14 Ngày',
];

export function HeroSection({
  onExploreCatalog,
  onOpenSizeGuide,
  onSelectProduct,
}: HeroSectionProps) {
  const [activeLookIndex, setActiveLookIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle compositor-only parallax depth while scrolling past hero
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.0]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveLookIndex((prev) => (prev + 1) % HERO_LOOKS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeLook = HERO_LOOKS[activeLookIndex];

  const handleOpenLookProduct = () => {
    const matched = PRODUCTS.find((p) => p.id === activeLook.productId);
    if (matched) {
      onSelectProduct(matched);
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="border-b border-[#E4E4DF] bg-[#F8F8F6] overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Editorial Copy Column */}
        <div className="lg:col-span-5 px-5 sm:px-8 lg:pr-12 py-12 sm:py-16 lg:py-20 flex flex-col justify-between gap-10">
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs font-medium tracking-[0.14em] text-[#52524E]"
            >
              Bộ sưu tập Thu – Đông 2026 · Sài Gòn &amp; Hà Nội
            </motion.p>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.25rem,4vw,3.65rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#141413] text-balance"
            >
              Phom dáng kiến trúc cho mọi bản thể.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="text-[15px] sm:text-base leading-[1.65] text-[#454542] max-w-[44ch]"
            >
              Thiết kế quần áo nam, nữ và unisex cắt may tinh giản trên nền vải cotton twill Nhật, len merino pha và linen nguyên bản — mặc bền bỉ qua nhiều mùa.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2 flex flex-wrap items-center gap-6"
            >
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={onExploreCatalog}
                className="group inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium bg-[#141413] text-[#F8F8F6] hover:bg-[#2C2C2A] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Khám phá bộ sưu tập</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>

              <button
                type="button"
                onClick={onOpenSizeGuide}
                className="text-sm font-medium text-[#141413] underline underline-offset-4 decoration-[#141413]/40 hover:decoration-[#141413] transition-colors whitespace-nowrap shrink-0 py-2"
              >
                Tính size unisex của bạn
              </button>
            </motion.div>
          </div>

          {/* Quiet Unboxed Studio Policy Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.24 }}
            className="pt-8 border-t border-[#E4E4DF] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#52524E]"
          >
            <span>Miễn phí giao hàng từ 1.500.000₫</span>
            <span aria-hidden="true">·</span>
            <span>Đổi size miễn phí trong 14 ngày</span>
            <span aria-hidden="true">·</span>
            <span>Thanh toán COD hoặc chuyển khoản</span>
          </motion.div>
        </div>

        {/* Campaign Editorial Image Column with Parallax & Interactive Look Switcher */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="lg:col-span-7 relative bg-[#EFEFED] min-h-[360px] sm:min-h-[460px] lg:min-h-[580px] overflow-hidden"
        >
          <motion.div
            style={{ y: imageY, scale: imageScale }}
            className="absolute inset-0 will-change-transform"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLook.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <SafeImage
                  src={activeLook.image}
                  alt={activeLook.imageAlt}
                  fallbackTitle={activeLook.title}
                  className={`w-full h-full object-cover ${activeLook.imagePosition}`}
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Measured bottom scrim for legibility */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />

          {/* Interactive Look Switcher & Quick View Action */}
          <div className="absolute bottom-5 left-5 right-5 sm:left-8 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[#F8F8F6]">
            <div className="space-y-2.5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeLook.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="text-xs sm:text-sm font-medium tracking-wide"
                >
                  {activeLook.caption}
                </motion.p>
              </AnimatePresence>

              <div
                role="tablist"
                aria-label="Chuyển đổi ảnh chiến dịch"
                className="flex items-center gap-4"
              >
                {HERO_LOOKS.map((look, idx) => {
                  const isActive = idx === activeLookIndex;
                  return (
                    <button
                      key={look.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Xem ${look.title}`}
                      onClick={() => setActiveLookIndex(idx)}
                      className={`group flex items-center gap-2 py-1 text-xs font-mono-tabular transition-opacity whitespace-nowrap ${
                        isActive ? 'opacity-100 font-semibold' : 'opacity-65 hover:opacity-95'
                      }`}
                    >
                      <span>{look.indexLabel}</span>
                      <span
                        className={`block h-[1.5px] bg-[#F8F8F6] transition-all duration-300 ${
                          isActive ? 'w-7' : 'w-3 opacity-60'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpenLookProduct}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3.5 py-2 text-xs font-medium bg-[#F8F8F6]/95 text-[#141413] hover:bg-white rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
            >
              <span>Xem thiết kế này</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Material Marquee Strip */}
      <div
        aria-hidden="true"
        className="border-t border-[#E4E4DF] bg-[#EFEFED] py-3 overflow-hidden select-none"
      >
        <div className="animate-studio-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((text) => (
                <span
                  key={`${dup}-${text}`}
                  className="inline-flex items-center gap-6 px-6 text-xs tracking-[0.08em] text-[#52524E] whitespace-nowrap"
                >
                  <span>{text}</span>
                  <span className="text-[#A8A8A0]">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
