import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
} from "@tanstack/react-router";
import { useEffect } from "react";

import { reportLovableError } from "../lib/lovable-error-reporting";
import { PageTransition } from "../components/PageTransition";
import { SitePreloader } from "../components/SitePreloader";
import { ScrollAnimations } from "../components/ScrollAnimations";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Т-студия — сложные digital-проекты с сильной упаковкой / создание сайтов, сервисов и мобильных приложений / дизайн и креатив" },
      { name: "description", content: "Digital-агентство Т-студия: 17 лет запускаем и развиваем цифровые продукты. Сайты, сервисы, мобильные приложения, корпоративные порталы, реклама, соцсети, видеопродакшн и креатив с AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Т-студия — сложные digital-проекты с сильной упаковкой / создание сайтов, сервисов и мобильных приложений / дизайн и креатив" },
      { name: "twitter:title", content: "Т-студия — сложные digital-проекты с сильной упаковкой / создание сайтов, сервисов и мобильных приложений / дизайн и креатив" },
      { property: "og:description", content: "Digital-агентство Т-студия: 17 лет запускаем и развиваем цифровые продукты. Сайты, сервисы, мобильные приложения, корпоративные порталы, реклама, соцсети, видеопродакшн и креатив с AI." },
      { name: "twitter:description", content: "Digital-агентство Т-студия: 17 лет запускаем и развиваем цифровые продукты. Сайты, сервисы, мобильные приложения, корпоративные порталы, реклама, соцсети, видеопродакшн и креатив с AI." },
      { property: "og:image", content: "https://tdsgn.ru/media/site/og-cover.webp" },
      { name: "twitter:image", content: "https://tdsgn.ru/media/site/og-cover.webp" },
    ],
    links: [{ rel: "icon", href: "/favicon.png", type: "image/png" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Т-студия",
          alternateName: ["Студия Т", "Studio T", "tdsgn"],
          description:
            "Digital-агентство полного цикла: сайты, сервисы, мобильные приложения, корпоративные порталы, реклама, соцсети и видеопродакшн.",
          email: "mail@tdsgn.ru",
          sameAs: [
            "https://t.me/tdsgn",
            "https://www.instagram.com/tdsgn/",
            "https://www.facebook.com/tdsgnstudio/",
          ],
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "sales",
              email: "mail@tdsgn.ru",
              availableLanguage: ["Russian", "English"],
            },
          ],
        }),
      },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();

  // Яндекс.Метрика: SPA-переходы между роутами шлём вручную.
  useEffect(() => {
    const unsub = router.subscribe("onResolved", () => {
      const ym = (window as unknown as { ym?: (...a: unknown[]) => void }).ym;
      if (typeof ym === "function") {
        ym(7992946, "hit", window.location.href, {
          referer: document.referrer,
          title: document.title,
        });
      }
    });
    return unsub;
  }, [router]);



  // Останавливаем всё воспроизводимое видео/аудио при переходах между страницами
  useEffect(() => {
    const stopAll = () => {
      document.querySelectorAll("video, audio").forEach((el) => {
        const m = el as HTMLMediaElement;
        try {
          m.pause();
          if (m.tagName === "VIDEO") m.muted = true;
        } catch {
          /* no-op */
        }
      });
    };
    const unsubBefore = router.subscribe("onBeforeNavigate", stopAll);
    const unsubResolved = router.subscribe("onResolved", stopAll);
    return () => {
      unsubBefore();
      unsubResolved();
    };
  }, [router]);

  return (
    <QueryClientProvider client={queryClient}>
      <HeadContent />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <div id="page-root">
        <Outlet />
      </div>
      <PageTransition />
      <SitePreloader />
      <ScrollAnimations />
    </QueryClientProvider>
  );
}
