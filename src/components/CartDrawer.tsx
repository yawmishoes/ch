import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ALGERIA_WILAYAS, getDeliveryFee } from '../data/wilayas';
import { submitOrderToGoogleSheets } from '../services/googleSheetsOrder';
import type { CartItem, OrderFormValues, OrderReceipt } from '../types/store';
import { formatDinarCompact, formatOrderDate } from '../utils/catalog';
import {
  generateOrderId,
  normalizeAlgerianPhone,
  validateOrderForm,
  type OrderValidationErrors,
} from '../utils/validation';
import { ShoeImage } from './ShoeImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

const INITIAL_FORM: OrderFormValues = {
  fullName: '',
  phone: '',
  wilayaCode: '16',
  commune: '',
  deliveryType: 'home',
  notes: '',
};

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [form, setForm] = useState<OrderFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = items.length > 0 ? getDeliveryFee(form.wilayaCode, form.deliveryType) : 0;
  const grandTotal = subtotal + deliveryFee;
  const selectedWilaya = ALGERIA_WILAYAS.find((w) => w.code === form.wilayaCode);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const validationErrors = validateOrderForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const cleanPhone = normalizeAlgerianPhone(form.phone);
    const wilayaLabel = selectedWilaya
      ? `${selectedWilaya.code} - ${selectedWilaya.nameAr}`
      : form.wilayaCode;

    const draftReceipt: OrderReceipt = {
      orderId: generateOrderId(),
      createdAt: new Date().toISOString(),
      customerName: form.fullName.trim(),
      phone: cleanPhone,
      wilayaLabel,
      commune: form.commune.trim(),
      deliveryType: form.deliveryType,
      items: [...items],
      subtotal,
      deliveryFee,
      total: grandTotal,
      notes: form.notes.trim(),
      syncedToSheets: false,
    };

    const { synced } = await submitOrderToGoogleSheets(draftReceipt);
    setReceipt({ ...draftReceipt, syncedToSheets: synced });
    setSubmitting(false);
    onClearCart();
    setForm(INITIAL_FORM);
  };

  const handleStartNewShopping = () => {
    setReceipt(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111113]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="سلة المشتريات وإتمام الطلب"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#111113]/10 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#111113]" aria-hidden="true" />
            <h2 className="text-lg font-extrabold text-[#111113]">
              {receipt ? 'تأكيد الطلب' : 'سلة المشتريات'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق السلة"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#111113]/12 text-[#111113] hover:bg-[#F2F2F4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {receipt ? (
            <div data-testid="order-confirmation" className="space-y-5">
              <div className="rounded-xl border border-[#111113]/10 bg-[#FAFAFA] p-5">
                <div className="flex items-center gap-2.5 text-[#111113]">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-extrabold">تم استلام طلبك بنجاح</h3>
                    <p className="mt-0.5 text-xs text-[#52525B]">
                      رقم الطلب:{' '}
                      <span dir="ltr" className="inline-block font-latin font-bold text-[#111113]">
                        {receipt.orderId}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#52525B]">
                      التاريخ:{' '}
                      <span dir="ltr" className="inline-block font-latin tabular-nums text-[#111113]">
                        {formatOrderDate(receipt.createdAt)}
                      </span>
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                  شكراً لك يا <span className="font-bold text-[#111113]">{receipt.customerName}</span>
                  . سيتواصل معك فريق التوصيل قريباً على الرقم{' '}
                  <span className="font-latin font-bold tabular-nums text-[#111113]" dir="ltr">
                    {receipt.phone}
                  </span>{' '}
                  لتأكيد الشحن إلى {receipt.wilayaLabel}.
                </p>
              </div>

              <div className="space-y-2.5 rounded-xl border border-[#111113]/10 bg-white p-4 text-sm">
                <h4 className="font-bold text-[#111113]">ملخص الطلب</h4>
                {receipt.items.map((item) => (
                  <div key={item.key} className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#52525B]">
                      {item.name} (<span dir="ltr" className="inline-block font-latin tabular-nums">{item.size}</span> · {item.color}) ×{' '}
                      <span dir="ltr" className="inline-block font-latin tabular-nums">{item.quantity}</span>
                    </span>
                    <span dir="ltr" className="inline-block font-latin font-bold tabular-nums text-[#111113]">
                      {formatDinarCompact(item.price * item.quantity)}
                    </span>
                  </div>
                ))}

                <div className="border-t border-[#111113]/10 pt-2.5 text-xs text-[#52525B]">
                  <div className="flex justify-between">
                    <span>الولاية والعنوان</span>
                    <span className="font-semibold text-[#111113]">
                      {receipt.wilayaLabel} — {receipt.commune}
                    </span>
                  </div>
                  <div className="mt-1 flex justify-between">
                    <span>طريقة التوصيل</span>
                    <span className="font-semibold text-[#111113]">
                      {receipt.deliveryType === 'home' ? 'توصيل للمنزل' : 'مكتب التوصيل Stop Desk'}
                    </span>
                  </div>
                  <div className="mt-1 flex justify-between">
                    <span>التوصيل</span>
                    {receipt.deliveryFee === 0 ? (
                      <span className="font-bold text-emerald-700">
                        مجاني (<span dir="ltr" className="inline-block font-latin tabular-nums">0 DA</span>)
                      </span>
                    ) : (
                      <span dir="ltr" className="inline-block font-latin font-bold tabular-nums text-[#111113]">
                        {formatDinarCompact(receipt.deliveryFee)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#111113]/10 pt-2.5 text-base font-extrabold text-[#111113]">
                  <span>الإجمالي عند الاستلام</span>
                  <span dir="ltr" className="inline-block font-latin tabular-nums text-[#D9381E]">
                    {formatDinarCompact(receipt.total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartNewShopping}
                className="w-full rounded-lg bg-[#111113] py-3 text-sm font-bold text-white transition-colors hover:bg-[#D9381E]"
              >
                متابعة التصفح
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="h-10 w-10 text-[#A1A1AA]" aria-hidden="true" />
              <p className="mt-3 text-base font-bold text-[#111113]">سلة المشتريات فارغة</p>
              <p className="mt-1 text-sm text-[#52525B]">
                أضف الحذاء المناسب لك للبدء بإتمام الطلب عند الاستلام.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 rounded-lg bg-[#111113] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#D9381E]"
              >
                تصفح التشكيلة
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Cart Items */}
              <ul className="space-y-3" aria-label="المنتجات في السلة">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="flex gap-3 rounded-xl border border-[#111113]/10 bg-[#FAFAFA] p-3"
                  >
                    <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#F2F2F4]">
                      <ShoeImage
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-bold text-[#111113]">{item.name}</h3>
                          <p className="mt-0.5 text-xs text-[#52525B]">
                            المقاس: <span className="font-latin tabular-nums">{item.size}</span> ·{' '}
                            {item.color}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`حذف ${item.name}`}
                          className="rounded p-1 text-[#71717A] hover:bg-white hover:text-[#D9381E]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-md border border-[#111113]/12 bg-white">
                          <button
                            type="button"
                            aria-label={`إنقاص كمية ${item.name}`}
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="inline-flex h-7 w-7 items-center justify-center text-[#111113] hover:bg-[#F2F2F4]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center font-latin text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`زيادة كمية ${item.name}`}
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="inline-flex h-7 w-7 items-center justify-center text-[#111113] hover:bg-[#F2F2F4]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span dir="ltr" className="inline-block font-latin text-sm font-extrabold tabular-nums text-[#111113]">
                          {formatDinarCompact(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* COD Checkout Form */}
              <form id="cod-checkout-form" onSubmit={handleSubmit} className="space-y-4 border-t border-[#111113]/10 pt-5" noValidate>
                <h3 className="text-base font-extrabold text-[#111113]">معلومات التوصيل والدفع عند الاستلام</h3>

                <div>
                  <label htmlFor="order-fullname" className="block text-xs font-bold text-[#111113]">
                    الاسم الكامل *
                  </label>
                  <input
                    id="order-fullname"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="مثال: أمين بوسنة"
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#111113]/15 bg-white px-3 text-sm text-[#111113] focus:border-[#111113] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-semibold text-[#D9381E]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="order-phone" className="block text-xs font-bold text-[#111113]">
                    رقم الهاتف (05 / 06 / 07) *
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    inputMode="numeric"
                    dir="ltr"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: normalizeAlgerianPhone(e.target.value) })
                    }
                    placeholder="0550123456"
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#111113]/15 bg-white px-3 text-left font-latin text-sm tabular-nums text-[#111113] focus:border-[#111113] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-semibold text-[#D9381E]">{errors.phone}</p>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="order-wilaya" className="block text-xs font-bold text-[#111113]">
                      الولاية *
                    </label>
                    <select
                      id="order-wilaya"
                      value={form.wilayaCode}
                      onChange={(e) => setForm({ ...form, wilayaCode: e.target.value })}
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#111113]/15 bg-white px-3 text-sm text-[#111113] focus:border-[#111113] focus:outline-none"
                    >
                      {ALGERIA_WILAYAS.map((w) => (
                        <option key={w.code} value={w.code}>
                          {w.code} - {w.nameAr}
                        </option>
                      ))}
                    </select>
                    {errors.wilayaCode && (
                      <p className="mt-1 text-xs font-semibold text-[#D9381E]">
                        {errors.wilayaCode}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="order-commune" className="block text-xs font-bold text-[#111113]">
                      البلدية / العنوان *
                    </label>
                    <input
                      id="order-commune"
                      type="text"
                      required
                      value={form.commune}
                      onChange={(e) => setForm({ ...form, commune: e.target.value })}
                      placeholder="مثال: باب الزوار، حي ..."
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#111113]/15 bg-white px-3 text-sm text-[#111113] focus:border-[#111113] focus:outline-none"
                    />
                    {errors.commune && (
                      <p className="mt-1 text-xs font-semibold text-[#D9381E]">{errors.commune}</p>
                    )}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-bold text-[#111113]">نوع التوصيل</span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, deliveryType: 'home' })}
                      className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
                        form.deliveryType === 'home'
                          ? 'border-[#111113] bg-[#111113] text-white'
                          : 'border-[#111113]/15 bg-white text-[#111113]'
                      }`}
                    >
                      توصيل للمنزل (
                      <span dir="ltr" className="inline-block font-latin tabular-nums">
                        {formatDinarCompact(getDeliveryFee(form.wilayaCode, 'home'))}
                      </span>
                      )
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, deliveryType: 'stopdesk' })}
                      className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
                        form.deliveryType === 'stopdesk'
                          ? 'border-[#111113] bg-[#111113] text-white'
                          : 'border-[#111113]/15 bg-white text-[#111113]'
                      }`}
                    >
                      مكتب Stop Desk (مجاني ·{' '}
                      <span dir="ltr" className="inline-block font-latin tabular-nums">
                        {formatDinarCompact(getDeliveryFee(form.wilayaCode, 'stopdesk'))}
                      </span>
                      )
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="order-notes" className="block text-xs font-bold text-[#111113]">
                    ملاحظات إضافية (اختياري)
                  </label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="وقت الاتصال المفضل أو تعليمات التوصيل..."
                    className="mt-1.5 w-full rounded-lg border border-[#111113]/15 bg-white p-3 text-sm text-[#111113] focus:border-[#111113] focus:outline-none"
                  />
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Sticky Checkout Summary Footer */}
        {!receipt && items.length > 0 && (
          <div className="border-t border-[#111113]/10 bg-[#FAFAFA] px-5 py-4">
            <div className="space-y-1.5 text-xs text-[#52525B]">
              <div className="flex justify-between">
                <span>المجموع الفرعي</span>
                <span dir="ltr" className="inline-block font-latin font-bold tabular-nums text-[#111113]">
                  {formatDinarCompact(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>
                  رسوم التوصيل ({selectedWilaya?.nameAr} —{' '}
                  {form.deliveryType === 'stopdesk' ? 'مكتب Stop Desk' : 'للمنزل'})
                </span>
                {deliveryFee === 0 ? (
                  <span className="font-bold text-emerald-700">
                    مجاني (<span dir="ltr" className="inline-block font-latin tabular-nums">0 DA</span>)
                  </span>
                ) : (
                  <span dir="ltr" className="inline-block font-latin font-bold tabular-nums text-[#111113]">
                    {formatDinarCompact(deliveryFee)}
                  </span>
                )}
              </div>
              <div className="flex justify-between border-t border-[#111113]/10 pt-2 text-sm font-extrabold text-[#111113]">
                <span>المجموع الإجمالي</span>
                <span dir="ltr" className="inline-block font-latin text-base tabular-nums text-[#D9381E]">
                  {formatDinarCompact(grandTotal)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              form="cod-checkout-form"
              disabled={submitting}
              className="mt-3 flex h-12 w-full items-center justify-center rounded-lg bg-[#D9381E] px-5 text-sm font-bold text-white transition-colors hover:bg-[#B82D16] disabled:opacity-60"
            >
              {submitting ? 'جاري تسجيل الطلب...' : 'تأكيد الطلب — الدفع عند الاستلام'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
