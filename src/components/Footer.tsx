import type { GenderFilter } from '../types/store';

interface FooterProps {
  onSelectGender: (gender: GenderFilter) => void;
  onScrollToSizeGuide: () => void;
}

export function Footer({
  onSelectGender,
  onScrollToSizeGuide,
}: FooterProps) {
  return (
    <footer className="bg-[#141413] text-[#E4E4DF] border-t border-[#2A2A28]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <p className="font-display text-xl font-semibold tracking-[0.06em] text-[#F8F8F6]">
            KHOẢNG
          </p>
          <p className="text-sm leading-relaxed text-[#B5B5AE] max-w-sm">
            Xưởng thiết kế thời trang tối giản dành cho nam, nữ và phom dáng unisex. Tôn vinh tỷ lệ kiến trúc, chất liệu tự nhiên và tính ứng dụng bền bỉ.
          </p>
        </div>

        <div className="md:col-span-3 space-y-3">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#F8F8F6]">
            Danh mục
          </p>
          <ul className="space-y-2 text-sm text-[#B5B5AE]">
            <li>
              <button
                type="button"
                onClick={() => onSelectGender('all')}
                className="hover:text-[#F8F8F6] transition-colors"
              >
                Toàn bộ thiết kế
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectGender('nam')}
                className="hover:text-[#F8F8F6] transition-colors"
              >
                Thời trang Nam
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectGender('nu')}
                className="hover:text-[#F8F8F6] transition-colors"
              >
                Thời trang Nữ
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectGender('unisex')}
                className="hover:text-[#F8F8F6] transition-colors"
              >
                Bộ sưu tập Unisex
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onScrollToSizeGuide}
                className="hover:text-[#F8F8F6] transition-colors"
              >
                Bảng quy đổi size
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#F8F8F6]">
            Cửa hàng trưng bày
          </p>
          <div className="space-y-3 text-sm text-[#B5B5AE] leading-relaxed">
            <p>
              <strong className="text-[#F8F8F6] font-medium block">Sài Gòn Studio</strong>
              42 Lý Tự Trọng, Phường Bến Nghé, Quận 1 · 09:30 – 21:30
            </p>
            <p>
              <strong className="text-[#F8F8F6] font-medium block">Hà Nội Studio</strong>
              18 Nhà Chung, Quận Hoàn Kiếm · 09:30 – 21:00
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#2A2A28]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9C9C95]">
          <p>© 2026 KHOẢNG Studio. Bảo lưu mọi quyền.</p>
          <p>Đổi trả trong 14 ngày · Giao hàng toàn quốc</p>
        </div>
      </div>
    </footer>
  );
}
