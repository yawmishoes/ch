import heroCouplePoster1 from '../assets/images/hero_couple_walk_1_1797531496185.jpg';
import heroCouplePoster2 from '../assets/images/hero_couple_walk_2_1797531496973.jpg';
import defaultHeroWalkVideo from '../assets/videos/hero_walk.mp4';

/**
 * رابط الفيديو الخلفي لقسم الهيرو.
 * يمكنك تغييره عبر متغير البيئة VITE_HERO_VIDEO_URL أو تعديل القيمة هنا مباشرة.
 * في حال عدم التحديد أو تعذر التحميل، يتم تشغيل الفيديو المحلي الافتراضي وصورة الغلاف تلقائياً.
 */
export const HERO_VIDEO_URL: string =
  (import.meta.env.VITE_HERO_VIDEO_URL as string | undefined)?.trim() || defaultHeroWalkVideo;

export const HERO_VIDEO_FALLBACK_URL: string = defaultHeroWalkVideo;
export const HERO_POSTER_IMAGE: string = heroCouplePoster1;
export const HERO_SECONDARY_IMAGE: string = heroCouplePoster2;
