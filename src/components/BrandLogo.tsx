import { useId, type ImgHTMLAttributes } from 'react';

interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
  tone?: 'dark' | 'light';
}

/**
 * مكوّن شعار متجر Yawmi Shoes (مضمّن مباشرة كـ SVG متجهي داخل الكود).
 * يعمل فوراً بعد التصدير بصيغة ZIP أو عند النشر على GitHub Pages تحت أي مسار فرعي مثل /ch/.
 *
 * لاستبدال الشعار بملف صورة خاص بك مستقبلاً:
 * 1. ضع ملف الصورة داخل المجلد: src/assets/images/my-logo.png
 * 2. استورده في أعلى الملف: import customLogoImg from '../assets/images/my-logo.png';
 * 3. عيّن الثابت أدناه: const CUSTOM_LOGO_IMAGE: string | null = customLogoImg;
 */
const CUSTOM_LOGO_IMAGE: string | null = null;

function CustomLogoImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  return <img {...props} />;
}

export function BrandLogo({
  className = '',
  showWordmark = true,
  tone = 'dark',
}: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const badgeBgId = `yawmiBadgeBg-${uid}`;
  const chromeRingId = `yawmiChromeRing-${uid}`;
  const yMarkId = `yawmiYMark-${uid}`;

  const textColor = tone === 'light' ? 'text-white' : 'text-[#111113]';
  const subColor = tone === 'light' ? 'text-white/70' : 'text-[#52525B]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#111113]/25 bg-[#09090B] shadow-xs sm:h-11 sm:w-11">
        {CUSTOM_LOGO_IMAGE ? (
          <CustomLogoImage
            src={CUSTOM_LOGO_IMAGE}
            alt="شعار Yawmi Shoes - يومي شوز"
            className="h-full w-full object-cover"
            loading="eager"
            decoding="async"
          />
        ) : (
          <svg
            viewBox="0 0 120 120"
            role="img"
            aria-label="شعار Yawmi Shoes - يومي شوز"
            className="h-full w-full"
          >
            <defs>
              <radialGradient id={badgeBgId} cx="50%" cy="38%" r="65%">
                <stop offset="0%" stopColor="#23252C" />
                <stop offset="65%" stopColor="#0E0F13" />
                <stop offset="100%" stopColor="#050507" />
              </radialGradient>
              <linearGradient id={chromeRingId} x1="15%" y1="10%" x2="88%" y2="90%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="45%" stopColor="#B4B8C2" />
                <stop offset="100%" stopColor="#F4F4F5" />
              </linearGradient>
              <linearGradient id={yMarkId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#C7CBD4" />
              </linearGradient>
            </defs>

            {/* خلفية الشعار الدائري */}
            <circle cx="60" cy="60" r="58" fill={`url(#${badgeBgId})`} />

            {/* حلقة معدنية مستوحاة من إطار الشعار */}
            <path
              d="M 18 76 A 47 47 0 1 1 99 88"
              fill="none"
              stroke={`url(#${chromeRingId})`}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M 24 94 Q 60 87 95 93"
              fill="none"
              stroke={`url(#${chromeRingId})`}
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.9"
            />

            {/* علامة Y العلوية المائلة */}
            <path
              d="M 38 24 L 54 24 L 59 34 L 74 23 L 83 23 L 61 42 L 45 48 L 52 38 Z"
              fill={`url(#${yMarkId})`}
            />

            {/* رسمة الحذاء الرياضي المتجهي */}
            <g transform="translate(0, 2)">
              {/* جسم الحذاء العلوي */}
              <path
                d="M 86 43 C 89 44 92 49 91 57 L 95 62 C 97 65 95 69 90 71 L 31 73 C 23 73 20 68 23 63 C 27 59 39 58 47 54 L 62 41 C 65 39 69 40 72 44 C 77 48 82 46 86 43 Z"
                fill="#16181E"
                stroke="#E4E4E7"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* تفاصيل الخطوط الجانبية */}
              <path
                d="M 48 63 C 58 61 69 57 78 49 C 72 58 64 64 52 66 Z"
                fill="#F4F4F5"
              />
              <path
                d="M 55 67 C 66 65 77 61 84 55"
                fill="none"
                stroke="#D4D4D8"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {/* النعل الأبيض المتدرج */}
              <path
                d="M 22 69 C 24 75 31 77 46 77 L 89 75 C 96 74 99 69 97 64 L 91 67 C 81 71 62 72 40 72 C 30 72 24 71 22 69 Z"
                fill="#F4F4F5"
              />
              {/* حزوز النعل */}
              <path
                d="M 35 76 L 38 72 M 52 76 L 54 72 M 70 75 L 71 71 M 85 74 L 84 70"
                stroke="#18181B"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </g>
          </svg>
        )}
      </span>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className={`font-latin text-lg font-extrabold tracking-tight sm:text-xl ${textColor}`}>
            Yawmi Shoes
          </span>
          <span className={`mt-0.5 text-[10px] font-semibold tracking-wide ${subColor}`}>
            يومي شوز
          </span>
        </span>
      )}
    </span>
  );
}
