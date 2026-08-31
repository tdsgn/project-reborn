import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import officeWebm from "@/assets/office.webm.asset.json";
import officeMp4 from "@/assets/office.mp4.asset.json";
import anastasiaPhoto from "@/assets/anastasia-penkova.jpg.asset.json";
import ceoPhoto from "@/assets/ceo-penkov.jpg.asset.json";
import { TEAM } from "@/data/team";
import { CoverVideo } from "@/components/CoverVideo";
import craftboardMp4 from "@/assets/products/craftboard-cover.mp4.asset.json";
import craftboardWebm from "@/assets/products/craftboard-cover.webm.asset.json";
import asapMp4 from "@/assets/products/asap-cover.mp4.asset.json";
import asapWebm from "@/assets/products/asap-cover.webm.asset.json";



const AVATAR_URL =
  "/media/site/slide6.webp";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Агентство — Т-студия, digital с фокусом на результат" },
      {
        name: "description",
        content:
          "Об агентстве: 17 лет на рынке, 350+ проектов, входим в 50 сильнейших дизайн-студий страны. Соблюдение сроков, сильный менеджмент, отлаженные процессы. Разработка, SMM, реклама, видеопродакшн и собственные продукты.",
      },
      { property: "og:title", content: "Агентство — Т-студия, digital с фокусом на результат" },
      {
        property: "og:description",
        content:
          "Т-студия — 17 лет создаём цифровые продукты для крупного и среднего бизнеса. Смыслы, упаковка, человечность.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

// ————————————————————————————————————————————————————————————
// Content (adapted from tdsgn.ru/about)
// ————————————————————————————————————————————————————————————

const THESES = [
  {
    word: "Смыслы",
    kicker: "01 — Основа",
    body:
      "Прежде чем открыть Figma и редактор кода, разбираемся в задаче — рынок, аудитория, продукт, ограничения. Проектируем от смысла, а не от референсов, поэтому решения работают и через год после запуска.",
  },
  {
    word: "Упаковка",
    kicker: "02 — Форма",
    body:
      "Точная типографика, выверенные ритмы, честные интерфейсы. Умеем превращать сложные бизнес-задачи в понятные визуальные и продуктовые системы, которые хочется трогать, а не терпеть.",
  },
  {
    word: "Человечность",
    kicker: "03 — Отношение",
    body:
      "Команда — живые люди с ценностями и юмором. Говорим на человеческом языке, признаём ошибки, держим слово. С нами удобно работать и на месяц, и на пять лет.",
  },
] as const;

const NUMBERS = [
  { value: "17", unit: "лет", caption: "Студия на digital-рынке" },
  { value: "350+", unit: "проектов", caption: "реализовано для крупного и среднего бизнеса" },
  { value: "50", unit: "ТОП", caption: "входим в 50 сильнейших дизайн-студий страны" },
  { value: "2", unit: "место", caption: "в рейтинге дизайна" },
  { value: "3", unit: "место", caption: "в рейтинге SMM IT" },
  { value: "2", unit: "место", caption: "в рейтинге комплексного продвижения" },
];

const PRODUCTS = [
  {
    title: "Крафтборд",
    url: "https://крафтборд.рф",
    urlLabel: "крафтборд.рф",
    tag: "SaaS · Управление проектами",
    mp4: craftboardMp4.url,
    webm: craftboardWebm.url,
    body:
      "Система управления проектами с трекингом времени. Помогает командам выполнять больше задач тем же составом: канбан-доски, задачи, спринты, встроенный тайм-трекер, отчёты по загрузке и рентабельности. 14 дней бесплатной демо-версии.",
  },
  {
    title: "Школа ASAP",
    url: "https://developasap.github.io/",
    urlLabel: "aspaeducation.ru",
    tag: "Образование · IT и SMM",
    mp4: asapMp4.url,
    webm: asapWebm.url,
    body:
      "Обучаем и запускаем карьеру в IT и SMM с нуля. За 4–5 месяцев студенты получают знания от менторов-практиков, работают над реальными проектами в команде и готовятся к трудоустройству. Направления: frontend- и backend-разработка, дизайн, SMM и другие профессии — с личным ментором и карьерной консультацией.",
  },
];




const INDUSTRIES: { label: string; isNew?: boolean }[] = [
  { label: "Образование и ВУЗы" },
  { label: "Информационные технологии" },
  { label: "Банки и финансы" },
  { label: "E-commerce" },
  { label: "Промо для мероприятий", isNew: true },
  { label: "Медицина" },
  { label: "Промышленность" },
  { label: "Госпроекты" },
  { label: "Стартапы" },
  { label: "Логистика и транспорт" },
  { label: "Промо и спецпроекты" },
];

// Team — real roles and photos
const TEAM_ALL = TEAM;


// Life — separate section with photos of the office / team life
const LIFE_PHOTOS = [
  "/media/site/about_1.jpg",
  "/media/site/about_2.jpg",
  "/media/site/about_3.jpg",
  "/media/site/about_4.jpg",
  "/media/site/about_5.jpg",
  "/media/site/about_6.jpg",
  "/media/site/about_8.jpg",
  "/media/site/about_9.jpg",
  "/media/site/about_10.jpg",
  
  "/media/site/about_12.jpg",
];

// ————————————————————————————————————————————————————————————
// Component
// ————————————————————————————————————————————————————————————

function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen w-full bg-background text-foreground">
        <VideoTheses />
        <AboutIntro />
        <TeamGrid />
        <Numbers />
        <DirectorQuote />
        <Products />
        <Industries />
        <LifeInside />
      </main>
      <Footer />
    </>
  );
}

// —— Intro row (after the video) ——————————————————————————————
function AboutIntro() {
  return (
    <section className="w-full border-t border-foreground/15 px-6 pt-[120px] pb-[80px] md:px-10 md:pt-[180px] md:pb-[140px]">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4" />


        <div className="md:col-span-8">
          <h1
            className="text-foreground"
            style={{
              fontWeight: 450,
              fontSize: "clamp(33px, 4.4vw, 77px)",
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
            }}
          >
            Digital-агентство полного цикла. Входим в 50 сильнейших дизайн-студий страны
            и в топ-100 веб-разработчиков России.
          </h1>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16 md:mt-20">
            <p
              className="text-foreground/75"
              style={{ fontWeight: 400, fontSize: "19px", lineHeight: 1.5, letterSpacing: "-0.01em" }}
            >
              Работаем с крупным, средним бизнесом и небольшими компаниями — от банков и авиакомпаний
              до IT-дистрибуторов, промышленных корпораций и небольших, уютных компаний. Разрабатываем сайты, сервисы,
              мобильные приложения и собственные продукты.
            </p>
            <p
              className="text-foreground/75"
              style={{ fontWeight: 400, fontSize: "19px", lineHeight: 1.5, letterSpacing: "-0.01em" }}
            >
              Ведём соцсети, запускаем performance-кампании и делаем видеопродакшн с использованием
              AI. Умеем в сложные интеграции, сжатые сроки и прозрачные процессы — так же честно,
              как в 2008-м, когда всё начиналось.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}


// —— Hero: video shrinks up, words fade white→black, lines drop, text appears
function VideoTheses() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0); // overall 0..1

  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = el.offsetHeight - vh;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      setP(total > 0 ? scrolled / total : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Phase 1 (0 → 0.55): video shrinks up + words go white → black
  const p1 = Math.min(1, p / 0.55);
  // Phase 2 (0.55 → 0.85): vertical lines drop from words
  const p2 = Math.max(0, Math.min(1, (p - 0.4) / 0.3));
  // Phase 3 (0.75 → 1): descriptions fade in
  const p3 = Math.max(0, Math.min(1, (p - 0.75) / 0.25));

  // white (255) → near-black (24)
  const c = Math.round(255 - p1 * 231);
  const wordColor = `rgb(${c}, ${c}, ${c})`;

  const videoScale = 1 - p1 * 0.55;
  const videoTranslate = -p1 * 65; // in vh, moves up
  const videoOpacity = 1 - Math.max(0, (p1 - 0.75) / 0.25);

  const lineHeight = p2 * 200; // px

  return (
    <section
      ref={wrapRef}
      className="relative w-full bg-background"
      style={{ height: "320vh" }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-background">
        {/* Video (shrinks up out of frame) */}
        <div
          className="absolute inset-0 px-4 pb-4 pt-[76px] md:px-[40px] md:pb-[40px] md:pt-[130px] will-change-transform"
          style={{
            transform: `translateY(${videoTranslate}vh) scale(${videoScale})`,
            transformOrigin: "center top",
            opacity: videoOpacity,
          }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[24px] md:rounded-[32px]">
            <video
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src={officeWebm.url} type="video/webm" />
              <source src={officeMp4.url} type="video/mp4" />
            </video>
            {/* top gradient so header stays readable over the video */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-[160px]"
              style={{
                background: "linear-gradient(to bottom, rgba(0,0,0,0.45), rgba(0,0,0,0))",
              }}
            />
            {/* subtle darken so white words read on video */}
            <div
              className="pointer-events-none absolute inset-0 bg-black/15"
              style={{ opacity: 1 - p1 }}
            />
          </div>
        </div>


        {/* Three words, centered, always visible */}
        <div className="absolute inset-0 z-10 flex items-center px-6 md:px-[120px]">
          <div className="grid w-full translate-y-[6%] grid-cols-1 gap-6 md:translate-y-[40%] md:grid-cols-3 md:gap-0">

            {THESES.map((t) => (
              <div key={t.word} className="relative pl-4 pb-[10px] text-left md:pl-6">
                {/* Vertical line at the very left edge — full height, animated */}
                <div
                  aria-hidden
                  className="absolute left-0 top-0 bottom-0 w-px origin-top bg-foreground/15"
                  style={{ transform: `scaleY(${p2})` }}
                />
                <h2
                  style={{
                    color: wordColor,
                    fontWeight: 500,
                    fontSize: "clamp(37px, 5.2vw, 97px)",
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                  }}
                >
                  {t.word}.
                </h2>

                <p
                  className="mt-4 max-w-[530px] text-foreground/70 md:mt-[100px]"

                  style={{
                    opacity: p3,
                    transform: `translateX(${(1 - p3) * -8}px)`,
                    fontWeight: 400,
                    fontSize: "clamp(18px, 1.15vw, 21px)",
                    lineHeight: 1.5,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {t.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


// —— Numbers ————————————————————————————————————————————————
function Numbers() {
  return (
    <section className="w-full">
      <div className="px-6 pt-[70px] md:px-10 md:pt-[140px]">
        <h2
          className="text-foreground"
          style={{
            fontWeight: 500,
            fontSize: "clamp(57px, 6.5vw, 113px)",
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
          }}
        >
          Цифры
        </h2>
      </div>

      <ul className="mt-16 grid grid-cols-1 border-t border-foreground/15 md:mt-24 md:grid-cols-3">
        {NUMBERS.map((n, i) => (
          <li
            key={i}
            className={`about-stat relative flex min-h-[280px] items-start justify-between gap-6 px-6 pb-16 pt-16 md:min-h-[360px] md:px-10 md:pb-20 md:pt-20
              ${i % 3 !== 0 ? "md:border-l md:border-foreground/15" : ""}
              ${i >= 3 ? "border-t border-foreground/15" : ""}`}
          >
            <div className="flex items-start">
              <span
                className="text-foreground"
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(97px, 10vw, 181px)",
                  lineHeight: 0.85,
                  letterSpacing: "-0.055em",
                }}
              >
                {n.value}
              </span>
              <span
                className="mt-2 ml-2 uppercase text-foreground md:mt-3 md:ml-3"
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(13px, 0.85vw, 16px)",
                  letterSpacing: "0.06em",
                  lineHeight: 1,
                }}
              >
                {n.unit}
              </span>
            </div>
            <p
              className="about-stat-caption max-w-[240px] self-end text-right text-foreground/75"
              style={{
                fontWeight: 400,
                fontSize: "clamp(17px, 1.18vw, 21px)",
                lineHeight: 1.4,
                letterSpacing: "-0.01em",
              }}
            >
              {n.caption}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

// —— Director quote ————————————————————————————————————————————
function DirectorQuote() {
  return (
    <section className="w-full border-t border-foreground/15 px-6 py-[120px] md:px-10 md:py-[200px]">
      <div className="ml-auto md:w-[70%]">
        <div className="flex flex-col gap-14 md:flex-row md:items-start md:gap-[60px]">
          <div className="shrink-0 md:w-72">
            <div
              className="mb-10 flex items-center gap-3 text-[#8a8a8a]"
              style={{ fontSize: "12px", letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 500 }}
            >
              <span className="h-px w-8 bg-[#8a8a8a]" />
              <span>Слово директора</span>
            </div>

            <div
              data-reveal-unit
              className="relative h-56 w-56 overflow-hidden rounded-full ring-1 ring-foreground/10 md:h-72 md:w-72"
            >
              <img
                data-no-reveal
                src={anastasiaPhoto.url}
                alt="Анастасия Пенькова, директор студии"
                className="h-full w-full object-cover object-[center_18%]"
                loading="lazy"
              />
            </div>

            <div className="mt-8">
              <div
                className="text-foreground"
                style={{ fontWeight: 500, fontSize: "24px", letterSpacing: "-0.02em" }}
              >
                Анастасия Пенькова
              </div>
              <div className="mt-1 text-[#8a8a8a]" style={{ fontSize: "15px", letterSpacing: "-0.01em" }}>
                Директор Студии
              </div>
            </div>
          </div>

          <div className="min-w-0 flex-1 md:pt-2">

            <svg
              aria-hidden="true"
              width="56"
              height="42"
              viewBox="0 0 48 36"
              className="mb-10 text-foreground/15"
              fill="currentColor"
            >
              <path d="M0 36V22.5C0 10.07 7.36 1.44 20.16 0v6.48C13.68 8.28 10.44 12.24 10.44 18.36H20.16V36H0zm27.84 0V22.5C27.84 10.07 35.2 1.44 48 0v6.48c-6.48 1.8-9.72 5.76-9.72 11.88H48V36H27.84z" />
            </svg>
            <blockquote
              className="text-foreground"
              style={{
                fontWeight: 450,
                fontSize: "clamp(27px, 2.6vw, 47px)",
                lineHeight: 1.2,
                letterSpacing: "-0.03em",
              }}
            >
              «Студия для меня — это про людей, а не про рейтинги. Мы собираем команду, в которой
              можно быть настоящим: спорить, ошибаться, расти и делать работу, за которую не стыдно
              ни через год, ни через пять. Всё остальное — награды, оборот, кейсы — вырастает уже
              из этого»
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}


// —— Products ————————————————————————————————————————————————
function Products() {
  return (
    <section className="w-full border-t border-foreground/15 bg-[#0d0d0d] text-white">
      <div className="grid grid-cols-1 gap-10 px-6 pt-[100px] md:grid-cols-12 md:gap-16 md:px-10 md:pt-[140px]">
        <div className="md:col-span-5">
          <h2
            style={{
              fontWeight: 500,
              fontSize: "clamp(49px, 5.5vw, 97px)",
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
            }}
          >
            Продукты<br />студии
          </h2>
        </div>
        <div className="md:col-span-7 md:pt-5">

          <p
            className="max-w-[560px] text-white/60"
            style={{ fontWeight: 400, fontSize: "21px", lineHeight: 1.4, letterSpacing: "-0.015em" }}
          >
            Помимо клиентских проектов, развиваем собственные продукты — там применяем всё, что
            узнали за 17 лет: от продуктового дизайна до бизнес-моделей и роста команды.
          </p>
        </div>
      </div>

      <ul className="mt-16 grid grid-cols-1 gap-x-10 gap-y-36 px-6 pb-[160px] md:mt-24 md:grid-cols-2 md:gap-x-16 md:gap-y-52 md:px-10 md:pb-[220px]">
        {PRODUCTS.map((p, i) => (
          <li key={p.title}>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/card flex w-full flex-col md:mx-auto md:w-[85%]"
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[22px] bg-neutral-900 md:rounded-[28px]">
                <CoverVideo
                  mp4={p.mp4}
                  webm={p.webm}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out will-change-transform group-hover/card:scale-[1.04]"
                />


                <span
                  className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1.5 uppercase text-white backdrop-blur-md ring-1 ring-white/20"
                  style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.14em" }}
                >
                  {String(i + 1).padStart(2, "0")} — {p.tag}
                </span>

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100">
                  <span
                    className="grid h-56 w-56 place-items-center rounded-full bg-white text-center text-[#0a0a0a] transition-transform duration-500 scale-90 group-hover/card:scale-100 md:h-72 md:w-72"
                    style={{
                      fontWeight: 400,
                      fontSize: "clamp(21px, 1.6vw, 25px)",
                      lineHeight: 1.2,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    <span className="flex flex-col items-center gap-3">
                      <ArrowUpRight className="h-16 w-16 md:h-20 md:w-20" strokeWidth={1.25} />
                      <span>Перейти на сайт</span>
                    </span>
                  </span>
                </div>
              </div>

              <div className="mt-8">
                <div
                  style={{
                    fontWeight: 500,
                    fontSize: "clamp(31px, 2.4vw, 45px)",
                    letterSpacing: "-0.028em",
                    lineHeight: 1.08,
                  }}
                >
                  {p.title}
                </div>
                <p
                  className="mt-4 w-full text-white/65 md:w-[70%]"
                  style={{ fontWeight: 400, fontSize: "clamp(19px, 1.3vw, 23px)", lineHeight: 1.5, letterSpacing: "-0.005em" }}
                >
                  {p.body}
                </p>
                <div
                  className="mt-10 inline-flex w-full items-center justify-between gap-6 rounded-full border border-white/25 px-8 py-5 text-white transition-colors group-hover/card:bg-white group-hover/card:text-[#0d0d0d] md:w-auto md:min-w-[380px]"
                  style={{ fontSize: "clamp(19px, 1.35vw, 23px)", letterSpacing: "-0.01em", fontWeight: 500 }}
                >
                  <span>{p.urlLabel}</span>
                  <span className="relative block h-6 w-6 overflow-hidden">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="absolute inset-0 transition-transform duration-500 group-hover/card:translate-x-full group-hover/card:-translate-y-full"
                    >
                      <path d="M5 19L19 5M8 5h11v11" />
                    </svg>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="absolute inset-0 -translate-x-full translate-y-full transition-transform duration-500 group-hover/card:translate-x-0 group-hover/card:translate-y-0"
                    >
                      <path d="M5 19L19 5M8 5h11v11" />
                    </svg>
                  </span>
                </div>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}


// —— Industries ————————————————————————————————————————————
function Industries() {
  return (
    <section className="w-full border-t border-foreground/15 px-8 py-[100px] md:px-12 md:py-[140px]">
      <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4 md:sticky md:top-[110px] md:self-start">
          <h2
            className="text-foreground"
            style={{
              fontWeight: 500,
              fontSize: "clamp(57px, 6.5vw, 113px)",
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
            }}
          >
            Отрасли
          </h2>
          <p
            className="mt-8 max-w-[380px] text-[#666]"
            style={{ fontWeight: 400, fontSize: "18px", lineHeight: 1.45, letterSpacing: "-0.01em" }}
          >
            Работаем с любым масштабом бизнеса, но в перечисленных отраслях у нас особенно
            большой опыт и хорошая база аналитических отчётов.
          </p>
        </div>
        <ul className="md:col-span-8">
          {INDUSTRIES.map((item, i) => (
            <li
              key={item.label}
              className={`relative grid grid-cols-[40px_minmax(0,1fr)] items-center gap-6 border-b border-foreground/15 py-8 md:grid-cols-[80px_minmax(0,1fr)] md:gap-12 md:py-10
                ${i === 0 ? "border-t" : ""}`}
            >
              <span
                className="text-foreground/35"
                style={{
                  fontSize: "clamp(21px, 1.5vw, 27px)",
                  fontWeight: 400,
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                }}
              >
                {i + 1}
              </span>
              <h3
                className="min-w-0 text-foreground"
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(31px, 2.4vw, 45px)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.035em",
                }}
              >
                <span className="inline-flex items-start gap-3 align-top">
                  <span>{item.label}</span>
                  {item.isNew && (
                    <span
                      className="inline-flex items-center justify-center rounded-full bg-[#eef1f5] px-4 py-2 text-[#6b7280]"
                      style={{
                        fontSize: "14px",
                        fontWeight: 400,
                        letterSpacing: "-0.01em",
                        lineHeight: 1,
                      }}
                    >
                      новое
                    </span>
                  )}
                </span>
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


// —— Team grid ————————————————————————————————————————————————
function TeamGrid() {
  const STEP = 6;
  const TOTAL = 58;
  const MAX_CLICKS = 1;
  const [clicks, setClicks] = useState(0);
  const photoCount = Math.min(5 + clicks * STEP, TEAM_ALL.length - 1);
  const [, setBatchFrom] = useState(0);
  const visible = TEAM_ALL.slice(0, photoCount);
  // shown tiles including the "+N сотрудников" tile itself
  const shownWithButton = Math.min(photoCount + 1, TOTAL);
  const remaining = Math.max(TOTAL - shownWithButton, 0);
  // only clickable while there are still hidden photos to reveal
  const showButton =
    clicks < MAX_CLICKS && remaining > 0 && photoCount < TEAM_ALL.length - 1;

  const pluralEmployees = (n: number) => {
    const mod100 = n % 100;
    const mod10 = n % 10;
    if (mod100 >= 11 && mod100 <= 14) return "сотрудников";
    if (mod10 === 1) return "сотрудник";
    if (mod10 >= 2 && mod10 <= 4) return "сотрудника";
    return "сотрудников";
  };

  return (
    <section className="w-full border-t border-foreground/15 px-6 pt-[140px] pb-[140px] md:px-10 md:pt-[200px] md:pb-[200px]">
      <div className="mb-14 md:mb-24">
        <h2
          className="text-foreground"
          style={{
            fontWeight: 500,
            fontSize: "clamp(49px, 6vw, 105px)",
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
          }}
        >
          <span className="inline-flex items-start gap-4 align-top">
            <span>Команда</span>
            <span
              className="team-count-pill inline-flex items-center justify-center rounded-full bg-[#eef1f5] px-4 py-2 text-[#6b7280]"
              style={{
                fontSize: "14px",
                fontWeight: 400,
                letterSpacing: "-0.01em",
                lineHeight: 1,
              }}
            >
              58 человек
            </span>
          </span>
        </h2>
      </div>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 md:grid-cols-3 md:gap-x-8 md:gap-y-20">
        {visible.map((m, i) => (
          <li
            key={`${m.name}-${i}`}
            className="group"
          >
            <div
              className="relative w-full overflow-hidden bg-neutral-100"
              style={{ aspectRatio: "4 / 5" }}
            >
              <img
                src={m.photo ?? AVATAR_URL}
                alt={`${m.name}, ${m.role}`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-6 flex flex-col gap-1">
              <div
                className="text-foreground"
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(25px, 1.9vw, 33px)",
                  letterSpacing: "-0.025em",
                  lineHeight: 1.05,
                }}
              >
                {m.name}
              </div>
              <div
                className="text-[#8a8a8a]"
                style={{
                  fontWeight: 400,
                  fontSize: "clamp(18px, 1.22vw, 22px)",
                  letterSpacing: "-0.01em",
                  lineHeight: 1.25,
                }}
              >
                {m.role}
              </div>
            </div>
          </li>
        ))}

        {showButton ? (
          <li>
            <button
              type="button"
              onClick={() => {
                setBatchFrom(photoCount);
                setClicks((c) => c + 1);
              }}
              className="group/more relative flex w-full flex-col items-center justify-between border border-[#0a0a0a] bg-[#0a0a0a] p-8 text-white transition-colors hover:bg-[#f2f2f2] hover:text-[#0a0a0a] md:p-10"
              style={{ aspectRatio: "4 / 5" }}
            >
              <span className="flex flex-1 flex-col items-center justify-center gap-2">
                <span
                  data-no-count
                  style={{
                    fontWeight: 500,
                    fontSize: "clamp(73px, 8vw, 141px)",
                    letterSpacing: "-0.04em",
                    lineHeight: 0.95,
                  }}
                >
                  +{remaining}
                </span>
                <span
                  style={{
                    fontWeight: 500,
                    fontSize: "clamp(29px, 2.2vw, 41px)",
                    letterSpacing: "-0.025em",
                    lineHeight: 1,
                  }}
                >
                  {pluralEmployees(remaining)}
                </span>
              </span>
              <span className="relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-current py-3 pl-6 pr-2 md:py-4 md:pl-8 md:pr-3">
                <span
                  className="relative block overflow-hidden"
                  style={{
                    fontWeight: 500,
                    fontSize: "clamp(17px, 1.18vw, 20px)",
                    lineHeight: 1.1,
                    letterSpacing: "-0.01em",
                  }}
                >
                  <span className="block transition-transform duration-500 group-hover/more:-translate-y-full">
                    Показать ещё
                  </span>
                  <span className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover/more:translate-y-0">
                    Показать ещё
                  </span>
                </span>
                <span className="relative grid h-9 w-9 shrink-0 overflow-hidden place-items-center rounded-full bg-white text-[#0a0a0a] transition-colors group-hover/more:bg-[#0a0a0a] group-hover/more:text-white md:h-11 md:w-11">
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-500 group-hover/more:translate-y-[200%] md:h-5 md:w-5"
                    strokeWidth={1.75}
                  />
                  <ArrowDown
                    className="absolute h-4 w-4 -translate-y-[200%] transition-transform duration-500 group-hover/more:translate-y-0 md:h-5 md:w-5"
                    strokeWidth={1.75}
                  />
                </span>
              </span>
            </button>
          </li>
        ) : (
          <li>
            <div
              className="relative flex w-full flex-col items-center justify-center border border-[#0a0a0a] bg-[#0a0a0a] p-8 text-white md:p-10"
              style={{ aspectRatio: "4 / 5" }}
            >
              <span
                data-no-count
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(73px, 8vw, 141px)",
                  letterSpacing: "-0.04em",
                  lineHeight: 0.95,
                }}
              >
                +{remaining}
              </span>
              <span
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(29px, 2.2vw, 41px)",
                  letterSpacing: "-0.025em",
                  lineHeight: 1,
                }}
              >
                {pluralEmployees(remaining)}
              </span>
            </div>
          </li>
        )}
      </ul>
    </section>
  );
}



// —— Life inside the team ————————————————————————————————————
function LifeInside() {
  return (
    <section className="w-full border-t border-foreground/15">
      <div className="grid grid-cols-1 gap-10 px-6 pt-[100px] md:grid-cols-12 md:gap-16 md:px-10 md:pt-[140px]">
        <div className="md:col-span-5">
          <h2
            className="text-foreground"
            style={{
              fontWeight: 500,
              fontSize: "clamp(45px, 5vw, 89px)",
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
            }}
          >
            Наша жизнь<br />внутри команды
          </h2>
        </div>
        <div className="md:col-span-7">
          <p
            className="max-w-[540px] text-[#666]"
            style={{ fontWeight: 400, fontSize: "21px", lineHeight: 1.4, letterSpacing: "-0.015em" }}
          >
            Корпоративы у костра, поездки на озеро, кальяны и песни под гитару, внутренние
            хакатоны и школьные выпускные. Смотрим, как выглядит студия по будням и в неформальной
            обстановке.
          </p>
        </div>
      </div>

      <div className="lv-life-marquee mt-16 w-full overflow-hidden md:mt-24">
        <div
          className="flex w-max animate-[life-marquee_60s_linear_infinite] gap-4 md:gap-6"
          style={{ willChange: "transform", transform: "translateZ(0)", backfaceVisibility: "hidden" }}
        >
          {[...LIFE_PHOTOS, ...LIFE_PHOTOS].map((src, i) => (
            <div
              key={i}
              className="lv-life-item relative h-[520px] w-[300px] shrink-0 overflow-hidden bg-neutral-100 md:h-[820px] md:w-auto"
            >
              <img
                src={src}
                alt="Жизнь студии"
                loading="eager"
                decoding="async"
                draggable={false}
                className="block h-full w-full object-cover md:w-auto md:object-contain"
              />
            </div>
          ))}
        </div>
      </div>


      <div className="h-[140px] md:h-[200px]" />

      <style>{`
        @keyframes life-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
