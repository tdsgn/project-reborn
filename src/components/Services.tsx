import { CLIENT_LOGOS as ALL_CLIENT_LOGOS } from "@/data/clientLogos";
import { useEffect, useRef } from "react";
import { CornerDownRight, Play } from "lucide-react";

/**
 * Sticky-stacked services accordion — silent-house.com style.
 */

const HEADER_H = 93;
const HEADER_H_SM = 64;
const NAV_H = 90;
const NAV_H_SM = 60;

type Work = {
  client: string;
  title: string;
  cover: string;
  poster: string;
  href: string;
};

type Service = {
  n: string;
  title: string;
  lead: string;
  tag: string;
  href: string;
  clients: { name: string; url: string }[];
  works: [Work, Work];
};

const CLIENT_LOGOS = ALL_CLIENT_LOGOS.slice(0, 5);

const VID_A = "https://storage.yandexcloud.net/storage-chulakov-ru/home/162/68ad79825de82.mp4";
const VID_B = "https://storage.yandexcloud.net/storage-chulakov-ru/home/161/686b929320bd3.mp4";

const services: Service[] = [
  {
    n: "1",
    title: "Сайты и сервисы",
    lead:
      "Проектируем и разрабатываем корпоративные сайты, порталы и веб-сервисы с интеграциями в CRM, ERP и SSO.",
    tag: "Разработка",
    href: "https://tdsgn.ru/services/sites",
    clients: CLIENT_LOGOS.slice(0, 4),
    works: [
      {
        client: "СберМаркет",
        title: "B2B-портал для поставщиков",
        cover: VID_A,
        poster: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900w=900&q=65q=65",
        href: "#",
      },
      {
        client: "СИБУР",
        title: "Промышленная платформа данных",
        cover: VID_B,
        poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900w=900&q=65q=65",
        href: "#",
      },
    ],
  },
  {
    n: "2",
    title: "Техническая поддержка",
    lead:
      "Берём на себя техническую поддержку сайтов и сервисов — с SLA, прозрачными отчётами и планом развития.",
    tag: "Поддержка",
    href: "https://tdsgn.ru/services/support",
    clients: CLIENT_LOGOS.slice(1, 5),
    works: [
      {
        client: "Аэрофлот",
        title: "Поддержка мобильного сервиса",
        cover: VID_B,
        poster: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900w=900&q=65q=65",
        href: "#",
      },
      {
        client: "ВТБ Капитал",
        title: "Развитие инвест-платформы",
        cover: VID_A,
        poster: "https://images.unsplash.com/photo-1554260570-e9689a3418b8?auto=format&fit=crop&w=900w=900&q=65q=65",
        href: "#",
      },
    ],
  },
  {
    n: "3",
    title: "Мобильные приложения",
    lead:
      "Разрабатываем нативные и кроссплатформенные приложения для iOS и Android — от MVP до продуктов с миллионной аудиторией.",
    tag: "Разработка",
    href: "https://tdsgn.ru/services/mobile",
    clients: [CLIENT_LOGOS[2], CLIENT_LOGOS[0], CLIENT_LOGOS[4], CLIENT_LOGOS[1]],
    works: [
      {
        client: "Аэрофлот",
        title: "Мобильный сервис бронирования",
        cover: VID_A,
        poster: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=900w=900&q=65q=65",
        href: "#",
      },
      {
        client: "СберМаркет",
        title: "Приложение курьера",
        cover: VID_B,
        poster: "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900w=900&q=65q=65",
        href: "#",
      },
    ],
  },
  {
    n: "4",
    title: "Дизайн поддержка",
    lead:
      "Продуктовая дизайн-поддержка: развитие интерфейсов, работа с дизайн-системой, регулярные спринты и итерации.",
    tag: "Дизайн",
    href: "https://tdsgn.ru/services/design-support",
    clients: [CLIENT_LOGOS[3], CLIENT_LOGOS[1], CLIENT_LOGOS[0], CLIENT_LOGOS[2]],
    works: [
      {
        client: "ВТБ Капитал",
        title: "Дизайн-система 220+ компонентов",
        cover: VID_B,
        poster: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900w=900&q=65q=65",
        href: "#",
      },
      {
        client: "СИБУР",
        title: "Редизайн внутренних сервисов",
        cover: VID_A,
        poster: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900w=900&q=65q=65",
        href: "#",
      },
    ],
  },
  {
    n: "5",
    title: "Разработка на Tilda",
    lead:
      "Быстрый запуск: лендинги, промо и небольшие корпоративные сайты на Tilda с кастомным дизайном и Zero-block вёрсткой.",
    tag: "Разработка",
    href: "https://tdsgn.ru/services/tilda",
    clients: [CLIENT_LOGOS[4], CLIENT_LOGOS[2], CLIENT_LOGOS[3], CLIENT_LOGOS[0]],
    works: [
      {
        client: "Simple Group",
        title: "Промо-лендинг новой коллекции",
        cover: VID_A,
        poster: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900w=900&q=65q=65",
        href: "#",
      },
      {
        client: "Ingrad",
        title: "Сайт жилого комплекса",
        cover: VID_B,
        poster: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900w=900&q=65q=65",
        href: "#",
      },
    ],
  },
  {
    n: "6",
    title: "Срочные проекты с ИИ",
    lead:
      "Собираем прототипы, лендинги и внутренние инструменты в сжатые сроки с использованием AI — от идеи до релиза за дни.",
    tag: "AI / Rapid",
    href: "https://tdsgn.ru/services/ai",
    clients: [CLIENT_LOGOS[0], CLIENT_LOGOS[4], CLIENT_LOGOS[1], CLIENT_LOGOS[3]],
    works: [
      {
        client: "Novabev",
        title: "AI-ассистент для отдела продаж",
        cover: VID_B,
        poster: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900w=900&q=65q=65",
        href: "#",
      },
      {
        client: "Альфа Банк",
        title: "Генератор промо-страниц",
        cover: VID_A,
        poster: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900w=900&q=65q=65",
        href: "#",
      },
    ],
  },
];

function WorkCard({ w }: { w: Work }) {
  return (
    <a
      href={w.href}
      className="group flex flex-col"
    >
      <div className="relative block aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-neutral-200 transition-shadow duration-500 group-hover:shadow-[0_0_40px_rgba(0,0,0,0.15)] md:rounded-[20px]">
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
    </a>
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
            height: calc(100vh - ${NAV_H_SM + i * HEADER_H_SM}px + 320px);
            overflow: hidden;
          }
          @media (min-width: 768px) {
            [data-svc-item="${i}"] {
              height: calc(100vh - ${NAV_H + i * HEADER_H}px + 260px);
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
                    {s.lead}{" "}
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="whitespace-nowrap text-black/40 transition-colors hover:text-[#0a0a0a]"
                    >
                      <CornerDownRight
                        className="mr-1 inline h-[0.9em] w-[0.9em] -translate-y-[0.05em]"
                        strokeWidth={1.5}
                      />
                      Подробнее
                    </a>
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
