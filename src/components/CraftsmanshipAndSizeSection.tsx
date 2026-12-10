import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { UNISEX_SIZE_CHART } from '../data/products';
import type { FitPreference } from '../types/store';
import { recommendUnisexSize } from '../utils/storeLogic';

const PRINCIPLES = [
  {
    title: '01. Tỷ lệ phom Unisex cân bằng',
    body: 'Vai hạ vừa phải không gây nuốt dáng ở nữ giới, đồng thời giữ đủ khoảng thoáng ngực và tay áo cho nam giới.',
  },
  {
    title: '02. Vải nguyên bản định lượng cao',
    body: 'Cotton twill 340gsm từ Nhật Bản, denim raw selvedge 13oz và len merino pha giúp trang phục giữ nếp sắc nét sau nhiều năm mặc.',
  },
  {
    title: '03. Đổi size tại nhà trong 14 ngày',
    body: 'Hỗ trợ đổi kích cỡ hoặc màu sắc miễn phí hai chiều nếu phom áo chưa vừa vặn như mong muốn.',
  },
];

export function CraftsmanshipAndSizeSection() {
  const [heightCm, setHeightCm] = useState(168);
  const [weightKg, setWeightKg] = useState(60);
  const [fitPreference, setFitPreference] = useState<FitPreference>('regular');

  const recommendation = recommendUnisexSize(heightCm, weightKg, fitPreference);

  return (
    <section
      id="size-guide"
      aria-labelledby="craft-heading"
      className="py-16 sm:py-24 bg-[#EFEFED] border-t border-[#E4E4DF]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Craftsmanship Philosophy with Staggered Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 space-y-8"
        >
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-[0.12em] text-[#52524E]">
              Triết lý thiết kế &amp; Chất liệu
            </p>
            <h2
              id="craft-heading"
              className="font-display text-2xl sm:text-3xl leading-tight font-medium text-[#141413] text-balance"
            >
              Một đường cắt chuẩn mực, linh hoạt cho cả nam và nữ.
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.7] text-[#454542]">
              Thay vì chia tách rập khuôn theo giới tính, xưởng rập KHOẢNG hiệu chỉnh độ xuôi vai, vòng nách và độ rũ thân áo theo số đo trung bình người Việt để mỗi thiết kế đều đứng dáng tự nhiên trên nhiều vóc người khác nhau.
            </p>
          </div>

          <div className="space-y-6 pt-4 border-t border-[#DCDCD6]">
            {PRINCIPLES.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.36,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <h3 className="text-sm font-semibold text-[#141413] mb-1">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#52524E]">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Interactive Unisex Size Calculator & Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.44, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 bg-[#F8F8F6] border border-[#DCDCD6] rounded-sm p-6 sm:p-8 space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E4E4DF]">
            <div>
              <p className="text-xs font-medium tracking-[0.1em] text-[#52524E] mb-1">
                Công cụ tính nhanh
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-medium text-[#141413]">
                Gợi ý chọn size Unisex
              </h3>
            </div>

            <div className="inline-flex items-center p-1 bg-[#EFEFED] rounded-sm self-start sm:self-auto">
              {(
                [
                  { id: 'regular' as FitPreference, label: 'Mặc vừa vặn' },
                  { id: 'oversized' as FitPreference, label: 'Thích phom rộng' },
                ] as const
              ).map((opt) => {
                const active = fitPreference === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFitPreference(opt.id)}
                    aria-pressed={active}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                      active ? 'text-[#F8F8F6]' : 'text-[#52524E] hover:text-[#141413]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="fit-pref-indicator"
                        transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                        className="absolute inset-0 bg-[#141413] rounded-sm"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sliders & Live Animated Recommendation */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="size-height" className="font-medium text-[#141413]">
                    Chiều cao
                  </label>
                  <span className="font-mono-tabular font-semibold text-[#141413]">
                    {heightCm} cm
                  </span>
                </div>
                <input
                  id="size-height"
                  type="range"
                  min={148}
                  max={192}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full accent-[#141413] cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="size-weight" className="font-medium text-[#141413]">
                    Cân nặng
                  </label>
                  <span className="font-mono-tabular font-semibold text-[#141413]">
                    {weightKg} kg
                  </span>
                </div>
                <input
                  id="size-weight"
                  type="range"
                  min={40}
                  max={98}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full accent-[#141413] cursor-pointer"
                />
              </div>
            </div>

            <div className="md:col-span-5 p-5 bg-white border border-[#E4E4DF] rounded-sm space-y-2 overflow-hidden">
              <p className="text-xs text-[#52524E]">Kích cỡ đề xuất</p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={recommendation.size}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-2"
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      data-testid="recommended-size"
                      className="font-display text-4xl font-semibold text-[#141413]"
                    >
                      {recommendation.size}
                    </span>
                    <span className="text-xs text-[#52524E] font-mono-tabular">
                      Ngực {recommendation.chestCm}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#454542]">
                    {recommendation.advice}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Tabular Size Chart */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#DCDCD6] text-[#52524E]">
                  <th className="py-2.5 pr-4 font-medium">Size</th>
                  <th className="py-2.5 px-3 font-medium">Rộng ngực (cm)</th>
                  <th className="py-2.5 px-3 font-medium">Vai (cm)</th>
                  <th className="py-2.5 px-3 font-medium">Dài áo (cm)</th>
                  <th className="py-2.5 pl-3 font-medium">Tham khảo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E8E3] font-mono-tabular text-[#141413]">
                {UNISEX_SIZE_CHART.map((row) => {
                  const isHighlighted = row.size === recommendation.size;
                  return (
                    <tr
                      key={row.size}
                      className={`transition-colors duration-200 ${
                        isHighlighted ? 'bg-[#EFEFED] font-semibold' : ''
                      }`}
                    >
                      <td className="py-2.5 pr-4">{row.size}</td>
                      <td className="py-2.5 px-3">{row.chest}</td>
                      <td className="py-2.5 px-3">{row.shoulder}</td>
                      <td className="py-2.5 px-3">{row.length}</td>
                      <td className="py-2.5 pl-3 font-sans text-xs text-[#52524E]">
                        {row.height} · {row.weight}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
