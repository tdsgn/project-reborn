import { byName } from "@/data/team";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Podcast } from "@/components/Podcast";
import tdsgnLogo from "@/assets/tdsgn-logo.svg.asset.json";
import pressVc from "@/assets/press/vcru.svg.asset.json";
import pressHabr from "@/assets/press/habr.svg.asset.json";
import pressVtomske from "@/assets/press/vtomske.svg.asset.json";
import ceoPhoto from "@/assets/ceo-penkov.jpg.asset.json";
import anastasiaPhoto from "@/assets/anastasia-penkova.jpg.asset.json";
import pressForbes from "@/assets/press/forbes.webp";
import pressRbc from "@/assets/press/rbc.webp";
import {
  AUTHORS,
  CATEGORIES,
  EXTRA_AUTHORS_COUNT,
  POSTS,
  type Category,
  type Post,
} from "@/data/blogPosts";

/** `scale` visually equalizes wordmarks whose glyphs sit differently in their box. */
const PRESS_LOGOS: { name: string; url: string; scale: number }[] = [
  { name: "Forbes", url: pressForbes, scale: 0.66 },
  { name: "РБК", url: pressRbc, scale: 0.62 },
  { name: "Хабр", url: pressHabr.url, scale: 0.8228 },
  { name: "vc.ru", url: pressVc.url, scale: 0.81 },
];




export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Медиа — статьи и интервью Студии Т о разработке, SMM и маркетинге" },
      {
        name: "description",
        content:
          "Медиа Студии Т: ведём ютуб-шоу, делимся опытом, новостями и жизненными историями. Статьи и интервью о разработке сайтов и сервисов, SMM, рекламе и перфоманс-маркетинге.",
      },
      { property: "og:title", content: "Медиа — статьи и интервью Студии Т о разработке, SMM и маркетинге" },
      {
        property: "og:description",
        content:
          "Люди Студии Т, их статьи, интервью и заметки о digital: разработка, дизайн, SMM, реклама, жизнь команды.",
      },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: MediaPage,
});



// ————————————————————————————————————————————————————————————
// Component
// ————————————————————————————————————————————————————————————

function MediaPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen w-full bg-background text-foreground">
        <div className="h-[60px] lg:h-[90px]" />
        <AuthorsRow />
        <MediaOutro />
        <VoicesRow />
        <PostsFeed />
        <div className="border-t border-foreground/15" />
        <Podcast />
      </main>
      <Footer />
    </>
  );
}

// —— Hero ————————————————————————————————————————————————————
function MediaOutro() {
  return (
    <section className="w-full border-t border-foreground/15 px-6 py-[100px] md:px-10 md:py-[160px]">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4" />
        <div className="md:col-span-8">
          <p
            className="text-foreground"
            style={{
              fontWeight: 450,
              fontSize: "clamp(29px, 3.4vw, 57px)",
              lineHeight: 1.1,
              letterSpacing: "-0.035em",
            }}
          >
            Ведём своё ютуб-шоу, делимся опытом, новостями и жизненными
            историями. Статьи по разработке сайтов, ведению соцсетей, рекламе
            и перфоманс-маркетингу
          </p>
        </div>
      </div>
    </section>
  );
}

// —— Voices row (photo · quote · photo · quote …) ——————————————
type Voice =
  | { kind: "photo"; src: string; alt: string }
  | { kind: "quote"; text: string; author: string; role: string };

const VOICES: Voice[] = [
  {
    kind: "photo",
    src: ceoPhoto.url,
    alt: "Валерий, основатель",
  },
  {
    kind: "quote",
    text:
      "Пишу о том, как мы принимаем решения внутри студии — от продуктовых гипотез до найма. Без прикрас: где ошиблись и что переделали.",
    author: "Валерий",
    role: "основатель",
  },
  {
    kind: "photo",
    src: anastasiaPhoto.url,
    alt: "Анастасия, директор",
  },
  {
    kind: "quote",
    text:
      "Рассказываю, как ведём проекты — от брифа до релиза. Показываю шаблоны, чек-листы и то, как мы дружим с клиентами и командой.",
    author: "Анастасия",
    role: "Директор",
  },
  {
    kind: "photo",
    src: byName("Дмитрий").photo,
    alt: "Дмитрий, арт-директор",
  },
  {
    kind: "quote",
    text:
      "Про визуальный язык без магии: как рождается концепция, зачем нужны ограничения и почему красиво — не всегда правильно.",
    author: "Дмитрий",
    role: "Арт-директор",
  },
];

function VoicesRow() {
  return (
    <section className="w-full bg-white pb-[120px] md:pb-[180px]">
      <div className="px-6 md:px-10">
        <h2
          className="mb-12 text-foreground md:mb-16"
          style={{
            fontWeight: 500,
            fontSize: "clamp(37px, 4vw, 69px)",
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
          }}
        >
          Живые голоса команды
        </h2>
      </div>

      <div className="w-full overflow-x-auto px-6 pb-2 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul
          className="lv-voices-row grid w-full auto-cols-fr grid-flow-col gap-4 md:gap-6"
          data-reveal-stagger="0.1"
        >
          {VOICES.map((v, i) => (
            <li
              key={i}
              className="relative aspect-[3/5] w-[75vw] shrink-0 overflow-hidden rounded-[22px] md:w-auto md:rounded-[28px]"
            >
              {v.kind === "photo" ? (
                <div className="relative h-full w-full bg-[#f1f3f5]">
                  <img
                    src={v.src}
                    alt={v.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
                  />
                </div>
              ) : (
                <div className="flex h-full w-full flex-col justify-between bg-[#f1f3f5] p-6 md:p-8">
                  <p
                    className="text-[#0a0a0a]"
                    style={{
                      fontWeight: 500,
                      fontSize: "clamp(19px, 1.35vw, 25px)",
                      lineHeight: 1.25,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    «{v.text.replace(/\.+$/, "")}»
                  </p>
                  <div className="mt-6 flex flex-col leading-tight">
                    <span
                      className="text-[#0a0a0a]"
                      style={{ fontWeight: 500, fontSize: "17px", letterSpacing: "-0.015em" }}
                    >
                      {v.author}
                    </span>
                    <span
                      className="mt-1 uppercase text-[#8a8a8a]"
                      style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.16em" }}
                    >
                      {v.role}
                    </span>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// —— Authors row ————————————————————————————————————————————
function AuthorsRow() {
  return (
    <section className="w-full px-6 py-[80px] md:px-10 md:py-[120px]">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4">
          <h2
            className="text-foreground"
            style={{
              fontWeight: 500,
              fontSize: "clamp(41px, 4.6vw, 81px)",
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
            }}
          >
            <span className="inline-flex items-start gap-4 align-top">
              <span>Наши авторы</span>
              <span
                className="lv-authors-pill inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#eef1f5] px-4 py-2 text-[#6b7280]"
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  letterSpacing: "-0.01em",
                  lineHeight: 1,
                }}
              >
                23 человека
              </span>
            </span>
          </h2>
          <p
            className="mt-8 max-w-[420px] text-[#666]"
            style={{ fontWeight: 400, fontSize: "17px", lineHeight: 1.45, letterSpacing: "-0.01em" }}
          >
            Пишут руководители, дизайнеры, разработчики, проджекты, тестировщики
            и маркетологи — каждый рассказывает про своё ремесло от первого лица

          </p>

          <div className="mt-12 max-w-[420px] border-t border-black/15 pt-8">
            <div
              className="mb-5 uppercase text-black/45"
              style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.18em" }}
            >
              публикуемся в ведущих СМИ
            </div>
            <div className="lv-logo-row flex flex-wrap items-center gap-x-8 gap-y-4">
              {PRESS_LOGOS.map((l) => (
                <span
                  key={l.name}
                  className="flex h-[26px] items-center md:h-8"
                >
                  <img
                    src={l.url}
                    alt={l.name}
                    loading="lazy"
                    draggable={false}
                    className="lv-press-logo w-auto max-w-[104px] object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                    style={{ height: `${l.scale * 100}%` }}
                  />
                </span>
              ))}
            </div>
          </div>

        </div>

        <div className="flex flex-col justify-end md:col-span-8">
          <ul
            className="lv-authors-row flex flex-wrap items-start gap-x-2 gap-y-6 md:gap-x-3 md:gap-y-8"
            data-reveal-stagger="0.06"
            data-reveal-wrap="5"
          >
            {AUTHORS.map((a, i) => (
              <li key={`${a.name}-${i}`} className="flex w-[130px] flex-col items-center text-center md:w-[150px]">
                <div className="relative h-[110px] w-[110px] overflow-hidden rounded-full bg-neutral-100 ring-1 ring-foreground/10 md:h-[130px] md:w-[130px]">
                  <img
                    src={a.avatar}
                    alt={`${a.name}, ${a.role}`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
                  />
                </div>
                <div
                  className="mt-4 text-foreground"
                  style={{ fontWeight: 500, fontSize: "18px", letterSpacing: "-0.02em", lineHeight: 1.1 }}
                >
                  {a.name}
                </div>
                <div
                  className="mt-1 text-[#8a8a8a]"
                  style={{ fontWeight: 400, fontSize: "13px", letterSpacing: "-0.005em", lineHeight: 1.25 }}
                >
                  {a.role}
                </div>
              </li>
            ))}

            <li className="flex w-[130px] flex-col items-center text-center md:w-[150px]">
              <div
                className="relative flex h-[110px] w-[110px] items-center justify-center rounded-full bg-[#0a0a0a] text-white md:h-[130px] md:w-[130px]"
                style={{ fontWeight: 500, fontSize: "24px", letterSpacing: "-0.02em" }}
              >
                +{EXTRA_AUTHORS_COUNT}
              </div>
              <div
                className="mt-4 text-[#8a8a8a]"
                style={{ fontWeight: 400, fontSize: "13px", letterSpacing: "-0.005em", lineHeight: 1.25 }}
              >
                и ещё {EXTRA_AUTHORS_COUNT} авторов
              </div>
            </li>
          </ul>

        </div>
      </div>
    </section>
  );
}


// —— Posts feed ————————————————————————————————————————————————
const POSTS_PAGE = 4;

function PostsFeed() {
  const [active, setActive] = useState<Category>("Все");
  const [visible, setVisible] = useState(POSTS_PAGE);
  const [loading, setLoading] = useState(false);
  const [fx, setFx] = useState(0);
  const [batchFrom, setBatchFrom] = useState(0);

  const filtered = useMemo(() => {
    if (active === "Все") return POSTS;
    return POSTS.filter((p) => p.tags.includes(active));
  }, [active]);

  const shown = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  const loadMore = () => {
    if (!hasMore || loading) return;
    setLoading(true);
    setTimeout(() => {
      setBatchFrom(visible);
      setVisible((v) => Math.min(v + POSTS_PAGE, filtered.length));
      setLoading(false);
    }, 350);
  };

  const handleFilter = (c: Category) => {
    if (c === active) return;
    setActive(c);
    setVisible(POSTS_PAGE);
    setBatchFrom(0);
    setFx((n) => n + 1);
  };

  return (
    <section className="w-full border-t border-foreground/15 px-8 pt-[80px] pb-[160px] md:px-12 md:pt-[120px] md:pb-[220px]">
      {/* Filter chips */}
      <ul className="lv-tag-row mb-16 flex flex-wrap gap-3 md:mb-24">
        {CATEGORIES.map((c) => {
          const isActive = active === c;
          return (
            <li key={c}>
              <button
                type="button"
                onClick={() => handleFilter(c)}
                className={`inline-flex items-center rounded-full px-7 py-4 transition-colors md:px-8 md:py-5 ${
                  isActive
                    ? "bg-[#cfe6ff] text-[#0a0a0a]"
                    : "bg-[#f1f3f5] text-[#0a0a0a] hover:bg-[#e6e9ec]"
                }`}
                style={{ fontSize: "clamp(19px, 1.35vw, 23px)", fontWeight: 500, letterSpacing: "-0.015em", lineHeight: 1 }}
              >
                {c}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Feed grid */}
      {(() => {
        const shownPosts = filtered.slice(0, visible);
        const withCover = shownPosts.filter((p) => p.image);
        const noCover = shownPosts.filter((p) => !p.image);
        const renderCard = (p: Post, i: number) => {
          const isNew = batchFrom > 0 && i >= batchFrom;
          const animate = fx > 0 || isNew;
          const n = isNew ? i - batchFrom : i;
          return (
          <li
            key={`${fx}-${p.href}`}
            className={`group lv-case-card mx-auto w-[95%] ${animate ? "lv-appear" : ""}`}
            style={animate ? { animationDelay: `${Math.min(0.6, n * 0.08)}s` } : undefined}
          >
            <CardLink post={p}>
              {p.image ? (
                <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[22px] bg-neutral-200 transition-shadow duration-500 group-hover:shadow-[0_0_40px_rgba(0,0,0,0.15)] md:rounded-[28px]">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <span
                      className="lv-cta-circle grid h-32 w-32 place-items-center rounded-full bg-white text-center text-[#0a0a0a] transition-transform duration-500 scale-90 group-hover:scale-100 md:h-[180px] md:w-[180px]"
                      style={{
                        fontWeight: 400,
                        fontSize: "clamp(16px, 1.2vw, 20px)",
                        lineHeight: 1.2,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      <span className="flex flex-col items-center gap-3">
                        <ArrowUpRight className="h-[38px] w-[38px] md:h-[51px] md:w-[51px]" strokeWidth={1.25} />
                        <span>Читать статью</span>
                      </span>
                    </span>
                  </div>
                </div>
              ) : null}

              {!p.image && (
                <span className="block h-px w-full origin-left scale-x-100 bg-black/15 transition-colors duration-500 group-hover:bg-[#0a0a0a]" />
              )}

              <div className="mt-6 flex w-full items-start justify-between gap-4">
                <h3
                  className="lv-media-title text-[#0a0a0a] transition-opacity duration-500 2xl:w-[80%]"
                  style={{
                    fontWeight: 500,
                    fontSize: "clamp(31px, 2.4vw, 45px)",
                    lineHeight: 1.08,
                    letterSpacing: "-0.028em",
                  }}
                >
                  {p.image ? (
                    p.title
                  ) : (
                    <span className="pb-1 opacity-100 transition-opacity duration-200 ease-out group-hover:opacity-80">
                      {p.title}
                    </span>
                  )}
                </h3>
                <ArrowUpRight
                  className="ml-auto mt-1 h-7 w-7 shrink-0 text-black/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-black md:h-10 md:w-10"
                  strokeWidth={1.5}
                />
              </div>


              <div className="lv-media-author mt-5 flex w-full items-center gap-4">
                <span className="block h-20 w-20 shrink-0 overflow-hidden rounded-full ring-1 ring-black/10 md:h-24 md:w-24">
                  <img
                    src={p.author.avatar}
                    alt={p.author.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-[center_18%]"
                  />

                </span>
                <span className="flex min-w-0 flex-1 flex-col leading-tight text-[#0a0a0a]">
                  <span
                    className="lv-media-author-name"
                    style={{
                      fontSize: "clamp(18px, 1.2vw, 21px)",
                      fontWeight: 500,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {p.author.name}
                  </span>
                  <span
                    className="lv-media-author-role mt-1 uppercase text-black/55"
                    style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.16em" }}
                  >
                    {p.author.role}
                  </span>
                </span>
              </div>
            </CardLink>
          </li>
          );
        };
        return (
          <>
            <ul
              className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 md:gap-x-16 md:gap-y-52"
              data-reveal-stagger="0.08"
            >
              {withCover.map((p, i) => renderCard(p, i))}
            </ul>
            {noCover.length > 0 && (
              <ul
                className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 md:mt-52 md:grid-cols-3 md:gap-x-12 md:gap-y-32"
                data-reveal-stagger="0.08"
              >
                {noCover.map((p, i) => renderCard(p, withCover.length + i))}
              </ul>
            )}
          </>
        );
      })()}



      {hasMore && (
        <div className="mt-24 flex justify-center md:mt-32">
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
    </section>
  );
}

function CardLink({ post, children }: { post: Post; children: React.ReactNode }) {
  const cls = "flex w-full flex-col";
  if (post.slug) {
    return (
      <Link to={`/blog/${post.slug}` as never} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={post.href} target="_blank" rel="noreferrer noopener" className={cls}>
      {children}
    </a>
  );
}
