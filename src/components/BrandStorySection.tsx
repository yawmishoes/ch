import axAlmaniEchanceImg from '../assets/images/ax_almani_echance.jpeg';
import { ShoeImage } from './ShoeImage';

export function BrandStorySection() {
  return (
    <section id="craft" className="border-t border-white/50 py-14 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="glass-surface grid items-stretch gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12 lg:gap-12">
          <div className="overflow-hidden rounded-xl bg-[#F2F2F4] lg:col-span-5">
            <ShoeImage
              src={axAlmaniEchanceImg}
              alt="تفاصيل حذاء AX / ALMANI ECHANCE بالألوان المتوفرة في Yawmi Shoes"
              className="h-full min-h-[260px] w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold text-[#52525B]">معايير الجودة في يومي شوز</p>
              <h2 className="mt-2 text-2xl font-bold leading-snug text-[#111113] [text-wrap:balance] sm:text-3xl">
                تصميم مدروس للاستخدام اليومي، من الخياطة حتى باب منزلك
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#3F3F46] sm:text-base">
                في <span className="font-latin font-bold text-[#111113]">Yawmi Shoes</span> نختار
                الموديلات بناءً على راحة القالب وجودة التصنيع، مع عرض واضح للسعر والمقاسات
                المتاحة (
                <span dir="ltr" className="inline-block font-latin font-semibold tabular-nums text-[#111113]">
                  36 - 44
                </span>
                ) وتفاصيل الملاءمة حتى تختار حذاءك بثقة تامة.
              </p>
            </div>

            <div
              id="delivery"
              className="mt-10 grid gap-7 border-t border-[#111113]/10 pt-8 sm:grid-cols-3 sm:gap-8 lg:gap-10"
            >
              <div className="space-y-2 rounded-xl border border-white/60 bg-white/45 p-4">
                <p dir="ltr" className="inline-block font-latin text-xs font-bold text-[#D9381E]">
                  01
                </p>
                <h3 className="text-sm font-bold text-[#111113]">تأكيد سريع بالهاتف</h3>
                <p className="text-[13px] leading-relaxed text-[#52525B]">
                  نتحقق معك من المقاس واللون والعنوان قبل شحن الطلب لتفادي أي خطأ.
                </p>
              </div>
              <div className="space-y-2 rounded-xl border border-white/60 bg-white/45 p-4">
                <p dir="ltr" className="inline-block font-latin text-xs font-bold text-[#D9381E]">
                  02
                </p>
                <h3 className="text-sm font-bold text-[#111113]">مكتب مجاني أو منزل 500 دج</h3>
                <p className="text-[13px] leading-relaxed text-[#52525B]">
                  الاستلام من المكتب (Stop Desk) مجاني{' '}
                  <span dir="ltr" className="inline-block font-latin font-bold text-[#111113]">
                    0 DA
                  </span>
                  ، والتوصيل للمنزل بسعر ثابت{' '}
                  <span dir="ltr" className="inline-block font-latin font-bold text-[#111113]">
                    500 DA
                  </span>{' '}
                  لجميع الولايات.
                </p>
              </div>
              <div className="space-y-2 rounded-xl border border-white/60 bg-white/45 p-4">
                <p dir="ltr" className="inline-block font-latin text-xs font-bold text-[#D9381E]">
                  03
                </p>
                <h3 className="text-sm font-bold text-[#111113]">دفع آمن عند الاستلام</h3>
                <p className="text-[13px] leading-relaxed text-[#52525B]">
                  تعاين الحذاء وتدفع نقداً بالدينار الجزائري عند استلامه يداً بيد.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
