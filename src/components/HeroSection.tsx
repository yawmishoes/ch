import { ArrowLeft, ShieldCheck, Truck, Undo2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  HERO_POSTER_IMAGE,
  HERO_VIDEO_FALLBACK_URL,
  HERO_VIDEO_URL,
} from '../config/mediaConfig';

interface HeroSectionProps {
  onExploreNew: () => void;
}

export function HeroSection({ onExploreNew }: HeroSectionProps) {
  const [videoSrc, setVideoSrc] = useState(HERO_VIDEO_URL);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setVideoSrc(HERO_VIDEO_URL);
    setVideoFailed(false);
  }, []);

  const handleVideoError = () => {
    if (videoSrc !== HERO_VIDEO_FALLBACK_URL) {
      setVideoSrc(HERO_VIDEO_FALLBACK_URL);
    } else {
      setVideoFailed(true);
    }
  };

  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#18191D]">
      {/* فيديو خلفي متحرك لأحذية رياضية نسائية ورجالية مع صورة غلاف احتياطية */}
      <div className="absolute inset-0 -z-20 bg-[#18191D]">
        <img
          src={HERO_POSTER_IMAGE}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        />
        {!videoFailed && (
          <video
            key={videoSrc}
            src={videoSrc}
            poster={HERO_POSTER_IMAGE}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={handleVideoError}
            aria-label="فيديو استعراضي لحركة المشي بأحذية يومي شوز الرياضية للرجال والنساء"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}
      </div>

      {/* طبقة تظليل مدروسة لضمان وضوح النص العربي والأزرار */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-l from-[#111113]/90 via-[#111113]/72 to-[#111113]/48"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#111113]/85 via-transparent to-[#111113]/35"
      />

      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-white/90 sm:text-sm">
            <span>تشكيلة يومي شوز 2026</span>
            <span className="mx-2 text-white/45" aria-hidden="true">
              ·
            </span>
            <span>توصيل سريع والدفع عند الاستلام</span>
          </p>

          <h1 className="mt-4 text-[clamp(1.95rem,3.6vw,3.15rem)] font-bold leading-[1.42] tracking-normal text-white [text-wrap:balance]">
            أحذية رياضية للرجال والنساء، بتصميم يجمع الخفة والراحة اليومية
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-[17px]">
            اختَر حذاءك من تشكيلة{' '}
            <span className="font-latin font-semibold text-white">Yawmi Shoes</span> المخصصة
            للاستخدام اليومي والرياضي — خامات مريحة، مقاسات متكاملة من 36 إلى 44، وتوصيل مضمون
            إلى 58 ولاية مع المعاينة قبل الدفع.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#catalog"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#D9381E] px-6 py-3 text-sm font-bold text-white whitespace-nowrap shrink-0 shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#B82D16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>تصفح التشكيلة الآن</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#catalog"
              onClick={onExploreNew}
              className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-white/30 bg-white/12 px-5 py-3 text-sm font-bold text-white backdrop-blur-md whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white/22"
            >
              أحدث الموديلات
            </a>
          </div>

          <div className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-white/20 pt-5 text-sm">
            <div>
              <p className="text-base font-bold tabular-nums text-white sm:text-lg">58 ولاية</p>
              <p className="mt-1 text-xs text-white/80">توصيل للمنزل ومكاتب الاستلام</p>
            </div>
            <div>
              <p
                dir="ltr"
                className="inline-block font-latin text-base font-bold tabular-nums text-white sm:text-lg"
              >
                36 – 44
              </p>
              <p className="mt-1 text-xs text-white/80">مقاسات نسائية ورجالية</p>
            </div>
            <div>
              <p className="text-base font-bold text-white sm:text-lg">عند الاستلام</p>
              <p className="mt-1 text-xs text-white/80">ادفع نقداً بعد استلام طلبك</p>
            </div>
          </div>
        </div>

        {/* شريط الضمانات الزجاجي أسفل الهيرو */}
        <div className="mt-10 grid gap-4 rounded-2xl border border-white/20 bg-white/12 p-5 text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:grid-cols-3 sm:p-6">
          <div className="flex items-start gap-3">
            <Truck className="mt-0.5 h-5 w-5 shrink-0 text-white" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-white">شحن سريع ومكتب مجاني</h2>
              <p className="mt-1 text-xs leading-relaxed text-white/80">
                توصيل للمكتب مجاناً (0 DA) وللمنزل بـ 500 DA في جميع الولايات الـ 58.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-white" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-white">الدفع نقداً عند الاستلام</h2>
              <p className="mt-1 text-xs leading-relaxed text-white/80">
                لا حاجة لبطاقة بنكية — تأكد من المقاس واللون عند وصول الطلب ثم ادفع.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Undo2 className="mt-0.5 h-5 w-5 shrink-0 text-white" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-white">تبديل سهل للمقاس</h2>
              <p className="mt-1 text-xs leading-relaxed text-white/80">
                إمكانية استبدال المقاس خلال 48 ساعة في حال عدم ملاءمته لقدمك.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
