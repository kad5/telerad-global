import {
  Clock,
  Award,
  TrendingUp,
  Server,
  Zap,
  SlidersHorizontal,
  LineChart,
  ArrowRight,
  ArrowLeft,
} from "lucide-react"
import type { TranslationSet } from "@/lib/translations"

interface ServicesProps {
  t: TranslationSet
  isRtl: boolean
}

const Arrow = ({ isRtl }: { isRtl: boolean }) =>
  isRtl ? (
    <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" />
  ) : (
    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
  )

export default function Services({ t, isRtl }: ServicesProps) {
  const features = [
    {
      icon: SlidersHorizontal,
      title: t.services.f1Title,
      desc: t.services.f1Desc,
      iconBg: "bg-blue-50 dark:bg-blue-950",
      iconColor: "text-blue-600 dark:text-blue-400",
    },
    {
      icon: Clock,
      title: t.services.f2Title,
      desc: t.services.f2Desc,
      iconBg: "bg-emerald-50 dark:bg-emerald-950",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      badge: isRtl ? "نشط" : "Live",
    },
    {
      icon: LineChart,
      title: t.services.f3Title,
      desc: t.services.f3Desc,
      iconBg: "bg-slate-100 dark:bg-slate-800",
      iconColor: "text-slate-600 dark:text-slate-400",
    },
    {
      icon: Award,
      title: t.services.f4Title,
      desc: t.services.f4Desc,
      iconBg: "bg-amber-50 dark:bg-amber-950",
      iconColor: "text-amber-600 dark:text-amber-400",
    },
    {
      icon: TrendingUp,
      title: t.services.f6Title,
      desc: t.services.f6Desc,
      iconBg: "bg-slate-100 dark:bg-slate-800",
      iconColor: "text-slate-600 dark:text-slate-400",
    },
    {
      icon: Server,
      title: t.services.f7Title,
      desc: t.services.f7Desc,
      iconBg: "bg-blue-50 dark:bg-blue-950",
      iconColor: "text-blue-600 dark:text-blue-400",
    },
  ]

  return (
    <section id="services" className="scroll-mt-18 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-2 text-[11px] font-bold tracking-widest text-brand-600 uppercase">
            {t.services.sectionTitle}
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {t.services.sectionSubtitle}
          </h2>
        </div>

        {/* Stats strip */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-900 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400/10">
              <Zap className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <span className="font-mono text-2xl leading-none font-black text-white sm:text-3xl">
                {t.services.f5Stat}
              </span>
              <p className="mt-0.5 text-[11px] tracking-wider text-slate-400 uppercase">
                {t.services.f5Title}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {[
              { val: "24/7", label: isRtl ? "متاحون دائماً" : "Always active" },
              { val: "0", label: isRtl ? "حد أدنى" : "Min. volume" },
              { val: "99.8%", label: isRtl ? "دقة التشخيص" : "Accuracy" },
            ].map(({ val, label }, i, arr) => (
              <div key={val} className="flex items-center gap-4">
                <div className="text-center">
                  <div className="font-mono text-lg font-black text-slate-100 sm:text-xl">
                    {val}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {label}
                  </div>
                </div>
                {i < arr.length - 1 && (
                  <div className="h-7 w-px bg-slate-800" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(
            ({ icon: Icon, title, desc, iconBg, iconColor, badge }) => (
              <div
                key={title}
                className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4"
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${iconBg} ${iconColor}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 text-sm leading-snug font-bold text-slate-900">
                    <span>{title}</span>
                    {badge && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                        {badge}
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {desc}
                  </p>
                </div>
              </div>
            )
          )}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-brand-500/20 transition-all hover:bg-brand-700"
          >
            <span>{t.services.cta}</span>
            <Arrow isRtl={isRtl} />
          </a>
        </div>
      </div>
    </section>
  )
}
