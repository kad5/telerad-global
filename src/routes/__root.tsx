import {
  HeadContent,
  Scripts,
  createRootRoute,
  useRouterState,
  Outlet,
  Link,
} from "@tanstack/react-router"
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools"
import { TanStackDevtools } from "@tanstack/react-devtools"

import appCss from "../styles.css?url"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Telerad Global",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.svg",
      },
    ],
  }),
  notFoundComponent: () => {
    const pathname = useRouterState({ select: (s) => s.location.pathname })
    const isArabic = pathname.startsWith("/ar")
    return (
      <main className="container mx-auto flex h-screen w-full flex-col items-center justify-center p-4 pt-16">
        <h1 className="text-7xl font-extrabold text-muted-foreground">404</h1>
        <p className="mb-12 text-2xl tracking-widest">
          {isArabic
            ? "الصفحة المطلوبة غير موجودة"
            : "The requested page could not be found."}
        </p>
        <Link
          className="mb-12 underline-offset-8 transition-all hover:font-bold hover:underline"
          to={isArabic ? "/ar" : "/en"}
        >
          {isArabic ? "العودة للصفحة الرئيسية" : "Back to homepage"}
        </Link>
      </main>
    )
  },
  shellComponent: RootDocument,
})

function RootDocument() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isArabic = pathname.startsWith("/ar")
  const lang = isArabic ? "ar" : "en"
  const dir = isArabic ? "rtl" : "ltr"

  return (
    <html lang={lang} dir={dir}>
      <head>
        <HeadContent />
      </head>
      <body className={dir === "rtl" ? "font-cairo" : "font-sans"}>
        <Outlet />
        <TanStackDevtools
          config={{
            position: "bottom-right",
          }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
