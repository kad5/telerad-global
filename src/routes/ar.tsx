import { createFileRoute } from "@tanstack/react-router"
import MarketingPage from "../components/MarketingPage"
import { translations } from "../../private/translations"

export const Route = createFileRoute("/ar")({
  head: () => {
    const { title, description } = translations.ar.seo

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:locale", content: "ar_EG" },
      ],
      links: [
        { rel: "canonical", href: "https://www.telerad-global.com/ar" },
        {
          rel: "alternate",
          hrefLang: "ar",
          href: "https://www.telerad-global.com/ar",
        },
        {
          rel: "alternate",
          hrefLang: "en",
          href: "https://www.telerad-global.com/en",
        },
        {
          rel: "alternate",
          hrefLang: "x-default",
          href: "https://www.telerad-global.com/ar",
        },
      ],
    }
  },
  component: () => <MarketingPage lang="ar" />,
})
