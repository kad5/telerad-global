import { createFileRoute } from "@tanstack/react-router"
import MarketingPage from "../components/MarketingPage"
import { translations } from "@/lib/translations"

export const Route = createFileRoute("/en")({
  head: () => {
    const { title, description } = translations.en.seo

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:locale", content: "en_US" },
      ],
      links: [
        { rel: "canonical", href: "https://telerad-global.netlify.app/en" },
        {
          rel: "alternate",
          hrefLang: "ar",
          href: "https://telerad-global.netlify.app/ar",
        },
        {
          rel: "alternate",
          hrefLang: "en",
          href: "https://telerad-global.netlify.app/en",
        },
        {
          rel: "alternate",
          hrefLang: "x-default",
          href: "https://telerad-global.netlify.app/ar",
        },
      ],
    }
  },
  component: () => <MarketingPage lang="en" />,
})
