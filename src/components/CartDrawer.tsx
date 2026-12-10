import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type {
  CartItem,
  CheckoutFormData,
  OrderRecord,
  PaymentMethod,
} from '../types/store';
import {
  calculateCartTotals,
  formatVnd,
  VALID_PROMO_CODE,
  validateCheckoutForm,
} from '../utils/storeLogic';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  lastOrder: OrderRecord | null;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (form: CheckoutFormData, promoCode: string) => OrderRecord;
  onResetLastOrder: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';

const INITIAL_FORM: CheckoutFormData = {
  fullName: '',
  phone: '',
  address: '',
  city: '',
  note: '',
  paymentMethod: 'cod',
};

export function CartDrawer({
  open,
  items,
  lastOrder,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onResetLastOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const totals = calculateCartTotals(items, appliedPromo);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open && step === 'confirmed') {
      setStep('cart');
    }
  }, [open, step]);

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    setAppliedPromo(promoInput.trim());
  };

  const handleClearPromo = () => {
    setPromoInput('');
    setAppliedPromo('');
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateCheckoutForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const order = onPlaceOrder(form, appliedPromo);
    setConfirmedOrder(order);
    setErrors({});
    setForm(INITIAL_FORM);
    setPromoInput('');
    setAppliedPromo('');
    setStep('confirmed');
  };

  const handleFieldChange = (
    field: keyof CheckoutFormData,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const activeOrderReceipt = confirmedOrder || lastOrder;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cart-drawer-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
        >
          <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[460px] h-full bg-[#F8F8F6] border-l border-[#DCDCD6] flex flex-col shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="px-6 py-4 border-b border-[#E4E4DF] flex items-center justify-between gap-4 bg-white">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    aria-label="Quay lại giỏ hàng"
                    className="p-1.5 -ml-1.5 text-[#141413] hover:bg-[#EFEFED] rounded-sm"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
                <h2
                  id="cart-drawer-title"
                  className="font-display text-lg font-medium text-[#141413]"
                >
                  {step === 'cart' && 'Giỏ hàng của bạn'}
                  {step === 'checkout' && 'Thông tin giao hàng'}
                  {step === 'confirmed' && 'Xác nhận đơn hàng'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng giỏ hàng"
                className="w-10 h-10 flex items-center justify-center text-[#141413] hover:bg-[#EFEFED] rounded-sm"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Drawer Body with Animated Step Transitions */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <AnimatePresence mode="wait">
                {step === 'confirmed' && activeOrderReceipt ? (
                  <motion.div
                    key="step-confirmed"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-6 py-4"
                    data-testid="order-confirmation"
                  >
                    <div className="space-y-3 pb-5 border-b border-[#E4E4DF]">
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#234236]">
                        <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                        <span>Đặt hàng thành công</span>
                      </div>
                      <h3 className="font-display text-2xl font-medium text-[#141413]">
                        Đơn hàng {activeOrderReceipt.orderNumber} đã được xác nhận
                      </h3>
                      <p className="text-sm text-[#52524E] leading-relaxed">
                        Đội ngũ KHOẢNG đang chuẩn bị đóng gói và sẽ gọi điện xác nhận trước khi giao trong vòng 24 giờ.
                      </p>
                    </div>

                    <div className="bg-white border border-[#E4E4DF] rounded-sm p-4 space-y-2 text-xs sm:text-sm">
                      <p className="font-semibold text-[#141413]">Thông tin người nhận</p>
                      <p className="text-[#454542]">{activeOrderReceipt.customerName}</p>
                      <p className="text-[#454542] font-mono-tabular">
                        {activeOrderReceipt.phone}
                      </p>
                      <p className="text-[#454542]">
                        {activeOrderReceipt.address}, {activeOrderReceipt.city}
                      </p>
                      <p className="text-[#52524E] pt-1">
                        Thanh toán:{' '}
                        <strong className="text-[#141413] font-medium">
                          {activeOrderReceipt.paymentMethod === 'cod'
                            ? 'Thanh toán khi nhận hàng (COD)'
                            : 'Chuyển khoản ngân hàng'}
                        </strong>
                      </p>
                    </div>

                    <div className="space-y-3">
                      <p className="text-xs font-semibold text-[#141413]">
                        Sản phẩm đã đặt (
                        {activeOrderReceipt.items.reduce((s, i) => s + i.quantity, 0)})
                      </p>
                      <ul className="divide-y divide-[#E4E4DF] border-t border-b border-[#E4E4DF]">
                        {activeOrderReceipt.items.map((item) => (
                          <li
                            key={item.key}
                            className="py-3 flex items-center justify-between gap-3 text-xs sm:text-sm"
                          >
                            <div className="min-w-0">
                              <p className="font-medium text-[#141413] truncate">
                                {item.name}
                              </p>
                              <p className="text-xs text-[#52524E]">
                                {item.colorName} · Size {item.size} · SL {item.quantity}
                              </p>
                            </div>
                            <span className="font-mono-tabular font-medium text-[#141413] shrink-0">
                              {formatVnd(item.price * item.quantity)}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex items-center justify-between text-base font-semibold text-[#141413] pt-2">
                        <span>Tổng thanh toán</span>
                        <span className="font-mono-tabular">
                          {formatVnd(activeOrderReceipt.totals.total)}
                        </span>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.985 }}
                      onClick={() => {
                        onResetLastOrder();
                        setStep('cart');
                        onClose();
                      }}
                      className="w-full py-3.5 px-5 text-sm font-medium bg-[#141413] text-[#F8F8F6] hover:bg-[#2C2C2A] transition-colors rounded-sm"
                    >
                      Tiếp tục mua sắm
                    </motion.button>
                  </motion.div>
                ) : step === 'cart' ? (
                  <motion.div
                    key="step-cart"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {items.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
                        <ShoppingBag
                          className="w-9 h-9 text-[#8C8C86] stroke-[1.25]"
                          aria-hidden="true"
                        />
                        <div className="space-y-1.5">
                          <p className="font-display text-xl text-[#141413]">
                            Giỏ hàng đang trống
                          </p>
                          <p className="text-sm text-[#52524E] max-w-xs">
                            Khám phá các thiết kế nam, nữ và unisex mới nhất từ bộ sưu tập Thu – Đông 2026.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={onClose}
                          className="px-5 py-2.5 text-sm font-medium bg-[#141413] text-[#F8F8F6] hover:bg-[#2C2C2A] rounded-sm"
                        >
                          Xem sản phẩm
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {/* Free Shipping Progress */}
                        <div className="p-3.5 bg-white border border-[#E4E4DF] rounded-sm space-y-2">
                          <p className="text-xs text-[#454542]">
                            {totals.remainingForFreeShipping === 0 ? (
                              <span className="font-medium text-[#234236]">
                                Đơn hàng đã đủ điều kiện miễn phí giao hàng toàn quốc.
                              </span>
                            ) : (
                              <>
                                Mua thêm{' '}
                                <strong className="font-mono-tabular font-semibold text-[#141413]">
                                  {formatVnd(totals.remainingForFreeShipping)}
                                </strong>{' '}
                                để được miễn phí vận chuyển.
                              </>
                            )}
                          </p>
                          <div className="h-1.5 w-full bg-[#EFEFED] overflow-hidden rounded-full">
                            <motion.div
                              className="h-full bg-[#141413] origin-left"
                              initial={false}
                              animate={{
                                scaleX: Math.min(
                                  1,
                                  Math.max(
                                    0,
                                    (totals.subtotal - totals.discount) /
                                      totals.freeShippingThreshold
                                  )
                                ),
                              }}
                              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            />
                          </div>
                        </div>

                        {/* Itemized Cart List */}
                        <ul className="divide-y divide-[#E4E4DF]">
                          <AnimatePresence initial={false}>
                            {items.map((item) => (
                              <motion.li
                                key={item.key}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: 24 }}
                                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                                className="py-4 flex gap-4"
                              >
                                <div className="w-20 h-24 bg-[#EFEFED] shrink-0 overflow-hidden">
                                  <SafeImage
                                    src={item.image}
                                    alt={item.name}
                                    fallbackTitle={item.name}
                                    className="w-full h-full object-cover object-top"
                                  />
                                </div>

                                <div className="flex-1 min-w-0 flex flex-col justify-between">
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                      <p className="text-sm font-semibold text-[#141413] leading-snug">
                                        {item.name}
                                      </p>
                                      <p className="text-xs text-[#52524E] mt-0.5">
                                        {item.genderLabel} · {item.colorName} · Size {item.size}
                                      </p>
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => onRemoveItem(item.key)}
                                      aria-label={`Xóa ${item.name} size ${item.size} khỏi giỏ hàng`}
                                      className="p-1.5 text-[#6B6B66] hover:text-[#141413] transition-colors shrink-0"
                                    >
                                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                                    </button>
                                  </div>

                                  <div className="flex items-center justify-between gap-3 pt-3">
                                    <div className="inline-flex items-center border border-[#DCDCD6] bg-white rounded-sm">
                                      <button
                                        type="button"
                                        onClick={() => onUpdateQty(item.key, -1)}
                                        aria-label={`Giảm số lượng ${item.name} size ${item.size}`}
                                        className="w-8 h-8 flex items-center justify-center text-[#141413] hover:bg-[#EFEFED]"
                                      >
                                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                                      </button>
                                      <span
                                        data-testid={`qty-${item.key}`}
                                        className="w-8 text-center text-xs font-mono-tabular font-medium text-[#141413]"
                                      >
                                        {item.quantity}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => onUpdateQty(item.key, 1)}
                                        aria-label={`Tăng số lượng ${item.name} size ${item.size}`}
                                        className="w-8 h-8 flex items-center justify-center text-[#141413] hover:bg-[#EFEFED]"
                                      >
                                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                      </button>
                                    </div>

                                    <p className="text-sm font-semibold font-mono-tabular text-[#141413]">
                                      {formatVnd(item.price * item.quantity)}
                                    </p>
                                  </div>
                                </div>
                              </motion.li>
                            ))}
                          </AnimatePresence>
                        </ul>

                        {/* Promo Code Input */}
                        <form
                          onSubmit={handleApplyPromo}
                          className="pt-4 border-t border-[#E4E4DF] space-y-2"
                        >
                          <label
                            htmlFor="promo-code-input"
                            className="flex items-center gap-1.5 text-xs font-medium text-[#141413]"
                          >
                            <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Mã ưu đãi (nhập {VALID_PROMO_CODE} để giảm 10%)</span>
                          </label>
                          <div className="flex gap-2">
                            <input
                              id="promo-code-input"
                              type="text"
                              value={promoInput}
                              onChange={(e) => setPromoInput(e.target.value)}
                              placeholder="Nhập mã ưu đãi..."
                              className="flex-1 h-10 px-3 text-sm bg-white border border-[#DCDCD6] rounded-sm text-[#141413] uppercase placeholder:normal-case"
                            />
                            <button
                              type="submit"
                              className="px-4 h-10 text-xs font-medium bg-white border border-[#141413] text-[#141413] hover:bg-[#141413] hover:text-[#F8F8F6] transition-colors rounded-sm whitespace-nowrap"
                            >
                              Áp dụng
                            </button>
                          </div>
                          {totals.appliedPromoCode && (
                            <div className="flex items-center justify-between text-xs text-[#234236] font-medium">
                              <span>Đã áp dụng mã {totals.appliedPromoCode} (-10%)</span>
                              <button
                                type="button"
                                onClick={handleClearPromo}
                                className="underline text-[#52524E] hover:text-[#141413]"
                              >
                                Gỡ mã
                              </button>
                            </div>
                          )}
                          {totals.promoError && (
                            <p role="alert" className="text-xs text-[#991B1B]">
                              {totals.promoError}
                            </p>
                          )}
                        </form>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.form
                    key="step-checkout"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 14 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    id="checkout-form"
                    onSubmit={handleCheckoutSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-name"
                        className="block text-xs font-medium text-[#141413]"
                      >
                        Họ và tên người nhận *
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        placeholder="Ví dụ: Nguyễn Minh Anh"
                        aria-invalid={Boolean(errors.fullName)}
                        className="w-full h-11 px-3 text-sm bg-white border border-[#DCDCD6] rounded-sm text-[#141413]"
                      />
                      {errors.fullName && (
                        <p role="alert" className="text-xs text-[#991B1B]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-phone"
                        className="block text-xs font-medium text-[#141413]"
                      >
                        Số điện thoại *
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder="0901234567"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full h-11 px-3 text-sm bg-white border border-[#DCDCD6] rounded-sm text-[#141413] font-mono-tabular"
                      />
                      {errors.phone && (
                        <p role="alert" className="text-xs text-[#991B1B]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-address"
                        className="block text-xs font-medium text-[#141413]"
                      >
                        Địa chỉ giao hàng *
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        value={form.address}
                        onChange={(e) => handleFieldChange('address', e.target.value)}
                        placeholder="Số nhà, tên đường, phường/xã"
                        aria-invalid={Boolean(errors.address)}
                        className="w-full h-11 px-3 text-sm bg-white border border-[#DCDCD6] rounded-sm text-[#141413]"
                      />
                      {errors.address && (
                        <p role="alert" className="text-xs text-[#991B1B]">
                          {errors.address}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-city"
                        className="block text-xs font-medium text-[#141413]"
                      >
                        Tỉnh / Thành phố *
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        value={form.city}
                        onChange={(e) => handleFieldChange('city', e.target.value)}
                        placeholder="TP. Hồ Chí Minh / Hà Nội / Đà Nẵng..."
                        aria-invalid={Boolean(errors.city)}
                        className="w-full h-11 px-3 text-sm bg-white border border-[#DCDCD6] rounded-sm text-[#141413]"
                      />
                      {errors.city && (
                        <p role="alert" className="text-xs text-[#991B1B]">
                          {errors.city}
                        </p>
                      )}
                    </div>

                    <fieldset className="space-y-2 pt-2">
                      <legend className="text-xs font-medium text-[#141413] mb-1">
                        Phương thức thanh toán
                      </legend>
                      {(
                        [
                          {
                            id: 'cod' as PaymentMethod,
                            title: 'Thanh toán khi nhận hàng (COD)',
                            desc: 'Kiểm tra hàng và thanh toán trực tiếp cho nhân viên giao nhận.',
                          },
                          {
                            id: 'bank' as PaymentMethod,
                            title: 'Chuyển khoản ngân hàng (VietQR)',
                            desc: 'Xác nhận tự động, ưu tiên xuất kho nhanh trong ngày.',
                          },
                        ] as const
                      ).map((option) => (
                        <label
                          key={option.id}
                          className={`flex items-start gap-3 p-3.5 border rounded-sm cursor-pointer transition-colors ${
                            form.paymentMethod === option.id
                              ? 'border-[#141413] bg-white'
                              : 'border-[#DCDCD6] bg-transparent'
                          }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={option.id}
                            checked={form.paymentMethod === option.id}
                            onChange={() =>
                              handleFieldChange('paymentMethod', option.id)
                            }
                            className="mt-1 accent-[#141413]"
                          />
                          <span className="text-xs leading-relaxed">
                            <strong className="block text-sm font-medium text-[#141413]">
                              {option.title}
                            </strong>
                            <span className="text-[#52524E]">{option.desc}</span>
                          </span>
                        </label>
                      ))}
                    </fieldset>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-note"
                        className="block text-xs font-medium text-[#141413]"
                      >
                        Ghi chú đơn hàng (không bắt buộc)
                      </label>
                      <textarea
                        id="checkout-note"
                        rows={2}
                        value={form.note}
                        onChange={(e) => handleFieldChange('note', e.target.value)}
                        placeholder="Ví dụ: Giao giờ hành chính, gọi trước 15 phút"
                        className="w-full p-3 text-sm bg-white border border-[#DCDCD6] rounded-sm text-[#141413] resize-none"
                      />
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Drawer Footer Totals & Action */}
            {step !== 'confirmed' && items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#E4E4DF] bg-white space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-[#52524E]">
                    <span>Tạm tính</span>
                    <span className="font-mono-tabular text-[#141413]">
                      {formatVnd(totals.subtotal)}
                    </span>
                  </div>
                  {totals.discount > 0 && (
                    <div className="flex items-center justify-between text-[#234236]">
                      <span>Ưu đãi ({totals.appliedPromoCode})</span>
                      <span className="font-mono-tabular">
                        -{formatVnd(totals.discount)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-[#52524E]">
                    <span>Phí vận chuyển</span>
                    <span className="font-mono-tabular text-[#141413]">
                      {totals.shipping === 0 ? 'Miễn phí' : formatVnd(totals.shipping)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-base font-semibold text-[#141413] pt-2.5 border-t border-[#E4E4DF]">
                    <span>Tổng cộng</span>
                    <span data-testid="cart-total" className="font-mono-tabular">
                      {formatVnd(totals.total)}
                    </span>
                  </div>
                </div>

                {step === 'cart' ? (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.985 }}
                    onClick={() => setStep('checkout')}
                    className="w-full py-3.5 px-5 text-sm font-medium bg-[#141413] text-[#F8F8F6] hover:bg-[#2C2C2A] transition-colors rounded-sm min-h-[46px]"
                  >
                    Tiến hành đặt hàng
                  </motion.button>
                ) : (
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.985 }}
                    form="checkout-form"
                    className="w-full py-3.5 px-5 text-sm font-medium bg-[#141413] text-[#F8F8F6] hover:bg-[#2C2C2A] transition-colors rounded-sm min-h-[46px]"
                  >
                    Xác nhận đặt hàng · {formatVnd(totals.total)}
                  </motion.button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
