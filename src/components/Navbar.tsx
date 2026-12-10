import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import type { GenderFilter } from '../types/store';

interface NavbarProps {
  activeGender: GenderFilter;
  cartCount: number;
  onSelectGender: (gender: GenderFilter) => void;
  onScrollToSizeGuide: () => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: Array<{ label: string; gender?: GenderFilter; action?: 'size' }> = [
  { label: 'Tất cả', gender: 'all' },
  { label: 'Nam', gender: 'nam' },
  { label: 'Nữ', gender: 'nu' },
  { label: 'Unisex', gender: 'unisex' },
  { label: 'Bảng size', action: 'size' },
];

export function Navbar({
  activeGender,
  cartCount,
  onSelectGender,
  onScrollToSizeGuide,
  onOpenCart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMobileMenuOpen(false);
    if (item.action === 'size') {
      onScrollToSizeGuide();
      return;
    }
    if (item.gender) {
      onSelectGender(item.gender);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F8F6]/90 backdrop-blur-md border-b border-[#E4E4DF]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-[60px] md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          onClick={() => setMobileMenuOpen(false)}
          className="font-display text-xl font-semibold tracking-[0.06em] text-[#141413] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-75"
        >
          KHOẢNG
        </a>

        {/* Zone 2: 5 concise single-line navigation links with shared-element underline */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52524E]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.gender !== undefined && activeGender === item.gender;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-[#141413]' : 'hover:text-[#141413]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#141413]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu toggle on small screens only) */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={onOpenCart}
            aria-label={`Mở giỏ hàng, hiện có ${cartCount} sản phẩm`}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium bg-[#141413] text-[#F8F8F6] hover:bg-[#2C2C2A] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Giỏ hàng</span>
            <motion.span
              key={cartCount}
              initial={{ scale: 1.25, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              data-testid="cart-count-badge"
              className="font-mono-tabular text-xs opacity-90 inline-block"
            >
              ({cartCount})
            </motion.span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng danh mục điều hướng' : 'Mở danh mục điều hướng'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#141413] border border-[#E4E4DF] bg-white rounded-sm"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll-linked reading progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScaleX }}
        className="h-[1.5px] bg-[#141413] origin-left w-full"
      />

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Điều hướng di động"
            className="md:hidden border-t border-[#E4E4DF] bg-[#F8F8F6] px-5 py-3 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.gender !== undefined && activeGender === item.gender;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-sm transition-colors ${
                    isActive
                      ? 'bg-[#141413] text-[#F8F8F6]'
                      : 'text-[#141413] hover:bg-[#EFEFED]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
