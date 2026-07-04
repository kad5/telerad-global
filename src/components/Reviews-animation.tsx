import { cn } from "@/lib/utils"
import { Marquee } from "@/components/ui/marquee"

const reviews = {
  en: [
    {
      name: "Ahmed",
      username: "Egypt",
      body: "With Telerad Global, no more delayed reports.",
      img: "https://avatar.vercel.sh/ahmed",
    },
    {
      name: "Hanan",
      username: "Iraq",
      body: "Very profissional and always there when needed for cover.",
      img: "https://avatar.vercel.sh/hanan",
    },
    {
      name: "Saeed",
      username: "Libya",
      body: "Great experience working with you. Decent and responsive.",
      img: "https://avatar.vercel.sh/saeed",
    },
    {
      name: "Shallal",
      username: "Yemen",
      body: "Profissional and timely reports. Great communication.",
      img: "https://avatar.vercel.sh/shallal",
    },
    {
      name: "Samira",
      username: "Sudan",
      body: "A pleasure to be part of Telerad Global. Best of luck.",
      img: "https://avatar.vercel.sh/samira",
    },
    {
      name: "Guuleed",
      username: "Somalia",
      body: "Nightshift cover is now reliable and consistent. Thanks.",
      img: "https://avatar.vercel.sh/guuleed",
    },
    {
      name: "Mosaab",
      username: "Saudia Arabia",
      body: "Detailed reports in a fast time. Great choice for backup cover.",
      img: "https://avatar.vercel.sh/mosaab",
    },
    {
      name: "Hassan",
      username: "United Arab Emirates",
      body: "Wonderful experience working with Telerad Global.",
      img: "https://avatar.vercel.sh/hassan",
    },
  ],
  ar: [
    {
      name: "أحمد",
      username: "مصر",
      body: "خدمة متميزة و جميع التقارير في ميعادها.",
      img: "https://avatar.vercel.sh/ahmed",
    },
    {
      name: "حنان",
      username: "العراق",
      body: "شراكة إحترافية و متوفرين دائما عند الحاجة.",
      img: "https://avatar.vercel.sh/hanan",
    },
    {
      name: "سعيد",
      username: "ليبيا",
      body: "استجابة سريعة و تواصل فعال. شكرا لـ تيلي راد جلوبال.",
      img: "https://avatar.vercel.sh/saeed",
    },
    {
      name: "شلّال",
      username: "اليمن",
      body: "تقارير سريعة و في وقت قياسي. تواصل أكثر من رائع.",
      img: "https://avatar.vercel.sh/shallal",
    },
    {
      name: "سميرة",
      username: "السودان",
      body: "سعيدة بالعمل مع تيلي راد جلوبال. بالتوفيق في خطواتكم المستقبلية.",
      img: "https://avatar.vercel.sh/samira",
    },
    {
      name: "جوليد",
      username: "الصومال",
      body: "تغطية إعتمادية و فعالة للفترات المسائية. شكرا جزيلا.",
      img: "https://avatar.vercel.sh/guuleed",
    },
    {
      name: "مصعب",
      username: "السعودية",
      body: "تقارير مفصلة في وقت سريع. إختيار موفق لدعم الحالات الفائضة.",
      img: "https://avatar.vercel.sh/mosaab",
    },
    {
      name: "حسّان",
      username: "الإمارات",
      body: "تجربة رائعة و سلسة في العمل مع تيلي راد جلوبال.",
      img: "https://avatar.vercel.sh/hassan",
    },
  ],
}

const ReviewCard = ({
  img,
  name,
  username,
  body,
}: {
  img: string
  name: string
  username: string
  body: string
}) => {
  return (
    <figure
      className={cn(
        "relative h-full w-64 overflow-hidden rounded-xl border p-4",
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <img
          className="rounded-full"
          width="32"
          height="32"
          alt="testmonial user avatar"
          src={img}
        />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  )
}

export function MarqueeDemo({ lang }: { lang: "ar" | "en" }) {
  const firstRow = reviews[lang].slice(0, reviews[lang].length / 2)
  const secondRow = reviews[lang].slice(reviews[lang].length / 2)

  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      <Marquee className="[--duration:20s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <Marquee reverse className="[--duration:20s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
    </div>
  )
}
