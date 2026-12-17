import { Eye, ShoppingBag } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Product } from '../types/store';
import { formatDinarCompact, getDiscountPercent } from '../utils/catalog';
import { ShoeImage } from './ShoeImage';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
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

export function ProductCard({ product, onSelect, onQuickAdd }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState<TiltState>(REST_TILT);
  const [allow3DTilt, setAllow3DTilt] = useState(false);
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setAllow3DTilt(!reducedMotion && finePointer);
  }, []);

  const hasSecondaryAngle = product.images.length > 1 && product.images[1] !== product.image;
  const displaySrc = hovered && hasSecondaryAngle ? product.images[1] : product.image;
  const discountPercent = getDiscountPercent(product.price, product.oldPrice);
  const outOfStock = product.sizes.length === 0;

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

    const rotateY = (px - 0.5) * 9;
    const rotateX = (0.5 - py) * 9;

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
      ? `perspective(960px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`
      : 'perspective(960px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';

  return (
    <article
      ref={cardRef}
      data-testid="product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: cardTransform }}
      className="glass-surface group relative flex flex-col overflow-hidden rounded-2xl transition-[transform,box-shadow] duration-200 ease-out will-change-transform hover:shadow-[0_24px_48px_-18px_rgba(17,17,19,0.28),inset_0_1px_0_rgba(255,255,255,0.95)]"
    >
      {/* انعكاس زجاجي ديناميكي خفيف */}
      {allow3DTilt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0) 60%)`,
          }}
        />
      )}

      {/* مساحة الصورة النظيفة بالكامل دون أي أزرار تغطي الحذاء */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/50 bg-[#E8EAEE]/70">
        <button
          type="button"
          onClick={() => onSelect(product)}
          aria-label={`عرض تفاصيل ${product.name}`}
          className="block h-full w-full text-start focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D9381E]"
        >
          <ShoeImage
            src={displaySrc}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        </button>

        {statusTag && (
          <span
            className={`pointer-events-none absolute top-3 right-3 z-20 rounded-md px-2.5 py-0.5 text-[11px] font-bold tracking-wide backdrop-blur-md ${
              outOfStock
                ? 'bg-[#111113]/90 text-white'
                : discountPercent
                  ? 'bg-[#D9381E]/95 text-white'
                  : 'border border-white/70 bg-white/85 text-[#111113]'
            }`}
          >
            {statusTag}
          </span>
        )}
      </div>

      {/* قسم المعلومات والأسعار وأزرار الطلب أسفل البطاقة */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-4">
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

          <h3 className="mt-1.5 text-base font-bold leading-snug text-[#111113]">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="text-start transition-colors hover:text-[#D9381E]"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1.5 text-xs text-[#3F3F46] tabular-nums">
            {outOfStock
              ? 'المقاسات غير متوفرة حالياً'
              : `المقاسات: ${product.sizes.join(' · ')}`}
          </p>
        </div>

        <div className="mt-4 border-t border-[#111113]/10 pt-3">
          <div className="flex items-baseline gap-2">
            <span
              dir="ltr"
              className="inline-block font-latin text-base font-bold tabular-nums text-[#111113]"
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

          {/* أزرار واضحة أسفل البطاقة دون تداخل مع الصورة */}
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              disabled={outOfStock}
              onClick={() => onQuickAdd(product)}
              aria-label={`إضافة إلى السلة ${product.name}`}
              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#111113] px-3 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#D9381E] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{outOfStock ? 'غير متوفر' : 'إضافة إلى السلة'}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelect(product)}
              aria-label={`تفاصيل ${product.name}`}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#111113]/15 bg-white/80 px-3 py-2 text-xs font-bold text-[#111113] whitespace-nowrap transition-colors hover:border-[#111113] hover:bg-white"
            >
              <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>التفاصيل</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
