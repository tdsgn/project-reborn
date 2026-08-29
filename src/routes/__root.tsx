import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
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
      { title: "Студия Т — создание сайтов, сервисов и мобильных приложений, реклама и соцсети" },
      { name: "description", content: "Digital-агентство Студия Т: 17 лет запускаем и развиваем цифровые продукты. Сайты, сервисы, мобильные приложения, корпоративные порталы, реклама, соцсети, видеопродакшн и креатив с AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Студия Т — создание сайтов, сервисов и мобильных приложений, реклама и соцсети" },
      { name: "twitter:title", content: "Студия Т — создание сайтов, сервисов и мобильных приложений, реклама и соцсети" },
      { property: "og:description", content: "Digital-агентство Студия Т: 17 лет запускаем и развиваем цифровые продукты. Сайты, сервисы, мобильные приложения, корпоративные порталы, реклама, соцсети, видеопродакшн и креатив с AI." },
      { name: "twitter:description", content: "Digital-агентство Студия Т: 17 лет запускаем и развиваем цифровые продукты. Сайты, сервисы, мобильные приложения, корпоративные порталы, реклама, соцсети, видеопродакшн и креатив с AI." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/d4716464-f695-472f-af72-dfacba8d4149/id-preview-1b82b53b--8959cf1c-fc4d-4d60-83fd-8f3e5905a8b6.lovable.app-1783760252518.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/d4716464-f695-472f-af72-dfacba8d4149/id-preview-1b82b53b--8959cf1c-fc4d-4d60-83fd-8f3e5905a8b6.lovable.app-1783760252518.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Студия Т",
          alternateName: ["Studio T", "tdsgn"],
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
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <HeadContent />
        <style
          dangerouslySetInnerHTML={{
            __html: `#__preloader_shell{position:fixed;inset:0;background:#fff;z-index:2147483647;pointer-events:auto}`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('tm_preloader_shown_v1')){document.documentElement.setAttribute('data-preloaded','1');}}catch(e){}`,
          }}
        />
        <style
          dangerouslySetInnerHTML={{
            __html: `html[data-preloaded="1"] #__preloader_shell{display:none!important}`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var r=localStorage.getItem('lv-stories-viewed')||sessionStorage.getItem('lv-stories-viewed')||'{}';var v=JSON.parse(r);var c='';for(var k in v){for(var i=0;i<v[k];i++){c+='circle[data-story="'+k+'"][data-seg="'+i+'"]{stroke:#E0E0E0!important}';}}if(c){var s=document.createElement('style');s.id='__stories_viewed';s.textContent=c;document.head.appendChild(s);}}catch(e){}`,
          }}
        />

      </head>
      <body>
        <div id="__preloader_shell" aria-hidden="true" />
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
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
