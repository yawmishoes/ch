import axAlmaniEchanceImg from '../assets/images/ax_almani_echance.jpeg';
import type { Product } from '../types/store';

export const FALLBACK_SHOE_IMAGE = axAlmaniEchanceImg;

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'ax-almani-echance-01',
    name: 'حذاء رياضي AX / ALMANI ECHANCE',
    price: 2900,
    category: 'سنيكرز يومي',
    sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
    colors: ['أبيض بأسود', 'أسود بذهبي', 'أسود بأبيض'],
    image: axAlmaniEchanceImg,
    images: [axAlmaniEchanceImg],
    description:
      'حذاء رياضي عصري بتصميم AX / ALMANI ECHANCE يجمع بين الخفة والثبات ونعل مبطن مريح للاستخدام اليومي والمشي، متوفر بثلاثة ألوان أنيقة ومقاسات من 36 إلى 44.',
    badge: 'الأكثر طلباً',
    fitNote: 'قالب قياسي مريح',
    active: true,
  },
];
