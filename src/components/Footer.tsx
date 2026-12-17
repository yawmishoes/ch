import { Check, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';

interface FooterProps {
  categories: string[];
  onSelectCategory: (category: string) => void;
}

const CONTACT_PHONE = '0672284676';
const CONTACT_EMAIL = 'yawmishoes@gmail.com';

export function Footer({ categories, onSelectCategory }: FooterProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const visibleCategories = categories.filter((c) => c !== 'الكل').slice(0, 5);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_PHONE);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <footer className="border-t border-white/15 bg-[#111113] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <span className="font-latin text-xl font-extrabold tracking-tight text-white">
              Yawmi Shoes
            </span>
            <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">
              يومي شوز — متجر جزائري متخصص في الأحذية العصرية واليومية بخامات مريحة وأسعار
              واضحة، مع خدمة توصيل موثوقة لجميع الولايات الـ 58 والدفع عند الاستلام.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white">روابط سريعة</h3>
            <ul className="mt-3 space-y-2 text-xs text-[#A1A1AA]">
              <li>
                <a href="#top" className="transition-colors hover:text-white">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#catalog" className="transition-colors hover:text-white">
                  تصفح التشكيلة
                </a>
              </li>
              <li>
                <a href="#craft" className="transition-colors hover:text-white">
                  معايير الجودة
                </a>
              </li>
              <li>
                <a href="#delivery" className="transition-colors hover:text-white">
                  التوصيل والدفع عند الاستلام
                </a>
              </li>
            </ul>
          </div>

          {/* Shoe Categories */}
          <div>
            <h3 className="text-sm font-bold text-white">تصنيفات الأحذية</h3>
            <ul className="mt-3 space-y-2 text-xs text-[#A1A1AA]">
              {visibleCategories.map((category) => (
                <li key={category}>
                  <a
                    href="#catalog"
                    onClick={() => onSelectCategory(category)}
                    className="transition-colors hover:text-white"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Delivery & Contact */}
          <div>
            <h3 className="text-sm font-bold text-white">التواصل والتوصيل</h3>
            <ul className="mt-3 space-y-3 text-xs text-[#D4D4D8]">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#D9381E]" aria-hidden="true" />
                <span>توصيل لـ 58 ولاية (منزل / Stop Desk)</span>
              </li>
              <li className="flex flex-wrap items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#D9381E]" aria-hidden="true" />
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  dir="ltr"
                  className="font-latin text-sm font-bold tabular-nums text-white transition-colors hover:text-[#D9381E]"
                >
                  {CONTACT_PHONE}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    void handleCopyPhone();
                  }}
                  aria-label="نسخ رقم الهاتف"
                  className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/8 px-2 py-0.5 text-[11px] font-semibold text-white/90 transition-colors hover:bg-white/18"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                      <span>تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>نسخ</span>
                    </>
                  )}
                </button>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#D9381E]" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  dir="ltr"
                  className="font-latin text-xs font-semibold text-white transition-colors hover:text-[#D9381E]"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2 text-[#A1A1AA]">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#D9381E]" aria-hidden="true" />
                <span>
                  خدمة الزبائن:{' '}
                  <span dir="ltr" className="inline-block font-latin tabular-nums text-white/90">
                    09:00 - 20:00
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#A1A1AA] sm:flex-row">
          <p>
            © <span dir="ltr" className="inline-block font-latin tabular-nums">{new Date().getFullYear()}</span>{' '}
            Yawmi Shoes (يومي شوز). جميع الحقوق محفوظة.
          </p>
          <p>الدفع عند الاستلام · جميع الأسعار بالدينار الجزائري (DA)</p>
        </div>
      </div>
    </footer>
  );
}
