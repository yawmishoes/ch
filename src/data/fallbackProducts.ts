import heroRunnerImg from '../assets/images/hero_yawmi_runner_1797530016564.jpg';
import chalkRunnerImg from '../assets/images/shoe_urban_runner_chalk_1797530018420.jpg';
import obsidianCourtImg from '../assets/images/shoe_obsidian_court_1797530018169.jpg';
import cobaltTrailImg from '../assets/images/shoe_cobalt_trail_1797530019276.jpg';
import sandSuedeImg from '../assets/images/shoe_sand_suede_1797530018943.jpg';
import angleDetailImg from '../assets/images/shoe_angle_detail_1797530018454.jpg';
import type { Product } from '../types/store';

export const HERO_FEATURED_IMAGE = heroRunnerImg;
export const FALLBACK_SHOE_IMAGE = chalkRunnerImg;

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'yw-001',
    name: 'يومي إيربن تشوك 01',
    price: 8900,
    oldPrice: 10500,
    category: 'سنيكرز يومي',
    sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
    colors: ['أبيض طباشيري', 'رمادي فاتح'],
    image: chalkRunnerImg,
    images: [chalkRunnerImg, angleDetailImg],
    description:
      'حذاء رياضي عملي للرجال والنساء يجمع بين النسيج المسامي والجلد المصقول مع نعل وسطي مريح للمشي والتنقل اليومي.',
    badge: 'الأكثر طلباً',
    fitNote: 'مقاس قياسي مريح',
    active: true,
  },
  {
    id: 'yw-002',
    name: 'يومي كورت أوبسيديان',
    price: 9400,
    category: 'كلاسيك كورت',
    sizes: [37, 38, 39, 40, 41, 42, 43, 44],
    colors: ['أسود مطفي', 'عسلي داكن'],
    image: obsidianCourtImg,
    images: [obsidianCourtImg, angleDetailImg],
    description:
      'حذاء يومي منخفض بجلد ناعم باللون الأسود المطفي ونعل مطاطي متين، مناسب للعمل والخرجات اليومية.',
    badge: 'جديد',
    fitNote: 'ينصح باختيار مقاسك المعتاد',
    active: true,
  },
  {
    id: 'yw-003',
    name: 'يومي ترايل سلايت X',
    price: 10800,
    oldPrice: 12200,
    category: 'جري ورياضة',
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: ['أزرق داكن', 'رمادي صخري'],
    image: cobaltTrailImg,
    images: [cobaltTrailImg, angleDetailImg],
    description:
      'حذاء رياضي متين بنسيج مقاوم للاهتراء ونعل خارجي مانع للانزلاق يمنح ثباتاً عالياً أثناء المشي والجري.',
    badge: 'خصم',
    fitNote: 'قالب داعم ومريح للقدم',
    active: true,
  },
  {
    id: 'yw-004',
    name: 'يومي ريترو سويد ستون',
    price: 8600,
    category: 'سنيكرز يومي',
    sizes: [36, 37, 38, 39, 40, 41, 42],
    colors: ['رمادي حجري', 'بيج'],
    image: sandSuedeImg,
    images: [sandSuedeImg, angleDetailImg],
    description:
      'تصميم عصري للنساء والرجال من جلد الشامواه الناعم بتدرجات الحجر الدافئ ونعل خفيف الوزن لراحة تدوم طوال اليوم.',
    badge: 'جديد',
    fitNote: 'قالب قياسي ومضبوط',
    active: true,
  },
  {
    id: 'yw-005',
    name: 'يومي أركتيكت 001',
    price: 11200,
    category: 'إصدار خاص',
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: ['فحمي', 'أبيض طباشيري', 'أحمر'],
    image: heroRunnerImg,
    images: [heroRunnerImg, angleDetailImg],
    description:
      'إصدار مميز بخطوط رياضية متناسقة وطبقات جلدية مبطنة توفر تهوية ممتازة ومرونة عالية في الحركة.',
    badge: 'إصدار محدود',
    fitNote: 'مقاس قياسي مريح',
    active: true,
  },
  {
    id: 'yw-006',
    name: 'يومي إيروفوم لو',
    price: 7900,
    oldPrice: 8900,
    category: 'كلاسيك كورت',
    sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
    colors: ['أبيض طباشيري', 'فحمي'],
    image: angleDetailImg,
    images: [angleDetailImg, chalkRunnerImg],
    description:
      'حذاء خفيف للرجال والنساء ببطانة كعب مزدوجة الكثافة وخياطة متقنة لضمان الثبات والراحة في المشي المستمر.',
    fitNote: 'مناسب للمشي الطويل',
    active: true,
  },
];
