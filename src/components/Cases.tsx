import { byName, captionRole } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Play, X, ArrowUpRight, Award, Star, Trophy, Sparkles } from "lucide-react";

/**
 * Award coins that start stacked behind the first coin, then fan out
 * into their final row when the card scrolls into view.
 */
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
  // Coin size + gap must match the classes below (w-20 md:w-24, gap-3 = 12px)
  const COIN = 80;   // sm
  const COIN_MD = 96; // md
  const GAP = 12;

  return (
    <div
      ref={ref}
      className="lv-award-coins absolute right-5 top-5 flex items-center justify-end"
    >
      {awards.map((a, i) => {
        const Icon = a.icon;
        // Reversed index from the right — right-most coin (last) is index 0
        // in the visual "top of the stack" sense, so it stays put and the
        // earlier coins slide out to the left.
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
              // Stacked state: all coins translated onto the right-most one.
              // Revealed: 0 — natural flex position. Negative margin creates
              // the collapsed stack; when revealed we clear it to reveal gaps.
              transform: revealed
                ? "translateX(0)"
                : `translateX(${fromRight * step}px)`,
              marginLeft: i === 0 ? 0 : GAP,
              // Larger step on md — override via CSS variable so md matches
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

type AwardMark = { icon: typeof Award; count: number; label: string };

type Case = {
  id: string;
  client: string;
  title: string;
  description: string;
  awards: AwardMark[];
  cover: string; // video url (mp4)
  webm?: string;
  poster: string;
  video?: string; // designer talk-through, vertical
  designer: { name: string; role: string; avatar: string };
};

const cases: Case[] = [
  {
    id: "rudn",
    client: "RUDN",
    title: "Библиотека и ЛК для РУДН",
    description:
      "Новый сайт и большие личные кабинеты студентов, преподавателей и администрации, интегрированные со всеми внутренними системами университета",
    awards: [],
    cover: CASE_MEDIA.rudn.mp4,
    webm: CASE_MEDIA.rudn.webm,
    poster: CASE_MEDIA.rudn.poster,
    video: "/media/698685c8-1f62-4457-90b2-80be64faff65/odnoy.mp4",
    designer: { name: byName("Анастасия").name, role: captionRole(byName("Анастасия").role), avatar: byName("Анастасия").photo },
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
    cover: CASE_MEDIA.s7.mp4,
    webm: CASE_MEDIA.s7.webm,
    poster: CASE_MEDIA.s7.poster,
    designer: { name: byName("Мария").name, role: captionRole(byName("Мария").role), avatar: byName("Мария").photo },
  },
  {
    id: "cupis",
    client: "Единый ЦУПИС",
    title: "Поддержка проектов ЕДИНЫЙ ЦУПИС",
    description:
      "Перенесли основной сайт ЕДИНЫЙ ЦУПИС с самописной CMS на 1С-Битрикс. Сайт в реестре ЦБ, работаем по SLA: еженедельный мониторинг безопасности, обновления, docker-контейнеры и автодеплой",
    awards: [],
    cover: CASE_MEDIA.cupis.mp4,
    webm: CASE_MEDIA.cupis.webm,
    poster: CASE_MEDIA.cupis.poster,
    designer: { name: byName("Ольга").name, role: captionRole(byName("Ольга").role), avatar: byName("Ольга").photo },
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
    cover: CASE_MEDIA.yandex.mp4,
    webm: CASE_MEDIA.yandex.webm,
    poster: CASE_MEDIA.yandex.poster,
    designer: { name: byName("Илья").name, role: captionRole(byName("Илья").role), avatar: byName("Илья").photo },
  },
  {
    id: "alfacapital",
    client: "Альфа Капитал",
    title: "Альфа-капитал и Госуслуги",
    description:
      "Интегрировали подачу заявок напрямую с Госуслугами: данные подтягиваются автоматически, кредитная история и задолженности видны сразу — первичный скоринг в онлайне",
    awards: [],
    cover: CASE_MEDIA.alfacapital.mp4,
    webm: CASE_MEDIA.alfacapital.webm,
    poster: CASE_MEDIA.alfacapital.poster,
    video: "/media/698685c8-1f62-4457-90b2-80be64faff65/odnoy.mp4",
    designer: { name: byName("Валерий").name, role: captionRole(byName("Валерий").role), avatar: byName("Валерий").photo },
  },
  {
    id: "dalreftrans",
    client: "Дальрефтранс",
    title: "Корпоративный сайт для FESCO",
    description:
      "Обновление и масштабирование сайта транспортной компании группы FESCO: десятки разделов, калькулятор доставки, расписание и трекинг грузов через интеграции с внутренними системами",
    awards: [],
    cover: CASE_MEDIA.dalreftrans.mp4,
    webm: CASE_MEDIA.dalreftrans.webm,
    poster: CASE_MEDIA.dalreftrans.poster,
    designer: { name: byName("Екатерина").name, role: captionRole(byName("Екатерина").role), avatar: byName("Екатерина").photo },
  },
];


const CASE_ROUTES: Record<string, string> = {
  rudn: "/cases/rudn",
  cupis: "/cases/cupis",
  s7: "/cases/s7",
  tishina: "/cases/tishina",
  dalreftrans: "/cases/dalreftrans",
  alfacapital: "/cases/alfacapital",
  yandex: "/cases/yandex",
  inpro: "/cases/inpro",
  vtb: "/cases/vtb",
  vodabro: "/cases/vodabro",
  urban: "/cases/urban",
  neostack: "/cases/neostack",
  realships: "/cases/realships",
  volta: "/cases/volta",
  axoft: "/cases/axoft",
};

function CaseCard({ c, onPlay }: { c: Case; onPlay: (c: Case) => void }) {
  const route = CASE_ROUTES[c.id];
  const coverClass =
    "group relative block aspect-[5/4] w-full overflow-hidden rounded-[22px] bg-neutral-900 transition-shadow duration-500 group-hover:shadow-[0_0_40px_rgba(0,0,0,0.15)] md:rounded-[28px]";
  const CoverLink = ({ children }: { children: React.ReactNode }) =>
    route ? (
      <Link to={route} className={coverClass}>
        {children}
      </Link>
    ) : (
      <a href={`#case-${c.id}`} className={coverClass}>
        {children}
      </a>
    );
  return (
    <article className="lv-case-card mx-auto flex w-[95%] flex-col">
      {/* Preview — chulakov-tight proportions, plenty of air */}
      <CoverLink>
        <CoverVideo
          mp4={c.cover}
          webm={c.webm}
          poster={c.poster}
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out will-change-transform group-hover:scale-[1.04] ${c.id === "astralinux" ? "lv-cover-astra" : ""}`}
        />


        {/* Client tag */}
        <span
          className="absolute left-4 top-4 rounded-full bg-white/12 px-3 py-1.5 uppercase text-white backdrop-blur-md ring-1 ring-white/20"
          style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.14em" }}
        >
          {c.client}
        </span>

        {/* Hover overlay with CTA */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <span
            className="lv-cta-circle grid h-[180px] w-[180px] place-items-center rounded-full bg-white text-center text-[#0a0a0a] transition-transform duration-500 scale-90 group-hover:scale-100 md:h-[230px] md:w-[230px]"
            style={{
              fontWeight: 400,
              fontSize: "clamp(18px, 1.35vw, 21px)",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            <span className="flex flex-col items-center gap-3">
              <ArrowUpRight className="h-[52px] w-[52px] md:h-16 md:w-16" strokeWidth={1.25} />
              <span>Смотреть кейс</span>
            </span>
          </span>
        </div>

        {/* Awards on cover — stacked, fan out on scroll into view */}
        {c.awards.length > 0 && <AwardCoins awards={c.awards} />}


      </CoverLink>

      {/* Footer row — title/description left, designer talk pinned to right edge */}
      <div className="mt-7 flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-10">
        <div className={`min-w-0 flex-1 ${c.video ? "" : "lv-case-textblock"}`}>
          <h3
            className="text-white"
            style={{
              fontWeight: 500,
              fontSize: "clamp(31px, 2.4vw, 45px)",
              lineHeight: 1.08,
              letterSpacing: "-0.028em",
            }}
          >
            {c.title}
          </h3>
          <p
            className="lv-case-desc mt-4 max-w-[980px] text-white/65"
            style={{
              fontSize: "clamp(19px, 1.3vw, 23px)",
              lineHeight: 1.5,
              letterSpacing: "-0.005em",
            }}
          >
            {c.description}
          </p>
        </div>

        {/* Designer talk — pinned right, compact avatar + play */}
        {c.video && (
          <button
            onClick={() => onPlay(c)}
            className="group/talk flex shrink-0 items-stretch gap-3 text-left text-white md:ml-auto md:self-start"
            aria-label={`Рассказ о кейсе — ${c.designer.name}`}
          >
            {/* Left parenthesis */}
            <svg
              aria-hidden="true"
              viewBox="0 0 34 150"
              className="h-12 w-3 self-center text-white/42 md:h-14 md:w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
            >
              <path d="M28 6 C 2 40, 2 110, 28 144" />
            </svg>

            <span className="flex items-center gap-3 py-1">
              <span className="relative block h-[72px] w-[72px] shrink-0 rounded-full border-2 border-white/42 p-[4px] md:h-20 md:w-20">
                <span className="block h-full w-full overflow-hidden rounded-full">
                  <img loading="lazy" decoding="async"
                    src={c.designer.avatar}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-500 group-hover/talk:scale-105"
                  />
                </span>
                <span className="absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full bg-white text-[#0a0a0a] ring-[3px] ring-[#0a0a0a] transition-transform duration-300 group-hover/talk:scale-110 md:h-8 md:w-8">
                  <Play className="ml-0.5 h-3 w-3 fill-[#0a0a0a]" />
                </span>
              </span>

              <span className="flex min-w-0 flex-col gap-1">
                <span
                  className="uppercase text-white/50"
                  style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.18em" }}
                >
                  {c.designer.role}
                </span>
                <span
                  className="text-white"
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

            {/* Right parenthesis */}
            <svg
              aria-hidden="true"
              viewBox="0 0 34 150"
              className="h-12 w-3 self-center text-white/42 md:h-14 md:w-4"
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



export function Cases() {
  const [active, setActive] = useState<Case | null>(null);

  return (
    <section className="relative w-full overflow-hidden bg-[#0a0a0a] py-24 md:py-32">
      {/* Parametr-style hairline grid background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 cases-grid-bg" />

      <div className="relative z-10 px-8 md:px-12">
        {/* Header */}
        <div className="mb-16 flex items-end justify-between md:mb-24">
          <div>
            <span
              className="mb-8 block uppercase text-white/50"
              style={{ fontWeight: 400, fontSize: "12px", letterSpacing: "0.14em" }}
            >
              кейсы / избранное
            </span>
            <h2
              className="text-white"
              style={{
                fontWeight: 500,
                fontSize: "clamp(57px, 6.5vw, 113px)",
                lineHeight: 0.95,
                letterSpacing: "-0.04em",
              }}
            >
              Что мы делали<br />для сильных брендов
            </h2>
          </div>
          <Link
            to="/cases"
            className="hidden items-center gap-3 rounded-full border border-white/25 px-6 py-3 text-white transition-colors hover:bg-white hover:text-[#0a0a0a] md:inline-flex"
            style={{ fontSize: "13px", letterSpacing: "0.04em" }}
          >
            <span className="uppercase">все кейсы</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Grid — chulakov-style: airy gaps, second column offset down */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 md:gap-x-16 md:gap-y-52" data-reveal-stagger="0.1" data-reveal-wrap="2">
          {cases.map((c, i) => (
            <div key={c.id} className={i % 2 === 1 ? "md:mt-32" : ""}>
              <CaseCard c={c} onPlay={setActive} />
            </div>
          ))}
        </div>

        {/* "all cases" CTA — compact pill with sliding arrow */}
        <div className="mt-32 flex justify-center md:mt-40">
          <Link
            to="/cases"
            className="group/allcases relative inline-flex items-center gap-6 overflow-hidden rounded-full border border-white/25 py-4 pl-8 pr-3 text-white transition-colors hover:border-white hover:bg-white hover:text-[#0a0a0a] md:py-5 md:pl-10 md:pr-4"
          >
            <span
              className="relative block overflow-hidden"
              style={{
                fontWeight: 500,
                fontSize: "clamp(18px, 1.2vw, 21px)",
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
              }}
            >
              <span className="block transition-transform duration-500 group-hover/allcases:-translate-y-full">
                Смотреть все кейсы
              </span>
              <span className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover/allcases:translate-y-0">
                Смотреть все кейсы
              </span>
            </span>
            <span className="relative grid h-12 w-12 shrink-0 overflow-hidden place-items-center rounded-full bg-white text-[#0a0a0a] transition-colors group-hover/allcases:bg-[#0a0a0a] group-hover/allcases:text-white md:h-14 md:w-14">
              <ArrowUpRight
                className="h-5 w-5 transition-transform duration-500 group-hover/allcases:translate-x-[200%] group-hover/allcases:-translate-y-[200%] md:h-6 md:w-6"
                strokeWidth={1.75}
              />
              <ArrowUpRight
                className="absolute h-5 w-5 -translate-x-[200%] translate-y-[200%] transition-transform duration-500 group-hover/allcases:translate-x-0 group-hover/allcases:translate-y-0 md:h-6 md:w-6"
                strokeWidth={1.75}
              />
            </span>
          </Link>
        </div>
      </div>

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
    </section>
  );
}
