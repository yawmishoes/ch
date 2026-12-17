import { Eye, ShoppingBag, Zap } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Product } from '../types/store';
import { formatDinarCompact, getDiscountPercent } from '../utils/catalog';
import { ShoeImage } from './ShoeImage';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product, size: number, color: string) => void;
  onQuickOrder: (product: Product, size: number, color: string) => void;
}

interface TiltState {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  active: boolean;
}

const REST_TILT: TiltState = {
  rotateX: 0,
  rotateY: 0,
  glareX: 50,
  glareY: 50,
  active: false,
};

export function ProductCard({ product, onSelect, onQuickAdd, onQuickOrder }: ProductCardProps) {
  const validSizes = useMemo(
    () => product.sizes.filter((size) => size >= 36 && size <= 44),
    [product.sizes],
  );
  const availableColors = useMemo(
    () => (product.colors.length > 0 ? product.colors : ['أبيض بأسود']),
    [product.colors],
  );

  const [selectedSize, setSelectedSize] = useState<number | null>(validSizes[0] ?? null);
  const [selectedColor, setSelectedColor] = useState<string>(availableColors[0]);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState<TiltState>(REST_TILT);
  const [allow3DTilt, setAllow3DTilt] = useState(false);
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setSelectedSize((prev) => (prev && validSizes.includes(prev) ? prev : validSizes[0] ?? null));
  }, [validSizes]);

  useEffect(() => {
    setSelectedColor((prev) => (availableColors.includes(prev) ? prev : availableColors[0]));
  }, [availableColors]);

  useEffect(() => {
    const updateTiltSupport = () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const finePointer = window.matchMedia('(pointer: fine)').matches;
      const largeScreen = window.innerWidth >= 1024;
      setAllow3DTilt(!reducedMotion && finePointer && largeScreen);
    };
    updateTiltSupport();
    window.addEventListener('resize', updateTiltSupport);
    return () => window.removeEventListener('resize', updateTiltSupport);
  }, []);

  const hasSecondaryAngle = product.images.length > 1 && product.images[1] !== product.image;
  const displaySrc = hovered && hasSecondaryAngle ? product.images[1] : product.image;
  const discountPercent = getDiscountPercent(product.price, product.oldPrice);
  const outOfStock = validSizes.length === 0;
  const activeSize = selectedSize ?? validSizes[0] ?? null;
  const activeColor = selectedColor || availableColors[0];

  const statusTag = outOfStock
    ? 'نفد المقاس'
    : discountPercent
      ? `خصم ${discountPercent}%`
      : product.badge;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!allow3DTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * 5.2;
    const rotateX = (0.5 - py) * 5.2;

    setTilt({
      rotateX,
      rotateY,
      glareX: Math.round(px * 100),
      glareY: Math.round(py * 100),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt(REST_TILT);
  };

  const cardTransform =
    allow3DTilt && tilt.active
      ? `perspective(1050px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) translate3d(0, -3px, 0)`
      : undefined;

  return (
    <article
      ref={cardRef}
      data-testid="product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={cardTransform ? { transform: cardTransform } : undefined}
      className="glass-surface group relative flex flex-col overflow-hidden rounded-2xl transition-[transform,box-shadow] duration-200 ease-out will-change-transform lg:hover:shadow-[0_22px_42px_-18px_rgba(17,17,19,0.25),inset_0_1px_0_rgba(255,255,255,0.95)]"
    >
      {allow3DTilt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 62%)`,
          }}
        />
      )}

      {/* مساحة الصورة نظيفة تماماً دون أي أزرار تغطي الحذاء */}
      <div className="relative aspect-square w-full overflow-hidden border-b border-white/55 bg-[#E8EAEE]/70 sm:aspect-[5/4]">
        <button
          type="button"
          onClick={() => onSelect(product)}
          aria-label={`عرض تفاصيل ${product.name}`}
          className="block h-full w-full text-start focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D9381E]"
        >
          <ShoeImage
            src={displaySrc}
            alt={product.name}
            className="h-full w-full object-cover object-center transition-transform duration-300 ease-out lg:group-hover:scale-[1.035]"
          />
        </button>

        {statusTag && (
          <span
            className={`pointer-events-none absolute top-3 right-3 z-20 rounded-md px-2.5 py-0.5 text-[11px] font-bold tracking-wide backdrop-blur-md ${
              outOfStock
                ? 'bg-[#111113]/90 text-white'
                : discountPercent
                  ? 'bg-[#D9381E]/95 text-white'
                  : 'border border-white/75 bg-white/88 text-[#111113]'
            }`}
          >
            {statusTag}
          </span>
        )}
      </div>

      {/* قسم المعلومات والألوان والمقاسات وأزرار الطلب أسفل البطاقة */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#3F3F46]">
            <span>{product.category}</span>
            {product.fitNote && (
              <>
                <span aria-hidden="true">·</span>
                <span className="truncate">{product.fitNote}</span>
              </>
            )}
          </div>

          <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#111113]">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="text-start transition-colors hover:text-[#D9381E]"
            >
              {product.name}
            </button>
          </h3>

          {/* اختيار اللون مباشرة من البطاقة */}
          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#52525B]">
              <span>اختر اللون:</span>
              <span className="font-bold text-[#111113]">{activeColor}</span>
            </div>
            <div
              className="mt-1.5 flex flex-wrap gap-1.5"
              role="group"
              aria-label={`ألوان ${product.name}`}
            >
              {availableColors.map((color) => {
                const isSelected = activeColor === color;
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    aria-pressed={isSelected}
                    className={`min-h-[32px] rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'border-[#111113] bg-[#111113] text-white'
                        : 'border-[#111113]/15 bg-white/80 text-[#111113] hover:border-[#111113] hover:bg-white'
                    }`}
                  >
                    {color}
                  </button>
                );
              })}
            </div>
          </div>

          {/* اختيار مباشر وواضح للمقاس على البطاقة (36–44) */}
          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#52525B]">
              <span>اختر المقاس:</span>
              {activeSize && (
                <span dir="ltr" className="inline-block font-latin font-bold text-[#111113] tabular-nums">
                  EU {activeSize}
                </span>
              )}
            </div>

            {outOfStock ? (
              <p className="mt-1.5 text-xs font-semibold text-[#D9381E]">
                المقاسات غير متوفرة حالياً
              </p>
            ) : (
              <div
                className="mt-1.5 flex flex-wrap gap-1 sm:gap-1.5"
                role="group"
                aria-label={`مقاسات ${product.name}`}
              >
                {validSizes.map((size) => {
                  const isSelected = activeSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={isSelected}
                      aria-label={`مقاس ${size}`}
                      className={`inline-flex h-8 min-w-[30px] items-center justify-center rounded-md border px-1.5 font-latin text-[11px] font-bold tabular-nums transition-colors sm:min-w-[33px] sm:px-2 sm:text-xs ${
                        isSelected
                          ? 'border-[#111113] bg-[#111113] text-white'
                          : 'border-[#111113]/15 bg-white/80 text-[#111113] hover:border-[#111113] hover:bg-white'
                      }`}
                    >
                      <span dir="ltr">{size}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 border-t border-[#111113]/10 pt-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2.5">
              <span
                dir="ltr"
                className="inline-block font-latin text-lg font-extrabold tabular-nums text-[#111113]"
              >
                {formatDinarCompact(product.price)}
              </span>
              {product.oldPrice && (
                <span
                  dir="ltr"
                  className="inline-block font-latin text-xs text-[#52525B] line-through tabular-nums"
                >
                  {formatDinarCompact(product.oldPrice)}
                </span>
              )}
            </div>
            <span className="text-[11px] font-semibold text-emerald-700">
              مكتب Stop Desk مجاني
            </span>
          </div>

          {/* أزرار واضحة وثابتة أسفل البطاقة دون تداخل مع الصورة */}
          <div className="mt-3 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={outOfStock || !activeSize}
                onClick={() => activeSize && onQuickOrder(product, activeSize, activeColor)}
                aria-label={`طلب سريع ${product.name}`}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#D9381E] px-2.5 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#B82D16] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>طلب سريع</span>
              </button>

              <button
                type="button"
                disabled={outOfStock || !activeSize}
                onClick={() => activeSize && onQuickAdd(product, activeSize, activeColor)}
                aria-label={`إضافة إلى السلة ${product.name}`}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#111113] px-2.5 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#27272A] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>إضافة إلى السلة</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onSelect(product)}
              aria-label={`تفاصيل ${product.name}`}
              className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#111113]/15 bg-white/85 px-3 py-1.5 text-xs font-bold text-[#111113] whitespace-nowrap transition-colors hover:border-[#111113] hover:bg-white"
            >
              <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>التفاصيل والألوان والصور</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
