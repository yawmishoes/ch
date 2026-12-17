import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND_LOGO_URL } from '../config/mediaConfig';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onFilterBestSellers: () => void;
}

export function Header({ cartCount, onOpenCart, onFilterBestSellers }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-[#E5E7EB]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Logo & Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9381E]"
        >
          <span className="inline-flex h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#111113]/20 bg-[#09090B] shadow-xs sm:h-11 sm:w-11">
            <img
              src={BRAND_LOGO_URL}
              alt="شعار Yawmi Shoes - يومي شوز"
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
            />
          </span>
          <span className="font-latin text-lg font-extrabold tracking-tight text-[#111113] sm:text-xl">
            Yawmi Shoes
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#52525B]"
        >
          <a
            href="#catalog"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#111113] hover:underline hover:underline-offset-8"
          >
            التشكيلة
          </a>
          <a
            href="#catalog"
            onClick={onFilterBestSellers}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#111113] hover:underline hover:underline-offset-8"
          >
            الأكثر طلباً
          </a>
          <a
            href="#craft"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#111113] hover:underline hover:underline-offset-8"
          >
            عن يومي
          </a>
          <a
            href="#delivery"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#111113] hover:underline hover:underline-offset-8"
          >
            التوصيل والدفع
          </a>
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu trigger on small viewports) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`فتح سلة المشتريات، عدد العناصر ${cartCount}`}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#111113] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D9381E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9381E]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>السلة</span>
            <span
              data-testid="cart-count"
              className="tabular-nums text-xs font-bold text-white/90"
            >
              ({cartCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#111113]/12 text-[#111113] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="قائمة الهاتف"
          className="border-t border-[#111113]/8 bg-[#FAFAFA] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1 text-sm font-semibold text-[#111113]">
            <a
              href="#catalog"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md px-3 py-2.5 hover:bg-[#F2F2F4]"
            >
              التشكيلة
            </a>
            <a
              href="#catalog"
              onClick={() => {
                onFilterBestSellers();
                setMobileMenuOpen(false);
              }}
              className="rounded-md px-3 py-2.5 hover:bg-[#F2F2F4]"
            >
              الأكثر طلباً
            </a>
            <a
              href="#craft"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md px-3 py-2.5 hover:bg-[#F2F2F4]"
            >
              عن يومي
            </a>
            <a
              href="#delivery"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md px-3 py-2.5 hover:bg-[#F2F2F4]"
            >
              التوصيل والدفع
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
