import { CLIENT_LOGOS } from "@/data/clientLogos";
import { byName, captionRole } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Play, X, ArrowUpRight, ArrowDown, Award, Star, Trophy, Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import tishinaHero from "@/assets/cases/tishina-hero.webp";

const LOGOS: Array<{ name: string; url: string }> = CLIENT_LOGOS;

function ClientsHorizontalMarquee() {
  const items = [...LOGOS, ...LOGOS, ...LOGOS];
  const doubled = [...items, ...items];
  return (
    <div
      className="hidden md:block"
      style={{
        overflow: "hidden",
        maskImage:
          "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
      }}
      aria-hidden="true"
    >
      <div className="marquee-track marquee-left flex items-center">
        {doubled.map((logo, i) => (
          <span
            key={`${logo.name}-${i}`}
            className="mx-9 flex h-[67px] shrink-0 items-center md:h-[77px]"
          >
            <img loading="lazy" decoding="async"
              src={logo.url}
              alt=""
              draggable={false}
              className="h-full w-auto max-w-[214px] object-contain opacity-75 grayscale"



            />
          </span>
        ))}
      </div>
    </div>
  );
}



export const Route = createFileRoute("/cases/")({
  head: () => ({
    meta: [
      { title: "Кейсы — портфолио Студии Т: сайты, сервисы и мобильные приложения" },
      {
        name: "description",
        content:
          "Портфолио Студии Т: сайты, сервисы, мобильные приложения, брендинг, реклама и соцсети. Делаем digital на стыке технологий и креатива с множеством интеграций — за 17 лет помогли ~400 компаниям.",
      },
      { property: "og:title", content: "Кейсы — портфолио Студии Т: сайты, сервисы и мобильные приложения" },
      {
        property: "og:description",
        content: "Избранные проекты Студии Т: цифровые продукты, интерфейсы и сервисы для сильных брендов.",
      },
      { property: "og:url", content: "/cases" },
    ],
    links: [{ rel: "canonical", href: "/cases" }],
  }),
  component: CasesPage,
});

type AwardMark = { icon: typeof Award; count: number; label: string };

type Case = {
  id: string;
  client: string;
  title: string;
  description: string;
  awards: AwardMark[];
  cover: string;
  webm?: string;
  poster: string;
  video?: string;
  designer: { name: string; role: string; avatar: string };
};

const VIDEO_A = "/media/site/cases-a.mp4";
const VIDEO_B = "/media/site/cases-b.mp4";
const TALK_VIDEO = "/media/698685c8-1f62-4457-90b2-80be64faff65/odnoy.mp4";
const AVATAR =
  "/media/site/slide6.webp";


const RAW: Array<Omit<Case, "cover" | "poster" | "video" | "designer">> = [
  {
    id: "rudn",
    client: "RUDN",
    title: "Библиотека и ЛК для РУДН",
    description:
      "Новый сайт и большие личные кабинеты студентов, преподавателей и администрации, интегрированные со всеми внутренними системами университета. Спроектировали с нуля: аналитика, CustDev, особый фокус на удобство и безопасность",
    awards: [],
  },
  {
    id: "s7",
    client: "S7 Airlines",
    title: "Визуалы для S7 Airlines",
    description:
      "Собрали единый цифровой опыт для пассажиров: от подбора рейса до онлайн-регистрации, с быстрым интерфейсом и понятной навигацией",
    awards: [
      { icon: Star, count: 2, label: "Awwwards" },
      { icon: Award, count: 3, label: "Tagline" },
    ],
  },
  {
    id: "cupis",
    client: "Единый ЦУПИС",
    title: "Поддержка проектов ЕДИНЫЙ ЦУПИС",
    description:
      "Перенесли основной сайт ЕДИНЫЙ ЦУПИС с самописной CMS на 1С-Битрикс. Сайт в реестре ЦБ, работаем по SLA: еженедельный мониторинг безопасности, обновления, docker-контейнеры и автодеплой",
    awards: [],
  },
  {
    id: "tishina",
    client: "Тишина",
    title: "Платформа закрытого инвест-клуба",
    description:
      "Закрытое сообщество инвесторов в недвижимость. Платформа работает 24/7, доступна на всех устройствах и с первого дня стала «лицом» клуба в интернете: интеграция с CRM, чат-боты, анимация, трансляции и SMM",
    awards: [
      { icon: Star, count: 2, label: "Awwwards" },
      { icon: Trophy, count: 3, label: "Рейтинг Рунета" },
      { icon: Sparkles, count: 1, label: "CSS Design Awards" },
    ],
  },
  {
    id: "dalreftrans",
    client: "Дальрефтранс",
    title: "Корпоративный сайт для FESCO",
    description:
      "Обновление и масштабирование сайта транспортной компании группы FESCO. Структурировали десятки разделов, встроили калькулятор доставки, расписание и трекинг грузов через интеграции с внутренними системами",
    awards: [],
  },
  {
    id: "alfacapital",
    client: "Альфа Капитал",
    title: "Альфа-капитал и Госуслуги",
    description:
      "Компания тонула в нерелевантных и неправильно заполненных заявках. Интегрировали подачу напрямую с Госуслугами: данные подтягиваются автоматически, кредитная история и задолженности видны сразу — первичный скоринг в онлайне",
    awards: [],
  },
  {
    id: "yandex",
    client: "Яндекс",
    title: "Дизайн-концепция и иллюстрации для Яндекса",
    description:
      "Разработали дизайн-концепцию и серию иллюстраций, а затем взяли на себя дизайн-поддержку: единый визуальный язык, узнаваемая графика для digital и офлайна и быстрые итерации под задачи команд",
    awards: [
      { icon: Star, count: 2, label: "Awwwards" },
      { icon: Trophy, count: 3, label: "Рейтинг Рунета" },
    ],
  },
  {
    id: "vtb",
    client: "ВТБ Капитал",
    title: "Дизайн публикаций для соцсетей ВТБ Капитал",
    description:
      "Две концепции оформления соцсетей инвестиционного подразделения ВТБ: система из шести рубрик, инфографика, шаблоны для ленты ВКонтакте и вертикальные адаптации под сторис",
    awards: [
      { icon: Trophy, count: 4, label: "Рейтинг Рунета" },
      { icon: Star, count: 2, label: "Awwwards" },
    ],
  },
  {
    id: "axoft",
    client: "Axoft Global",
    title: "AXOFT — контент-платформа и ЛК с SSO",
    description:
      "Новый сайт, контент-платформа и личный кабинет с автоматизацией взаимодействия партнёров, вендоров, клиентов и сотрудников. Единая точка входа SSO и интеграции с CRM, 1С, Microsoft Dynamics и внутренним порталом клиента",
    awards: [],
  },
  {
    id: "vodabro",
    client: "Доставка воды",
    title: "Цифровая трансформация доставки воды",
    description:
      "До проекта — простой лендинг и заказы только по телефону. Сделали удобный интернет-магазин с онлайн-оплатой, личным кабинетом, интеграцией с 1С и корпоративной CRM",
    awards: [],
  },
  {
    id: "urban",
    client: "Urban Development",
    title: "Современный сайт для девелопера",
    description:
      "Реновация, флиппинг, аренда, привлечение инвестиций и управление объектами. Подчеркнули экспертизу компании и упростили взаимодействие через чат-бот с финмоделями и кейсами, разгрузив менеджеров от повторяющихся вопросов",
    awards: [],
  },
  {
    id: "neostack",
    client: "NeoStack",
    title: "Корпоративный сайт IT-компании",
    description:
      "Сайт для компании, разрабатывающей ПО на заказ: выход на новые рынки, автоматический перевод на разные языки, минималистичный дизайн, 3D-анимация, каталог кейсов, отзывы, события и вакансии",
    awards: [],
  },
  {
    id: "realships",
    client: "Real Ships",
    title: "Сайт производителя яхт «Ушаковские Верфи»",
    description:
      "Показываем голландское качество российских яхт через стильный сайт и делаем его основным каналом привлечения клиентов. Каталог продукции, минималистичный дизайн, три языка и презентационные страницы для каждой модели",
    awards: [
      { icon: Star, count: 2, label: "Awwwards" },
      { icon: Sparkles, count: 1, label: "CSS Design Awards" },
    ],
  },
  {
    id: "inpro",
    client: "INPRO",
    title: "INPRO — промо-сайт продукта",
    description:
      "Начали с запроса «нужен простой промо-сайт для выставок» и после интервью декомпозировали в понятные бизнес-задачи: доступно объяснить сложный продукт и технологию, показать технологичность компании, дать быстрый доступ к контактам и мультиязычность для иностранных партнёров",
    awards: [],
  },
  {
    id: "astralinux",
    client: "Astra Linux",
    title: "Конфигуратор продуктов Astra Linux",
    description:
      "Лёгкий и современный корпоративный сайт с подбором продуктов по параметрам и визуализацией решений. Сложный технически, но простой в использовании конфигуратор и калькулятор снизили нагрузку на менеджеров и call-центр",
    awards: [],
  },
  {
    id: "volta",
    client: "Volta Yachts",
    title: "Сайт производителя электрояхт",
    description:
      "Корпоративный сайт для испанской компании, производящей электрические и гибридные яхты: мультиязычность, автоматический перевод, конфигуратор яхт и плавная ненавязчивая анимация",
    awards: [],
  },
];

const DESIGNERS = ["Дмитрий", "Мария", "Ольга", "Илья", "Карина", "Екатерина"].map((n) => {
  const m = byName(n);
  return { name: m.name, role: captionRole(m.role), avatar: m.photo };
});

/** Кейсы, у которых остаётся блок с видео и аватаркой автора. */
const WITH_TALK = new Set(["rudn", "alfacapital"]);

/** Автор видео-рассказа для кейса: РУДН — Анастасия, Альфа-капитал — Валерий. */
const TALK_AUTHOR: Record<string, string> = { rudn: "Анастасия", alfacapital: "Валерий" };

const ORDERED_RAW = RAW;

const CASES: Case[] = ORDERED_RAW.map((r, i) => {
  const media = CASE_MEDIA[r.id];
  const authorName = TALK_AUTHOR[r.id];
  const author = authorName ? byName(authorName) : null;
  return {
    ...r,
    cover: media ? media.mp4 : i % 2 === 0 ? VIDEO_A : VIDEO_B,
    webm: media?.webm,
    poster: media ? media.poster : "",
    video: WITH_TALK.has(r.id) ? TALK_VIDEO : undefined,
    designer: author
      ? { name: author.name, role: captionRole(author.role), avatar: author.photo }
      : { ...DESIGNERS[i % DESIGNERS.length] },
  };
});


const PAGE = 6;


/** Award coins — stacked, fan out on scroll into view. */
function AwardCoins({ awards }: { awards: AwardMark[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setRevealed(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const count = awards.length;
  const COIN = 80;
  const COIN_MD = 96;
  const GAP = 12;

  return (
    <div ref={ref} className="absolute right-5 top-5 flex items-center justify-end">
      {awards.map((a, i) => {
        const Icon = a.icon;
        const fromRight = count - 1 - i;
        const step = COIN + GAP;
        const stepMd = COIN_MD + GAP;
        return (
          <span
            key={i}
            title={a.label}
            className="grid h-20 w-20 place-items-center rounded-full bg-white text-[#0a0a0a] shadow-[0_2px_10px_rgba(0,0,0,0.08)] ring-1 ring-black/5 transition-transform duration-[900ms] md:h-24 md:w-24"
            style={{
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: revealed ? `${fromRight * 90}ms` : "0ms",
              transform: revealed ? "translateX(0)" : `translateX(${fromRight * step}px)`,
              marginLeft: i === 0 ? 0 : GAP,
              ["--stack-step-md" as string]: `${fromRight * stepMd}px`,
              zIndex: count - fromRight,
            }}
          >
            <span className="flex flex-col items-center leading-none">
              <Icon className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1.75} />
              <span
                className="mt-1.5 tabular-nums"
                style={{ fontSize: "15px", fontWeight: 600, letterSpacing: "-0.01em" }}
              >
                ×{a.count}
              </span>
            </span>
          </span>
        );
      })}
    </div>
  );
}

function CaseCard({ c, onPlay }: { c: Case; onPlay: (c: Case) => void }) {
  return (
    <article className="lv-case-card mx-auto flex w-[95%] flex-col">
      {(() => {
        const Wrapper: any = (c.id === "cupis" || c.id === "tishina" || c.id === "rudn" || c.id === "s7" || c.id === "dalreftrans" || c.id === "alfacapital" || c.id === "yandex" || c.id === "vtb" || c.id === "vodabro" || c.id === "urban" || c.id === "neostack" || c.id === "realships" || c.id === "volta" || c.id === "axoft" || c.id === "inpro") ? Link : "a";
        const wrapperProps: any = 
          c.id === "cupis" ? { to: "/cases/cupis" } : 
          c.id === "tishina" ? { to: "/cases/tishina" } : 
          c.id === "rudn" ? { to: "/cases/rudn" } : 
          c.id === "s7" ? { to: "/cases/s7" } : 
          c.id === "dalreftrans" ? { to: "/cases/dalreftrans" } : 
          c.id === "alfacapital" ? { to: "/cases/alfacapital" } : 
          c.id === "yandex" ? { to: "/cases/yandex" } : 
          c.id === "vtb" ? { to: "/cases/vtb" } : 
          c.id === "vodabro" ? { to: "/cases/vodabro" } : 
          c.id === "urban" ? { to: "/cases/urban" } : 
          c.id === "neostack" ? { to: "/cases/neostack" } : 
          c.id === "realships" ? { to: "/cases/realships" } : 
          c.id === "volta" ? { to: "/cases/volta" } : 
          c.id === "axoft" ? { to: "/cases/axoft" } : 
          c.id === "inpro" ? { to: "/cases/inpro" } : 
          { href: `#case-${c.id}` };

        return (
          <Wrapper
            {...wrapperProps}
            className={`group relative block aspect-[5/4] w-full overflow-hidden rounded-[22px] bg-neutral-200 transition-shadow duration-500 group-hover:shadow-[0_0_40px_rgba(0,0,0,0.15)] md:rounded-[28px] ${c.id === "dalreftrans" ? "lv-cover-dalreftrans" : ""}`}
          >
            <CoverVideo mp4={c.cover} webm={c.webm} poster={c.poster} className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out will-change-transform group-hover:scale-[1.04] ${c.id === "astralinux" ? "lv-cover-astra" : ""}`} />
            <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1.5 uppercase text-white backdrop-blur-md ring-1 ring-white/20" style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.14em" }}>{c.client}</span>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="grid h-[180px] w-[180px] place-items-center rounded-full bg-white text-center text-[#0a0a0a] transition-transform duration-500 scale-90 group-hover:scale-100 md:h-[230px] md:w-[230px]" style={{ fontWeight: 400, fontSize: "clamp(18px, 1.35vw, 21px)", lineHeight: 1.2, letterSpacing: "-0.02em" }}>
                <span className="flex flex-col items-center gap-3"><ArrowUpRight className="h-[52px] w-[52px] md:h-16 md:w-16" strokeWidth={1.25} /><span>Смотреть кейс</span></span>

              </span>
            </div>
            {c.awards.length > 0 && <AwardCoins awards={c.awards} />}
          </Wrapper>
        );
      })()}


      <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-10">
        <div className={`min-w-0 flex-1 ${c.video ? "" : "lv-case-textblock"}`}>
          {c.id === "cupis" || c.id === "tishina" || c.id === "rudn" || c.id === "s7" || c.id === "dalreftrans" || c.id === "alfacapital" || c.id === "yandex" || c.id === "vtb" || c.id === "vodabro" || c.id === "urban" || c.id === "neostack" || c.id === "realships" || c.id === "volta" || c.id === "axoft" || c.id === "inpro" ? (
            <Link
              to={
                c.id === "cupis" ? "/cases/cupis" : 
                c.id === "tishina" ? "/cases/tishina" : 
                c.id === "rudn" ? "/cases/rudn" : 
                c.id === "s7" ? "/cases/s7" : 
                c.id === "alfacapital" ? "/cases/alfacapital" : 
                c.id === "yandex" ? "/cases/yandex" : 
                c.id === "vtb" ? "/cases/vtb" : 
                c.id === "vodabro" ? "/cases/vodabro" : 
                c.id === "urban" ? "/cases/urban" : 
                c.id === "neostack" ? "/cases/neostack" : 
                c.id === "realships" ? "/cases/realships" : 
                c.id === "volta" ? "/cases/volta" : 
                c.id === "axoft" ? "/cases/axoft" : 
                c.id === "inpro" ? "/cases/inpro" : 
                "/cases/dalreftrans"
              }

              className="block cursor-pointer transition-opacity duration-200 hover:opacity-70"
            >
              <h3
                className="text-[#0a0a0a]"
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(31px, 2.4vw, 45px)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.028em",
                }}
              >
                {c.title}
              </h3>
            </Link>
          ) : (
            <a
              href={`#case-${c.id}`}
              className="block cursor-pointer transition-opacity duration-200 hover:opacity-70"
            >
              <h3
                className="text-[#0a0a0a]"
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(31px, 2.4vw, 45px)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.028em",
                }}
              >
                {c.title}
              </h3>
            </a>
          )}

          <p
            className="lv-case-desc mt-4 max-w-[980px] text-[#0a0a0a]/65"
            style={{
              fontSize: "clamp(19px, 1.3vw, 23px)",
              lineHeight: 1.5,
              letterSpacing: "-0.005em",
            }}
          >
            {c.description}
          </p>

        </div>

        {c.video && (
          <button
            onClick={() => onPlay(c)}
            className="group/talk flex shrink-0 items-stretch gap-3 text-left text-[#0a0a0a] md:ml-auto md:self-start"
            aria-label={`Рассказ о кейсе — ${c.designer.name}`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 34 150"
              className="h-12 w-3 self-center text-black/40 md:h-14 md:w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
            >
              <path d="M28 6 C 2 40, 2 110, 28 144" />
            </svg>

            <span className="flex items-center gap-3 py-1">
              <span className="relative block h-[72px] w-[72px] shrink-0 rounded-full border-2 border-black/40 p-[4px] md:h-20 md:w-20">
                <span className="block h-full w-full overflow-hidden rounded-full">
                  <img loading="lazy" decoding="async"
                    src={c.designer.avatar}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-500 group-hover/talk:scale-105"
                  />
                </span>
                <span className="absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full bg-[#0a0a0a] text-white ring-[3px] ring-white transition-transform duration-300 group-hover/talk:scale-110 md:h-8 md:w-8">
                  <Play className="ml-0.5 h-3 w-3 fill-white" />
                </span>
              </span>

              <span className="flex min-w-0 flex-col gap-1">
                <span
                  className="uppercase text-black/50"
                  style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.18em" }}
                >
                  {c.designer.role}
                </span>
                <span
                  className="text-[#0a0a0a]"
                  style={{
                    fontSize: "clamp(17px, 1.06vw, 19px)",
                    fontWeight: 600,
                    lineHeight: 1.25,
                    letterSpacing: "-0.015em",
                  }}
                >
                  {c.designer.name}
                </span>
              </span>

            </span>

            <svg
              aria-hidden="true"
              viewBox="0 0 34 150"
              className="h-12 w-3 self-center text-black/40 md:h-14 md:w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
            >
              <path d="M6 6 C 32 40, 32 110, 6 144" />
            </svg>
          </button>
        )}
      </div>
    </article>
  );
}

const STEP = 2;

function CasesPage() {
  const [visible, setVisible] = useState(PAGE);
  const [active, setActive] = useState<Case | null>(null);
  const [loading, setLoading] = useState(false);
  const [, setBatchFrom] = useState(0);
  const [auto, setAuto] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const shown = CASES.slice(0, visible);
  const hasMore = visible < CASES.length;

  const loadMore = () => {
    if (!hasMore || loading) return;
    setLoading(true);
    // Small delay so the button animation reads before layout jumps
    setTimeout(() => {
      setBatchFrom(visible);
      setVisible((v) => Math.min(v + STEP, CASES.length));
      setAuto(true);
      setLoading(false);
    }, 350);
  };

  // After the first click the rest streams in two-by-two as you scroll.
  useEffect(() => {
    if (!auto || !hasMore) return;
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        setVisible((v) => {
          if (v >= CASES.length) return v;
          setBatchFrom(v);
          return Math.min(v + STEP, CASES.length);
        });
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [auto, hasMore, visible]);


  return (
    <>
      <Header />
      <main className="relative w-full overflow-hidden bg-white text-[#0a0a0a]">
        <div className="h-[60px] lg:h-[90px]" />

        <section className="relative w-full py-24 md:py-32">
          <div className="relative z-10 px-8 md:px-12">
            {/* Header */}
            <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between md:gap-16" style={{ marginBottom: "calc(6rem + 50px)" }}>
              <div className="shrink-0">
                <span
                  className="mb-8 block uppercase text-black/50"
                  style={{ fontWeight: 400, fontSize: "12px", letterSpacing: "0.14em" }}
                >
                  кейсы / все проекты
                </span>
                <h1
                  className="text-[#0a0a0a]"
                  style={{
                    fontWeight: 500,
                    fontSize: "clamp(57px, 6.5vw, 113px)",
                    lineHeight: 0.95,
                    letterSpacing: "-0.04em",
                  }}
                >
                  Мы гордимся каждым<br />сделанным проектом
                </h1>
              </div>

              <div className="min-w-0 flex-1 md:pb-6" style={{ paddingTop: 120 }}>
                <ClientsHorizontalMarquee />
              </div>

            </div>



            {/* Grid — chulakov-style airy gaps, second column offset down */}
            <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 md:gap-x-16 md:gap-y-52">

              {shown.map((c, i) => (
                <div
                  key={c.id}
                  className={`${i % 2 === 1 ? "md:mt-32" : ""}`}
                >
                  <CaseCard c={c} onPlay={setActive} />
                </div>
              ))}
            </div>

            {/* Sentinel — streams the remaining cases two at a time */}
            <div ref={sentinelRef} aria-hidden="true" className="h-px w-full" />

            {/* Load more — same pill as home CTA but with a down arrow */}
            {hasMore && !auto && (
              <div className="mt-32 flex justify-center md:mt-40">
                <button
                  type="button"
                  onClick={loadMore}
                  disabled={loading}
                  className="group/more relative inline-flex items-center gap-6 overflow-hidden rounded-full border border-black/25 py-4 pl-8 pr-3 text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white disabled:opacity-70 md:py-5 md:pl-10 md:pr-4"
                >
                  <span
                    className="relative block overflow-hidden"
                    style={{
                      fontWeight: 500,
                      fontSize: "clamp(19px, 1.35vw, 23px)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    <span className="block transition-transform duration-500 group-hover/more:-translate-y-full">
                      {loading ? "Загружаем…" : "Загрузить ещё"}
                    </span>
                    <span className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover/more:translate-y-0">
                      {loading ? "Загружаем…" : "Загрузить ещё"}
                    </span>
                  </span>
                  <span className="relative grid h-12 w-12 shrink-0 overflow-hidden place-items-center rounded-full bg-[#0a0a0a] text-white transition-colors group-hover/more:bg-white group-hover/more:text-[#0a0a0a] md:h-14 md:w-14">
                    <ArrowDown
                      className="h-5 w-5 transition-transform duration-500 group-hover/more:translate-y-[200%] md:h-6 md:w-6"
                      strokeWidth={1.75}
                    />
                    <ArrowDown
                      className="absolute h-5 w-5 -translate-y-[200%] transition-transform duration-500 group-hover/more:translate-y-0 md:h-6 md:w-6"
                      strokeWidth={1.75}
                    />
                  </span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Designer story modal */}
        {active && (
          <div
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setActive(null)}
          >
            <button
              onClick={() => setActive(null)}
              aria-label="Закрыть"
              className="absolute right-6 top-6 text-white/80 transition-colors duration-300 ease-out hover:text-white"
            >
              <X className="h-8 w-8" />
            </button>
            <div className="flex flex-col items-center gap-4">
              <video
                className="aspect-[9/16] h-[80vh] w-auto rounded-2xl bg-neutral-900 object-cover shadow-2xl"
                src={active.video}
                poster={active.designer.avatar}
                autoPlay
                controls
                playsInline
                onClick={(e) => e.stopPropagation()}
              />
              <div className="text-center text-white">
                <div
                  className="uppercase text-white/50"
                  style={{ fontSize: "11px", letterSpacing: "0.16em" }}
                >
                  {active.client}
                </div>
                <div className="mt-1" style={{ fontSize: "15px", fontWeight: 500 }}>
                  {active.designer.name}, {active.designer.role}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
