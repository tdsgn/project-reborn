import { createFileRoute } from "@tanstack/react-router";
import {
  Asterisk,
  Award,
  Star,
  Trophy,
  Medal,
  Sparkles,
  Crown,
  Zap,
  ArrowUpRight,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import goldStarAsset from "@/assets/gold-star-v2.mp4.asset.json";
import silverStarAsset from "@/assets/silver-star-v2.mp4.asset.json";

export const Route = createFileRoute("/awards")({
  head: () => ({
    meta: [
      { title: "Награды — Студия Т в рейтингах и конкурсах digital" },
      {
        name: "description",
        content:
          "127 наград международных и федеральных отраслевых конкурсов: Awwwards, CSS Design Awards, Tagline, Золотой сайт, Рейтинг Рунета. Студия Т входит в сотню лучших разработчиков России и 40 самых известных SMM-агентств.",
      },
      { property: "og:title", content: "Награды — Студия Т в рейтингах и конкурсах digital" },
      {
        property: "og:description",
        content:
          "127 наград Студии Т в международных и федеральных конкурсах: Awwwards, CSSDA, Tagline, Рейтинг Рунета и другие.",
      },
      { property: "og:url", content: "/awards" },
    ],
    links: [{ rel: "canonical", href: "/awards" }],
  }),
  component: AwardsPage,
});

// ————————————————————————————————————————————————————————————
// Data
// ————————————————————————————————————————————————————————————

type Medalist = {
  place: "Золото" | "Серебро" | "Бронза" | "Спецприз";
  project: string;
  award: string;
  year: number;
};

const MEDALS: Medalist[] = [
  { place: "Золото", project: "Веземтопливо", award: "Золотой сайт · Лучший сайт в сфере логистики", year: 2016 },
  { place: "Золото", project: "Детский вопрос", award: "Золотой сайт · Лучший детский сайт", year: 2016 },
  { place: "Серебро", project: "Одной ногой", award: "Tagline · Народное голосование", year: 2019 },
  { place: "Серебро", project: "Итоги года", award: "Золотой сайт · Лучший лендинг", year: 2017 },
  { place: "Серебро", project: "Сахар в норме", award: "Рейтинг Рунета · Красота и здоровье", year: 2018 },
  { place: "Серебро", project: "Beauty Up", award: "Золотой сайт · Лучшее приложение", year: 2021 },
];

type Ranking = { place: string; caption: string; source: string; href: string };

const RANKINGS: Ranking[] = [
  {
    place: "2 место",
    caption: "В рейтинге дизайн-агентств по образованию",
    source: "CMSmagazine",
    href: "https://cmsmagazine.ru/creators/tomsk/",
  },
  {
    place: "3 место",
    caption: "В рейтинге SMM-компаний для IT",
    source: "Рейтинг Рунета",
    href: "https://ratingruneta.ru/smm/it-organizations-associations-clusters-communities/",
  },
  {
    place: "4 место",
    caption: "В рейтинге поддержки сервисов финансового сектора",
    source: "Рейтинг Рунета",
    href: "https://ratingruneta.ru/web-support/fintech-cryptocurrencies-services/",
  },
  {
    place: "10 место",
    caption: "В рейтинге разработчиков сайтов финансового сектора",
    source: "Рейтинг Рунета",
    href: "https://ratingruneta.ru/web/investments/",
  },
  {
    place: "24 место",
    caption: "В рейтинге разработчиков сервисов и порталов",
    source: "Лайкни",
    href: "https://ratingruneta.ru/web/portal/",
  },
  {
    place: "32 место",
    caption: "В рейтинге разработчиков сайтов",
    source: "Рейтинг Рунета",
    href: "https://ratingruneta.ru/web/",
  },
  {
    place: "43 место",
    caption: "В рейтинге лучших дизайн-студий",
    source: "Тэглайн",
    href: "https://tagline.ru/design-studios-rating/",
  },
  {
    place: "88 место",
    caption: "В рейтинге лучших веб-разработчиков",
    source: "Тэглайн",
    href: "https://tagline.ru/web-developers-integrators-rating/",
  },
];

type CategoryItem = { project: string; note: string; year?: number; href?: string };
type Category = {
  key: string;
  icon: typeof Asterisk;
  count: number;
  label: string;
  items: CategoryItem[];
};

const CATEGORIES: Category[] = [
  {
    key: "awwwards",
    icon: Star,
    count: 8,
    label: "Awwwards",
    items: [
      { project: "Чёрное молоко", note: "Honorable Mention", year: 2020, href: "https://likemilk.site/" },
      { project: "Одной ногой", note: "Honorable Mention", year: 2019, href: "http://odnoinogoi.ru/" },
      { project: "Gesjaa", note: "Honorable Mention", year: 2019, href: "https://gesjaa.xyz/" },
      { project: "Moscow Times", note: "Honorable Mention", year: 2018 },
      { project: "Квадро", note: "Honorable Mention", year: 2018 },
      { project: "Сахар в норме", note: "Honorable Mention", year: 2018 },
      { project: "Итоги года 2017", note: "Honorable Mention", year: 2017 },
      { project: "Studio T", note: "Honorable Mention", year: 2017 },
    ],
  },
  {
    key: "cssda",
    icon: Sparkles,
    count: 9,
    label: "CSS Design Awards",
    items: [
      { project: "Студия Т", note: "Special Kudos", year: 2021 },
      { project: "Чёрное молоко", note: "Site of the Day", year: 2020 },
      { project: "Одной ногой", note: "Site of the Day", year: 2019 },
      { project: "Moscow Times", note: "Special Kudos", year: 2018 },
      { project: "Квадро", note: "Special Kudos", year: 2018 },
      { project: "re:market", note: "Special Kudos", year: 2018 },
      { project: "Сахар в норме", note: "Special Kudos", year: 2018 },
      { project: "Итоги года 2017", note: "Special Kudos", year: 2017 },
      { project: "Studio T", note: "Special Kudos", year: 2017 },
    ],
  },
  {
    key: "tagline",
    icon: Award,
    count: 8,
    label: "Tagline",
    items: [
      { project: "Студия Т", note: "89 место, Рейтинг digital production России", year: 2019 },
      { project: "Одной ногой", note: "Серебро, Народное голосование", year: 2019 },
      { project: "Одной ногой", note: "Бронза, Лучший продукт среди агентств", year: 2019 },
      { project: "Студия Т", note: "80 место, Рейтинг дизайн-студий", year: 2019 },
      { project: "Moscow Times", note: "Бронза, Лучший сайт СМИ", year: 2018 },
      { project: "Студия Т", note: "95 место, Рейтинг digital production", year: 2018 },
      { project: "Студия Т", note: "80 место, Рейтинг дизайн-студий", year: 2018 },
      { project: "Студия Т", note: "Серебро, Лучший собственный сайт агентства", year: 2016 },
    ],
  },
  {
    key: "goldsite",
    icon: Medal,
    count: 5,
    label: "Золотой сайт",
    items: [
      { project: "Beauty Up", note: "Серебро, Лучшее приложение красоты и здоровья", year: 2021 },
      { project: "Итоги года", note: "Серебро, Лучший лендинг", year: 2017 },
      { project: "Веземтопливо", note: "Золото, Лучший сайт в сфере логистики", year: 2016 },
      { project: "Детский вопрос", note: "Золото, Лучший детский сайт", year: 2016 },
      { project: "Детский вопрос", note: "Спецприз, Лучший детский сайт", year: 2016 },
    ],
  },
  {
    key: "behance",
    icon: Zap,
    count: 2,
    label: "Behance",
    items: [
      { project: "World Logistics Center", note: "Featured on Interaction", year: 2019 },
      { project: "World Logistics Center", note: "Featured on AIGA", year: 2019 },
    ],
  },
  {
    key: "runet",
    icon: Trophy,
    count: 10,
    label: "Рейтинг Рунета",
    items: [
      { project: "Студия Т", note: "79 место, Рейтинг веб-студий", year: 2020 },
      { project: "Студия Т", note: "16 место, Самые креативные студии", year: 2020 },
      { project: "Студия Т", note: "27 место, Самые креативные студии", year: 2019 },
      { project: "Сахар в норме", note: "2 место, Красота и здоровье", year: 2018 },
      { project: "Студия Т", note: "47 место, Самые креативные студии", year: 2017 },
      { project: "Студия Т", note: "1 место по Томску, Интернет-магазины", year: 2017 },
      { project: "Студия Т", note: "52 место, Дизайн и реклама", year: 2016 },
      { project: "Студия Т", note: "52 место, Электронная коммерция", year: 2016 },
      { project: "Студия Т", note: "9 место по Сибири, Интернет-магазины", year: 2014 },
      { project: "Студия Т", note: "74 место по России, Интернет-магазины", year: 2014 },
    ],
  },
  {
    key: "other",
    icon: Crown,
    count: 10,
    label: "Остальное",
    items: [
      { project: "Ruward", note: "74 место, Digital Design & Creative" },
      { project: "Открытие", note: "2 место, Лучший сайт «Нефтехимтрейдер»", year: 2017 },
      { project: "French Design", note: "Site du jour", year: 2016 },
      { project: "Best CSS", note: "Site of the Day", year: 2016 },
      { project: "CSS Light", note: "Featured of the Day", year: 2016 },
      { project: "CSS Reel", note: "Site of the Day", year: 2016 },
      { project: "Boostlizer", note: "Booster of the Day" },
      { project: "CSS Nectar", note: "Site of the Day" },
      { project: "Web Guru Awards", note: "Guru of the Day" },
      { project: "Design Nominees", note: "Site of the Day" },
    ],
  },
];

// ————————————————————————————————————————————————————————————
// Bits
// ————————————————————————————————————————————————————————————

const HERO_H1: React.CSSProperties = {
  fontWeight: 500,
  fontSize: "clamp(73px, 12vw, 221px)",
  lineHeight: 0.9,
  letterSpacing: "-0.05em",
};

const SECTION_H2: React.CSSProperties = {
  fontWeight: 500,
  fontSize: "clamp(57px, 6.5vw, 113px)",
  lineHeight: 0.95,
  letterSpacing: "-0.04em",
};

const EYEBROW: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: 500,
  letterSpacing: "0.18em",
};

/** Coin-stack chip lifted from the home page (Numbers.tsx) — one ring per award, capped at 5. */
function AwardChip({
  icon: Icon,
  count,
  label,
}: {
  icon: typeof Asterisk;
  count: number;
  label: string;
}) {
  const ringSize = 104;
  const offset = 22;
  const shown = Math.min(count, 5);
  const rings = Array.from({ length: shown });
  const stackWidth = ringSize + offset * (shown - 1);

  return (
    <div className="lv-award-chip flex flex-col gap-6 p-8 md:p-10">
      <div className="flex items-center gap-5">
        <div
          className="lv-award-coinstack relative shrink-0"
          style={{ height: `${ringSize}px`, width: `${stackWidth}px` }}
        >
          {rings.map((_, idx) => {
            const i = shown - 1 - idx;
            return (
              <div
                key={i}
                className="absolute top-0 grid place-items-center rounded-full border border-foreground bg-background"
                style={{
                  left: `${i * offset}px`,
                  height: `${ringSize}px`,
                  width: `${ringSize}px`,
                  zIndex: shown - i,
                }}
              >
                {i === 0 && <Icon className="h-10 w-10 text-foreground" strokeWidth={1.5} />}
              </div>
            );
          })}
        </div>
        <span
          className="lv-award-count text-foreground"
          style={{
            fontWeight: 500,
            fontSize: "40px",
            lineHeight: 1,
            letterSpacing: "-0.03em",
          }}
        >
          ×{count}
        </span>
      </div>
      <span
        className="text-foreground"
        style={{
          fontWeight: 500,
          fontSize: "clamp(21px, 1.6vw, 27px)",
          lineHeight: 1.25,
          letterSpacing: "-0.015em",
        }}
      >
        {label}
      </span>
    </div>
  );
}

function MedalStack({ place }: { place: Medalist["place"] }) {
  // Editorial block: solid for gold, outlined for silver/bronze/spec.
  const digit =
    place === "Золото"
      ? "01"
      : place === "Серебро"
      ? "02"
      : place === "Бронза"
      ? "03"
      : "★";
  const label =
    place === "Золото"
      ? "Gold"
      : place === "Серебро"
      ? "Silver"
      : place === "Бронза"
      ? "Bronze"
      : "Special";

  const isGold = place === "Золото";
  const isSilver = place === "Серебро";
  const size = 180;

  if (isGold || isSilver) {
    return (
      <div
        className="lv-medal relative shrink-0"
        style={{ width: `${size}px`, height: `${size}px` }}
      >
        <video
          src={isGold ? goldStarAsset.url : silverStarAsset.url}
          aria-label={isGold ? "Gold medal" : "Silver medal"}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-contain"
          style={{ mixBlendMode: "multiply" }}
        />

      </div>
    );
  }

  return (
    <div
      className="lv-medal relative shrink-0"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: "transparent",
        border: "2px solid hsl(var(--foreground))",
        color: "hsl(var(--foreground))",
      }}
    >
      {/* Numeral */}
      <span
        className="absolute inset-0 grid place-items-center"
        style={{
          fontWeight: 500,
          fontSize: "62px",
          lineHeight: 1,
          letterSpacing: "-0.04em",
        }}
      >
        {digit}
      </span>
      {/* Rank tag */}
      <span
        className="absolute uppercase"
        style={{
          bottom: "8px",
          right: "10px",
          fontSize: "10px",
          fontWeight: 500,
          letterSpacing: "0.18em",
          opacity: 0.55,
        }}
      >
        {label}
      </span>
    </div>
  );
}


// ————————————————————————————————————————————————————————————
// Page
// ————————————————————————————————————————————————————————————

function AwardsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen w-full bg-background text-foreground">
        <div className="h-[60px] lg:h-[90px]" />

        {/* Hero */}
        <section className="w-full px-6 pt-24 md:px-10 md:pt-32">
          <div className="grid grid-cols-1 items-end gap-12 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-8">
              <h1 className="mt-6 block text-foreground" style={HERO_H1}>
                127<span className="text-foreground/40"> наград</span>
              </h1>
            </div>
            <div className="md:col-span-4">
              <p
                className="text-foreground"
                style={{
                  fontWeight: 400,
                  fontSize: "clamp(21px, 1.5vw, 27px)",
                  lineHeight: 1.35,
                  letterSpacing: "-0.015em",
                }}
              >
                Наши работы постоянно участвуют и получают признание в международных и федеральных
                отраслевых конкурсах. Входим в 50 самых сильных дизайн-студий страны и в тридцатку
                известных SMM-агентств
              </p>
            </div>
          </div>
        </section>

        {/* Медали */}
        <section className="mt-32 w-full border-y border-foreground/15 md:mt-48">

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-4 md:border-r md:border-foreground/15 px-8 pt-20 pb-14 md:px-12 md:pt-28 md:pb-16">
              <h2 className="mt-8 block text-foreground" style={SECTION_H2}>
                Золото и&nbsp;серебро
              </h2>
              <p
                className="mt-8 max-w-[420px] text-foreground/70"
                style={{
                  fontWeight: 400,
                  fontSize: "clamp(18px, 1.2vw, 21px)",
                  lineHeight: 1.5,
                  letterSpacing: "-0.01em",
                }}
              >
                Медали за конкретные проекты — от логистики до детских сервисов и мобильных
                приложений
              </p>
            </div>
            <ul className="md:col-span-8 md:grid md:grid-cols-2">
              {MEDALS.map((m, i) => (
                <li
                  key={`${m.project}-${i}`}
                  className={`flex items-center gap-10 px-8 py-14 md:px-12 md:py-16 ${
                    i > 0 ? "border-t border-foreground/15" : ""
                  } ${i > 0 && i % 2 === 1 ? "md:border-l md:border-foreground/15" : ""} ${
                    i === 1 ? "md:border-t-0 md:border-l md:border-foreground/15" : ""
                  }`}
                >

                  <MedalStack place={m.place} />
                  <div className="min-w-0">
                    <p
                      className="text-foreground"
                      style={{
                        fontWeight: 500,
                        fontSize: "clamp(27px, 2.2vw, 39px)",
                        lineHeight: 1.05,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {m.project}
                    </p>
                    <p
                      className="mt-4 text-foreground/70"
                      style={{
                        fontWeight: 400,
                        fontSize: "clamp(18px, 1.2vw, 21px)",
                        lineHeight: 1.5,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {m.award}
                    </p>

                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Фотоархив */}
        <section className="mt-32 w-full border-t border-background/15 bg-foreground text-background md:mt-48">
          <div className="flex flex-wrap items-end justify-between gap-6 px-6 pt-20 md:px-10 md:pt-28">
            <h2 className="block max-w-[18ch]" style={SECTION_H2}>
              Церемонии, кубки, команда
            </h2>
            <span
              className="uppercase text-background/50"
              style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.18em" }}
            >
              Ref. 02 / Archive
            </span>
          </div>

          {(() => {
            const photos = [
              { src: "/media/site/about_21.webp", span: "md:col-span-8", ratio: "16 / 9", offset: "", caption: "Main Ceremony Stage" },
              { src: "/media/site/about_2.jpg", span: "md:col-span-4", ratio: "3 / 4", offset: "md:pt-32", caption: "Trophy Detail" },
              { src: "/media/site/about_20.webp", span: "md:col-span-4", ratio: "1 / 1", offset: "md:-mt-12", caption: "Team Portrait" },
              { src: "/media/site/about_22.webp", span: "md:col-span-8", ratio: "4 / 3", offset: "", caption: "Award Presentation" },
              { src: "/media/site/about_4.jpg", span: "md:col-span-6", ratio: "3 / 2", offset: "", caption: "Backstage" },
              { src: "/media/site/about_1.jpg", span: "md:col-span-6", ratio: "3 / 2", offset: "md:mt-20", caption: "Audience" },
            ];
            return (
              <div className="mt-16 grid grid-cols-1 gap-y-16 gap-x-6 px-6 pb-20 md:mt-24 md:grid-cols-12 md:gap-y-20 md:gap-x-12 md:px-10 md:pb-28">
                {photos.map((p, i) => (
                  <figure key={p.src} className={`group ${p.span} ${p.offset}`}>
                    <div className="mb-3 flex items-end justify-between">
                      <span
                        className="leading-none text-background/40"
                        style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.05em" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="leading-none uppercase text-background/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.18em" }}
                      >
                        {p.caption}
                      </span>
                    </div>
                    <div className="w-full overflow-hidden bg-background/10" style={{ aspectRatio: p.ratio }}>
                      <img
                        src={p.src}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                      />
                    </div>
                  </figure>
                ))}
              </div>
            );
          })()}
        </section>



        {/* Рейтинги */}
        <section className="mt-16 w-full md:mt-24">

          <div className="px-6 pt-10 md:px-10 md:pt-14">

            <h2 className="mt-8 block max-w-[16ch] text-foreground" style={SECTION_H2}>
              Места в&nbsp;отраслевых рейтингах
            </h2>
          </div>

          <ul className="mt-16 md:mt-24">
            {RANKINGS.map((r, i) => (
              <li
                key={r.place + i}
                className={`grid grid-cols-1 items-baseline gap-6 px-6 py-10 md:grid-cols-12 md:gap-16 md:px-10 md:py-14 ${
                  i === 0 ? "border-t border-foreground/15" : "border-t border-foreground/15"
                }`}
              >
                <div className="md:col-span-3">
                  <span
                    className="text-foreground"
                    style={{
                      fontWeight: 500,
                      fontSize: "clamp(53px, 5vw, 89px)",
                      lineHeight: 0.95,
                      letterSpacing: "-0.04em",
                    }}
                  >
                    {r.place}
                  </span>
                </div>
                <div className="md:col-span-8">
                  <p
                    className="text-foreground"
                    style={{
                      fontWeight: 400,
                      fontSize: "clamp(21px, 1.5vw, 29px)",
                      lineHeight: 1.3,
                      letterSpacing: "-0.015em",
                    }}
                  >
                    {r.caption}
                  </p>
                  <p
                    className="mt-3 text-foreground/60"
                    style={{ fontSize: "14px", letterSpacing: "-0.005em" }}
                  >
                    По версии {r.source}
                  </p>
                </div>
                <div className="md:col-span-1 md:text-right">
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Открыть рейтинг ${r.source}`}
                    className="group inline-flex items-center justify-center text-foreground/40 transition-colors duration-300 ease-out hover:text-foreground/70"
                  >
                    <ArrowUpRight
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      style={{ width: "clamp(53px, 5vw, 89px)", height: "clamp(53px, 5vw, 89px)" }}
                      strokeWidth={0.8}
                    />

                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Категории */}
        <section className="mt-32 w-full border-t border-foreground/15 md:mt-48">
          <div className="px-6 pt-20 md:px-10 md:pt-28">
            <h2 className="mt-8 block text-foreground" style={SECTION_H2}>
              По конкурсам
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {CATEGORIES.map((c) => (
              <div key={c.key}>
                <AwardChip icon={c.icon} count={c.count} label={c.label} />
              </div>
            ))}
          </div>

          {/* Detail lists per category */}
          <div className="mt-24 md:mt-32">
            {CATEGORIES.map((c) => (
              <div
                key={c.key}
                className="grid grid-cols-1 gap-10 border-t border-foreground/15 px-6 py-14 md:grid-cols-12 md:gap-16 md:px-10 md:py-20"
              >
                <div className="md:col-span-4 md:sticky md:top-[110px] md:self-start">

                  <div className="flex items-center gap-6">
                    <span className="grid h-24 w-24 place-items-center rounded-full border border-foreground bg-background md:h-28 md:w-28">
                      <c.icon className="h-10 w-10 text-foreground md:h-12 md:w-12" strokeWidth={1.5} />
                    </span>
                    <span
                      className="text-foreground"
                      style={{
                        fontWeight: 500,
                        fontSize: "clamp(49px, 4.5vw, 73px)",
                        lineHeight: 1,
                        letterSpacing: "-0.03em",
                      }}
                    >
                      ×{c.count}
                    </span>
                  </div>
                  <h3
                    className="mt-8 text-foreground"
                    style={{
                      fontWeight: 500,
                      fontSize: "clamp(33px, 3vw, 53px)",
                      lineHeight: 1,
                      letterSpacing: "-0.025em",
                    }}
                  >
                    {c.label}
                  </h3>
                </div>

                <ul className="md:col-span-8" data-no-reveal>
                  {c.items.map((it, i) => (
                    <li
                      key={`${c.key}-${i}`}
                      className={`grid grid-cols-12 items-baseline gap-4 py-5 ${
                        i === 0 ? "border-t border-foreground/15" : "border-t border-foreground/10"
                      }`}
                    >
                      <span
                        className="col-span-5 text-foreground"
                        style={{
                          fontWeight: 500,
                          fontSize: "clamp(18px, 1.2vw, 23px)",
                          lineHeight: 1.2,
                          letterSpacing: "-0.015em",
                        }}
                      >
                        {it.href ? (
                          <a
                            href={it.href}
                            target="_blank"
                            rel="noreferrer"
                            className="nav-flip"
                          >
                            <span className="nav-flip__inner">
                              <span className="nav-flip__text">{it.project}</span>
                              <span className="nav-flip__text nav-flip__text--hover">
                                {it.project}
                              </span>
                            </span>
                          </a>
                        ) : (
                          it.project
                        )}
                      </span>
                      <span
                        className="col-span-7 text-foreground/70"
                        style={{ fontSize: "15px", lineHeight: 1.4 }}
                      >
                        {it.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-32 w-full border-t border-foreground/15 px-6 py-24 md:mt-48 md:px-10 md:py-32">
          <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12 md:gap-16">
            <h2 className="lv-awards-cta-h2 md:col-span-8 text-foreground" style={SECTION_H2}>
              С&nbsp;удовольствием<br className="lv-br" />добавим и&nbsp;ваш проект<br className="lv-br" />в&nbsp;этот список
            </h2>
            <div className="md:col-span-4 flex justify-center md:-ml-72 md:justify-start">
              <a
                href="/contacts"
                className="group/cta relative grid aspect-square w-48 place-items-center overflow-hidden rounded-full border border-foreground bg-foreground text-background transition-all duration-500 ease-out hover:-translate-y-1 hover:bg-transparent hover:text-foreground hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)] md:w-64"
                style={{ fontSize: "26px", fontWeight: 300, letterSpacing: "-0.01em", lineHeight: 1.05 }}
              >
                <span className="relative block overflow-hidden text-center">
                  <span className="block transition-transform duration-500 ease-out group-hover/cta:-translate-y-full">
                    Обсудить<br />проект
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 block translate-y-full text-center transition-transform duration-500 ease-out group-hover/cta:translate-y-0"
                  >
                    Обсудить<br />проект
                  </span>
                </span>
              </a>
            </div>

          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
