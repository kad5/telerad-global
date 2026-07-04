import type { TranslationSet } from "@/lib/translations"
import { MarqueeDemo } from "./Reviews-animation"

interface TestimonialsProps {
  t: TranslationSet
  lang: "ar" | "en"
}

export default function Testimonials({ t, lang }: TestimonialsProps) {
  return (
    <section
      id="testimonials"
      className="scroll-mt-18 border-b border-slate-100 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="mb-2 text-xs font-bold tracking-widest text-brand-600 uppercase">
            {t.testimonials.sectionTitle}
          </h2>
          <p className="text-2xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {t.testimonials.sectionSubtitle}
          </p>
        </div>
        <MarqueeDemo lang={lang} />
      </div>
    </section>
  )
}
