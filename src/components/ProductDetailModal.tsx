import { Check, Minus, Plus, Ruler, ShoppingBag, X, Zap } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { Product } from '../types/store';
import { formatDinarCompact, getDiscountPercent } from '../utils/catalog';
import { ShoeImage } from './ShoeImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: number, color: string, quantity: number) => void;
  onOrderNow: (product: Product, size: number, color: string, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  onOrderNow,
}: ProductDetailModalProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [sizeError, setSizeError] = useState('');

  const availableSizes = useMemo(
    () => (product ? product.sizes.filter((s) => s >= 36 && s <= 44) : []),
    [product],
  );

  useEffect(() => {
    if (!product) return;
    setActiveImage(0);
    setSelectedSize(availableSizes[0] ?? null);
    setSelectedColor(product.colors[0] ?? 'أسود');
    setQuantity(1);
    setShowSizeGuide(false);
    setSizeError('');
  }, [product, availableSizes]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const gallery = product.images.length > 0 ? product.images : [product.image];
  const discount = getDiscountPercent(product.price, product.oldPrice);
  const outOfStock = availableSizes.length === 0;

  const handleConfirm = (openCheckout: boolean) => {
    if (!selectedSize) {
      setSizeError('يرجى اختيار المقاس أولاً');
      return;
    }
    setSizeError('');
    const color = selectedColor || product.colors[0] || 'أسود';
    if (openCheckout) {
      onOrderNow(product, selectedSize, color, quantity);
    } else {
      onAddToCart(product, selectedSize, color, quantity);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111113]/60 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق تفاصيل المنتج"
          className="absolute top-4 left-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111113]/12 bg-white text-[#111113] transition-colors hover:bg-[#F2F2F4]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid gap-6 p-4 sm:p-7 lg:grid-cols-12 lg:gap-8">
          {/* Gallery Column */}
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#F2F2F4]">
              <ShoeImage
                src={gallery[activeImage] || product.image}
                alt={`${product.name} - زاوية ${activeImage + 1}`}
                className="h-full w-full object-cover"
              />
            </div>

            {gallery.length > 1 && (
              <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`عرض الصورة رقم ${idx + 1}`}
                    className={`h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 bg-[#F2F2F4] transition-all ${
                      activeImage === idx
                        ? 'border-[#111113]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <ShoeImage
                      src={imgUrl}
                      alt={`${product.name} مصغرة ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Contiguous Purchase Module */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[#52525B]">
                <span>{product.category}</span>
                {product.badge && (
                  <>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#D9381E]">{product.badge}</span>
                  </>
                )}
              </p>

              <h2 id="pdp-title" className="mt-2 text-2xl font-bold leading-snug text-[#111113]">
                {product.name}
              </h2>

              <div className="mt-3 flex items-baseline gap-3">
                <span
                  dir="ltr"
                  className="inline-block font-latin text-2xl font-extrabold tabular-nums text-[#111113]"
                >
                  {formatDinarCompact(product.price)}
                </span>
                {product.oldPrice && (
                  <span
                    dir="ltr"
                    className="inline-block font-latin text-sm text-[#71717A] line-through tabular-nums"
                  >
                    {formatDinarCompact(product.oldPrice)}
                  </span>
                )}
                {discount && (
                  <span className="text-xs font-bold text-[#D9381E]">وفر {discount}%</span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
                {product.description || 'حذاء يومي بتصميم متقن وخامات عالية الجودة لضمان أقصى راحة.'}
              </p>

              {product.fitNote && (
                <p className="mt-3 rounded-lg bg-[#F2F2F4] px-3 py-2 text-xs font-semibold text-[#111113]">
                  الملاءمة: {product.fitNote}
                </p>
              )}

              {/* Color Selection */}
              <div className="mt-5">
                <span className="block text-xs font-bold text-[#111113]">
                  اللون المختار: <span className="font-semibold text-[#52525B]">{selectedColor}</span>
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.colors.map((color) => {
                    const active = selectedColor === color;
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#111113] bg-[#111113] text-white'
                            : 'border-[#111113]/15 bg-white text-[#111113] hover:border-[#111113]'
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span>{color}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mt-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#111113]">اختر المقاس (EU)</span>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#52525B] underline underline-offset-4 hover:text-[#111113]"
                  >
                    <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>دليل المقاسات</span>
                  </button>
                </div>

                {showSizeGuide && (
                  <div className="mt-2 rounded-lg border border-[#111113]/10 bg-[#FAFAFA] p-3 text-xs leading-relaxed text-[#52525B]">
                    <p className="font-bold text-[#111113]">
                      مرجع المقاسات التقريبي (<span dir="ltr" className="inline-block font-latin">36 - 44</span>):
                    </p>
                    <p className="mt-1 tabular-nums">
                      36 (<span dir="ltr" className="inline-block font-latin">22.8 cm</span>) ·{' '}
                      37 (<span dir="ltr" className="inline-block font-latin">23.5 cm</span>) ·{' '}
                      38 (<span dir="ltr" className="inline-block font-latin">24.0 cm</span>) ·{' '}
                      39 (<span dir="ltr" className="inline-block font-latin">24.5 cm</span>) ·{' '}
                      40 (<span dir="ltr" className="inline-block font-latin">25.2 cm</span>) ·{' '}
                      41 (<span dir="ltr" className="inline-block font-latin">26.0 cm</span>) ·{' '}
                      42 (<span dir="ltr" className="inline-block font-latin">26.7 cm</span>) ·{' '}
                      43 (<span dir="ltr" className="inline-block font-latin">27.5 cm</span>) ·{' '}
                      44 (<span dir="ltr" className="inline-block font-latin">28.2 cm</span>)
                    </p>
                  </div>
                )}

                {outOfStock ? (
                  <p className="mt-2 text-xs font-semibold text-[#D9381E]">
                    نفدت المقاسات مؤقتاً لهذا الموديل.
                  </p>
                ) : (
                  <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-5">
                    {availableSizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => {
                            setSelectedSize(size);
                            setSizeError('');
                          }}
                          className={`min-h-[40px] rounded-lg border font-latin text-sm font-bold tabular-nums transition-colors ${
                            active
                              ? 'border-[#111113] bg-[#111113] text-white'
                              : 'border-[#111113]/15 bg-white text-[#111113] hover:border-[#111113]'
                          }`}
                        >
                          <span dir="ltr">{size}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {sizeError && <p className="mt-1.5 text-xs font-semibold text-[#D9381E]">{sizeError}</p>}
              </div>
            </div>

            {/* Quantity + Order Now / Add to Cart CTAs */}
            <div className="mt-6 space-y-2.5 border-t border-[#111113]/10 pt-5">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-12 shrink-0 items-center rounded-lg border border-[#111113]/15 bg-[#FAFAFA]">
                  <button
                    type="button"
                    aria-label="إنقاص الكمية"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="inline-flex h-full w-10 items-center justify-center text-[#111113] hover:bg-[#F2F2F4]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span dir="ltr" className="w-8 text-center font-latin text-sm font-bold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="زيادة الكمية"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="inline-flex h-full w-10 items-center justify-center text-[#111113] hover:bg-[#F2F2F4]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={() => handleConfirm(true)}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#D9381E] px-4 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#B82D16] disabled:cursor-not-allowed disabled:bg-[#A1A1AA]"
                >
                  <Zap className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>إتمام الطلب الآن</span>
                </button>
              </div>

              <button
                type="button"
                disabled={outOfStock}
                onClick={() => handleConfirm(false)}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#111113] px-5 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#27272A] disabled:cursor-not-allowed disabled:bg-[#A1A1AA]"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>أضف إلى السلة</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
