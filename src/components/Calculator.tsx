import { useState } from "react"
import { Calculator as CalculatorIcon, MessageSquare } from "lucide-react"
import type { TranslationSet } from "@/lib/translations"
import { buildWhatsAppLink } from "@/lib/whatsapp"

interface CalculatorProps {
  t: TranslationSet
  isRtl: boolean
}

const CIRC = 2 * Math.PI * 72 // circumference at r=72

export default function Calculator({ t, isRtl }: CalculatorProps) {
  const [hours, setHours] = useState(10)
  const [volume, setVolume] = useState(40)

  const anchor = Math.max(0, Math.min(95, (1 - 8 / hours) * 100))
  const anchorEnd = anchor > 16 ? anchor : 10 + hours * 0.8
  const savePct = anchorEnd + volume / 8

  const volPct = Math.max(8, (25 - hours) * 3)

  const sDash = (savePct / 100) * CIRC
  const vDash = (volPct / 100) * CIRC
  const offset = -(CIRC / 4) // start arcs at 12 o'clock

  const calculatorWhatsAppLink = buildWhatsAppLink(
    isRtl
      ? `مرحباً، قمت باستخدام حاسبة التوفير لمركزنا بحجم فحوصات شهري يبلغ ${volume} فحص. أود الحصول على باقة أسعار مخصصة لمركزنا.`
      : `Hello, I used the savings calculator for our center with a monthly volume of ${volume} scans. I would like to get a custom pricing package.`
  )

  return (
    <section
      id="calculator"
      className="relative scroll-mt-12 overflow-hidden border-b border-brand-950 bg-slate-900 py-16 text-white sm:py-20"
    >
      {/* Abstract grids for tech feeling */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-5"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="text-brand-400 mb-2 inline-flex items-center gap-1.5 rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1 text-xs font-bold uppercase">
            <CalculatorIcon className="h-3.5 w-3.5" />
            <span>{t.nav.calculator}</span>
          </div>
          <h2 className="text-2.5xl sm:text-3.5xl font-extrabold tracking-tight">
            {t.calculator.sectionTitle}
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            {t.calculator.sectionSubtitle}
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-12">
          {/* Input Controls */}
          <div className="bg-slate-850 space-y-6 rounded-2xl border border-slate-700 p-6 sm:p-8 lg:col-span-6">
            {/* Slider Input for volume */}
            <p className="pb-4 text-center">
              {isRtl
                ? "إختر معايير العمل الحالية لديك لحساب التوفير"
                : "Use the sliders below to calculate your potential gains"}
            </p>
            <div>
              <div className="grid gap-4">
                <div>
                  <div className="mb-2 flex items-baseline justify-between">
                    <label className="text-sm text-slate-300">
                      {t.calculator.hoursLabel}
                    </label>
                    <span className="font-mono text-sm font-bold text-slate-300">
                      {hours}
                      {isRtl ? " ساعة" : hours === 1 ? " hr" : " hrs"}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={24}
                    step={1}
                    value={hours}
                    onChange={(e) => setHours(+e.target.value)}
                    className="w-full cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                    <span>{isRtl ? "١ ساعة" : "1 hr"}</span>
                    <span>{isRtl ? "٢٤ ساعة" : "24 hrs"}</span>
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-baseline justify-between">
                    <label className="text-sm text-slate-300">
                      {t.calculator.volumeLabel}
                    </label>
                    <span className="font-mono text-sm font-bold text-slate-300">
                      {volume} {isRtl ? "حالة / يوم" : "studies / day"}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={100}
                    step={5}
                    value={volume}
                    onChange={(e) => setVolume(+e.target.value)}
                    className="w-full cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                    <span>5</span>
                    <span>100</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 rounded-xl border border-slate-800 bg-slate-900 p-4 text-xs text-slate-400">
              <span className="block font-bold text-slate-300">
                {isRtl ? "💡 كيف تم الحساب؟" : "💡 Methodology"}
              </span>
              <p className="leading-relaxed">
                {isRtl
                  ? `يعتمد الحساب على تقييم زمني واقعي يتضمن: ${1 * 40} دقيقة لكل حالة تشمل ربط الصور الطبية، قراءتها الاستقصائية، الإملاء الصوتي، تحرير وطباعة التقارير، والتدقيق الطبي المزدوج.`
                  : `Calculation maps typical workflow overhead: ${1 * 40} mins per scan which covers PACS syncing, consultant dictation, transcription, formatting, and second-read QA auditing.`}
              </p>
            </div>
          </div>

          {/* Calculated Output Display */}
          <div className="space-y-6 lg:col-span-6">
            <div className="mb-4 grid grid-cols-2 gap-4">
              {/* Savings ring */}
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-700 px-4 py-6">
                <p className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
                  {t.calculator.savingsLabel}
                </p>
                <svg
                  viewBox="0 0 180 180"
                  className="w-36 sm:w-40"
                  aria-hidden="true"
                >
                  <circle
                    cx="90"
                    cy="90"
                    r="72"
                    fill="none"
                    stroke="#D1EAFA"
                    strokeWidth={7}
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r="72"
                    fill="none"
                    stroke="#2773F5"
                    strokeWidth={11}
                    strokeLinecap="round"
                    style={{
                      strokeDasharray: `${sDash} ${CIRC}`,
                      strokeDashoffset: offset,
                      transition:
                        "stroke-dasharray 0.55s cubic-bezier(0.4,0,0.2,1)",
                    }}
                  />
                  <text
                    x="90"
                    y="82"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={33}
                    fontWeight={500}
                    fill="white"
                  >
                    {Math.round(savePct)}%
                  </text>
                  <text
                    x="90"
                    y="108"
                    textAnchor="middle"
                    fontSize={10}
                    fontFamily="sans-serif"
                    fill="#94a3b8"
                  >
                    {isRtl ? "توفير في التكلفة" : "cost reduction"}
                  </text>
                </svg>
                <p className="text-center text-[11px] leading-relaxed text-slate-500">
                  {isRtl
                    ? "تواصل معنا للحصول على تسعيرة مخصصة"
                    : "Contact us for a tailored quote"}
                </p>
              </div>

              {/* Volume ring */}
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-700 px-4 py-6">
                <p className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
                  {t.calculator.volumeLabelGraph}
                </p>
                <svg
                  viewBox="0 0 180 180"
                  className="w-36 sm:w-40"
                  aria-hidden="true"
                >
                  <circle
                    cx="90"
                    cy="90"
                    r="72"
                    fill="none"
                    stroke="#d1fae5"
                    strokeWidth={7}
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r="72"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth={11}
                    strokeLinecap="round"
                    style={{
                      strokeDasharray: `${vDash} ${CIRC}`,
                      strokeDashoffset: offset,
                      transition:
                        "stroke-dasharray 0.55s cubic-bezier(0.4,0,0.2,1)",
                    }}
                  />
                  <text
                    x="90"
                    y="82"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={33}
                    fontWeight={500}
                    fill="white"
                  >
                    {Math.round(volPct)}%
                  </text>
                  <text
                    x="90"
                    y="108"
                    textAnchor="middle"
                    fontSize={10}
                    fontFamily="sans-serif"
                    fill="#94a3b8"
                  >
                    {isRtl ? "زيادة شهرية" : "more monthly scans"}
                  </text>
                </svg>
                <p className="text-center text-[11px] leading-relaxed text-slate-500">
                  {isRtl
                    ? "تغطية ٢٤/٧ مكتملة بالفعل"
                    : "Full 24/7 coverage already achieved"}
                </p>
              </div>
            </div>

            {/* Instant WhatsApp conversion hook based on calculation */}
            <div className="bg-slate-850 space-y-4 rounded-2xl border border-brand-500/30 p-6 text-center sm:text-start">
              <div>
                <span className="text-brand-400 mb-2 inline-block rounded-md border border-brand-500/20 bg-brand-500/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase">
                  {isRtl
                    ? "خصومات الخليج وشمال إفريقيا"
                    : "Special Regional Package Available"}
                </span>
                <h4 className="text-lg font-bold tracking-tight text-white">
                  {isRtl
                    ? "تخفيضات للباقات التي تتخطى 300 فحص شهري!"
                    : "Discounted rates for volumes exceeding 300 scans!"}
                </h4>
                <p className="mt-1 text-xs leading-normal text-slate-400">
                  {isRtl
                    ? "نوفر خطط أسعار تشجيعية وعقوداً مريحة للغاية للمستشفيات الناشئة لرفع الأعباء المادية والتشغيلية."
                    : "No setup fees, pay-per-case structure. Easily adapt to seasonal or weekly load variations."}
                </p>
              </div>
              <div>
                <a
                  href={calculatorWhatsAppLink}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-black text-white shadow-md shadow-emerald-950/30 transition-all hover:translate-y-[-1.5px] hover:bg-emerald-700 sm:w-auto"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-100" />
                  <span>{t.calculator.cta}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
