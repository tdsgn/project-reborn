import { CLIENT_LOGOS } from "@/data/clientLogos";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { Play } from "lucide-react";

/**
 * Sticky-stacked services accordion — silent-house.com style.
 */

const HEADER_H = 93;
const HEADER_H_SM = 64;
const NAV_H = 90;
const NAV_H_SM = 60;

type Work = {
  /** id кейса из CASE_MEDIA */
  id: string;
  client: string;
  title: string;
  href: string;
};

type Service = {
  n: string;
  title: string;
  lead: string;
  tag: string;
  clients: { name: string; url: string }[];
  works: [Work, Work];
};

const logo = (name: string) => {
  const l = CLIENT_LOGOS.find((c) => c.name === name);
  return l ? { name: l.name, url: l.url } : null;
};
const logos = (...names: string[]) =>
  names.map(logo).filter(Boolean) as { name: string; url: string }[];

/** Страницы кейсов, которые уже существуют на сайте. */
const CASE_ROUTES: Record<string, string> = {
  rudn: "/cases/rudn",
  s7: "/cases/s7",
  tishina: "/cases/tishina",
  dalreftrans: "/cases/dalreftrans",
};
const caseHref = (id: string) => CASE_ROUTES[id] ?? "/cases";

const services: Service[] = [
  {
    n: "1",
    title: "Сайты и сервисы",
    lead:
      "Проектируем и разрабатываем корпоративные сайты, порталы и веб-сервисы с интеграциями в CRM, ERP и SSO.",
    tag: "Разработка",
    clients: logos("Axoft", "RUDN University", "Альфа Банк", "Первый ЦУПИС"),
    works: [
      { id: "rudn", client: "RUDN", title: "Библиотека и личные кабинеты для РУДН", href: caseHref("rudn") },
      { id: "dalreftrans", client: "Дальрефтранс", title: "Сайт логистической компании FESCO", href: caseHref("dalreftrans") },
    ],
  },
  {
    n: "2",
    title: "Техническая поддержка",
    lead:
      "Берём на себя техническую поддержку сайтов и сервисов — с SLA, прозрачными отчётами и планом развития.",
    tag: "Поддержка",
    clients: logos("Кредит Урал Банк", "Уральский Банк реконструкции и развития", "ВТБ Капитал", "Сбер Капитал"),
    works: [
      { id: "cupis", client: "Единый ЦУПИС", title: "Поддержка проектов ЕДИНЫЙ ЦУПИС", href: caseHref("cupis") },
      { id: "alfacapital", client: "Альфа Капитал", title: "Альфа-Капитал и Госуслуги", href: caseHref("alfacapital") },
    ],
  },
  {
    n: "3",
    title: "Мобильные приложения",
    lead:
      "Разрабатываем нативные и кроссплатформенные приложения для iOS и Android — от MVP до продуктов с миллионной аудиторией.",
    tag: "Разработка",
    clients: logos("1С", "S7 Airlines", "Auchan", "Pandora"),
    works: [
      { id: "s7", client: "S7 Airlines", title: "Мобильные сервисы для S7 Airlines", href: caseHref("s7") },
      { id: "vodabro", client: "Доставка воды", title: "Магазин и личный кабинет с интеграцией 1С", href: caseHref("vodabro") },
    ],
  },
  {
    n: "4",
    title: "Дизайн поддержка",
    lead:
      "Продуктовая дизайн-поддержка: развитие интерфейсов, работа с дизайн-системой, регулярные спринты и итерации.",
    tag: "Дизайн",
    clients: logos("Яндекс", "Kaspersky", "Kärcher", "ВТБ Капитал"),
    works: [
      { id: "tishina", client: "Тишина", title: "Бренд и цифровые материалы", href: caseHref("tishina") },
      { id: "vtb", client: "ВТБ", title: "Цифровые сервисы для ВТБ", href: caseHref("vtb") },
    ],
  },
  {
    n: "5",
    title: "Разработка на Tilda",
    lead:
      "Быстрый запуск: лендинги, промо и небольшие корпоративные сайты на Tilda с кастомным дизайном и Zero-block вёрсткой.",
    tag: "Разработка",
    clients: logos("Kärcher", "Pandora", "Auchan", "Axoft"),
    works: [
      { id: "inpro", client: "INPRO", title: "Промо-сайт продукта", href: caseHref("inpro") },
      { id: "volta", client: "Volta Yachts", title: "Сайт производителя электрояхт", href: caseHref("volta") },
    ],
  },
  {
    n: "6",
    title: "Срочные проекты с ИИ",
    lead:
      "Собираем прототипы, лендинги и внутренние инструменты в сжатые сроки с использованием AI — от идеи до релиза за дни.",
    tag: "AI / Rapid",
    clients: logos("Яндекс", "S7 Airlines", "Kaspersky", "Альфа Банк"),
    works: [
      { id: "neostack", client: "NeoStack", title: "Корпоративный сайт IT-компании", href: caseHref("neostack") },
      { id: "realships", client: "Real Ships", title: "Сайт «Ушаковские Верфи»", href: caseHref("realships") },
    ],
  },
];


function WorkCard({ w }: { w: Work }) {
  const media = CASE_MEDIA[w.id];
  return (
    <Link to={w.href} className="group flex flex-col">
      <div className="relative block aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-neutral-200 transition-shadow duration-500 group-hover:shadow-[0_0_40px_rgba(0,0,0,0.15)] md:rounded-[20px]">
        {media && (
          <CoverVideo
            mp4={media.mp4}
            webm={media.webm}
            poster={media.poster}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        )}
        <span
          className="absolute left-3 top-3 rounded-full bg-white/80 px-2.5 py-1 uppercase text-[#0a0a0a] ring-1 ring-black/10"
          style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.14em" }}
        >
          {w.client}
        </span>
        <span className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-[#0a0a0a] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Play className="ml-0.5 h-4 w-4 fill-current" />
        </span>
      </div>
      <p
        className="mt-3 text-[#0a0a0a]"
        style={{
          fontWeight: 500,
          fontSize: "15px",
          lineHeight: 1.25,
          letterSpacing: "-0.01em",
        }}
      >
        {w.title}
      </p>
    </Link>
  );
}

export function Services() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const articles = Array.from(
      root.querySelectorAll<HTMLElement>("[data-svc-item]"),
    );
    if (!articles.length) return;

    let raf = 0;
    const isMd = () => window.matchMedia("(min-width: 768px)").matches;

    const update = () => {
      raf = 0;
      const navH = isMd() ? NAV_H : NAV_H_SM;
      const rowH = isMd() ? HEADER_H : HEADER_H_SM;

      articles.forEach((el, i) => {
        const next = articles[i + 1];
        if (!next) {
          el.style.setProperty("--svc-fade", "0");
          return;
        }
        const nextStickyTop = navH + (i + 1) * rowH;
        const distance = next.getBoundingClientRect().top - nextStickyTop;
        const fadeStart = window.innerHeight * 0.6;
        const t =
          distance >= fadeStart
            ? 0
            : distance <= 0
              ? 1
              : 1 - distance / fadeStart;
        el.style.setProperty("--svc-fade", String(t));
      });
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="services" className="relative w-full bg-white text-[#0a0a0a]">
      <style>{`
        #services { --svc-row-h: ${HEADER_H_SM}px; }
        @media (min-width: 768px) { #services { --svc-row-h: ${HEADER_H}px; } }
        /* For all panels to release TOGETHER at the end of the stack,
           each subsequent panel is fixed shorter by exactly one header row.
           That way real content height cannot stretch the last panels and
           the final item pulls the whole accordion as one block. */
        ${services
          .map(
            (_, i) => `
          [data-svc-item="${i}"] {
            height: calc(100vh - ${NAV_H_SM + i * HEADER_H_SM}px + ${i === services.length - 1 ? 440 : 320}px);
            overflow: hidden;
          }
          @media (min-width: 768px) {
            [data-svc-item="${i}"] {
              height: calc(100vh - ${NAV_H + i * HEADER_H}px + ${i === services.length - 1 ? 400 : 260}px);
            }
          }
        `,
          )
          .join("\n")}
        ${services
          .map(
            (_, i) => `
          [data-svc-item="${i}"] { top: ${NAV_H_SM + i * HEADER_H_SM}px; }
          @media (min-width: 768px) {
            [data-svc-item="${i}"] { top: ${NAV_H + i * HEADER_H}px; }
          }
        `,
          )
          .join("\n")}
        #services-stack {
          padding-bottom: 96px;
        }
        @media (min-width: 768px) {
          #services-stack {
            padding-bottom: 140px;
          }
        }

        [data-svc-item] .svc-fadeable {
          opacity: calc(1 - var(--svc-fade, 0));
          transition: opacity 120ms linear;
          will-change: opacity;
        }

      `}</style>

      <div className="px-8 pb-10 pt-[100px] md:px-12 md:pb-14 md:pt-[140px]">
        <h2
          className="block text-[#0a0a0a]"
          style={{
            fontWeight: 500,
            fontSize: "clamp(56px, 6.5vw, 112px)",
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
          }}
        >
          Услуги
        </h2>
      </div>

      <div id="services-stack" ref={rootRef} className="relative" data-no-reveal>
        {services.map((s, i) => (
          <article
            key={s.n}
            data-svc-item={i}
            className="sticky w-full border-t border-black/15 bg-white"
          >
            {/* Header row */}
            <div
              className="grid items-center gap-4 px-8 md:grid-cols-[80px_minmax(0,1.05fr)_minmax(0,1.35fr)] md:gap-12 md:px-12"
              style={{ height: "var(--svc-row-h)" }}
            >
              <span
                className="text-black/35"
                style={{
                  fontSize: "clamp(20px, 1.5vw, 26px)",
                  fontWeight: 400,
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                }}
              >
                {s.n}
              </span>

              <h3
                className="min-w-0"
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(30px, 2.4vw, 44px)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.035em",
                }}
              >
                {s.title}
              </h3>

              <p
                className="svc-fadeable hidden text-black/50 md:block"
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(14px, 1vw, 18px)",
                  lineHeight: 1.3,
                  letterSpacing: "-0.01em",
                }}
              >
                <span className="max-w-[80%] inline-block">{s.tag}</span>
              </p>
            </div>

            {/* Body */}
            <div className="svc-fadeable px-8 pb-16 md:px-12 md:pb-24">
              <div className="md:grid md:grid-cols-[80px_minmax(0,1.05fr)_minmax(0,1.35fr)] md:gap-12">
                <div className="hidden md:block" />
                <div className="hidden md:block" />
                <div className="md:w-[80%]">
                  {/* 1. Description + Подробнее */}
                  <p
                    className="text-[#0a0a0a]"
                    style={{
                      fontWeight: 500,
                      fontSize: "clamp(18px, 1.35vw, 24px)",
                      lineHeight: 1.3,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {s.lead}
                  </p>

                  {/* 2. Client logos */}
                  <div className="mt-10">
                    <p
                      className="mb-4 uppercase text-black/40"
                      style={{
                        fontSize: "11px",
                        fontWeight: 500,
                        letterSpacing: "0.18em",
                      }}
                    >
                      Клиенты
                    </p>
                    <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                      {s.clients.map((c) => (
                        <img
                          key={c.name}
                          src={c.url}
                          alt={c.name}
                          loading="lazy"
                          draggable={false}
                          className="h-10 w-auto max-w-[140px] object-contain opacity-75 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 md:h-12"
                        />
                      ))}
                    </div>
                  </div>

                  {/* 3. Two work cards */}
                  <div className="mt-10">
                    <p
                      className="mb-4 uppercase text-black/40"
                      style={{
                        fontSize: "11px",
                        fontWeight: 500,
                        letterSpacing: "0.18em",
                      }}
                    >
                      Последние работы
                    </p>
                    <div className="grid grid-cols-2 gap-8 md:gap-[60px]">
                      <WorkCard w={s.works[0]} />
                      <WorkCard w={s.works[1]} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
