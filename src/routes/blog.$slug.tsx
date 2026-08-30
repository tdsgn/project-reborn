import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Play, X } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollAnimations";
import { postBySlug, type Post } from "@/data/blogPosts";
import { ARTICLE_CONTENT, type Block } from "@/data/blogContent";
import { ARTICLE_VIDEOS } from "@/data/blogVideos";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const post = postBySlug(params.slug);
    const content = ARTICLE_CONTENT[params.slug];
    const title = post?.title ?? content?.title ?? "Статья";
    const description =
      content?.lede || post?.excerpt || "Медиа digital-агентства Студия Т.";
    return {
      meta: [
        { title: `${title} — Медиа Студии Т` },
        { name: "description", content: description.slice(0, 158) },
        { property: "og:title", content: title },
        { property: "og:description", content: description.slice(0, 158) },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/blog/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
    };
  },
  loader: ({ params }) => {
    if (!ARTICLE_CONTENT[params.slug]) throw notFound();
    return null;
  },
  notFoundComponent: () => (
    <>
      <Header />
      <main className="grid min-h-screen w-full place-items-center bg-background px-6 text-center">
        <div>
          <h1
            className="text-[#0a0a0a]"
            style={{ fontWeight: 500, fontSize: "clamp(33px, 4vw, 65px)", letterSpacing: "-0.04em" }}
          >
            Статья не найдена
          </h1>
          <BackLink />
        </div>
      </main>
      <Footer />
    </>
  ),
  component: ArticlePage,
});

// ————————————————————————————————————————————————————————————
// Inline markdown (links, bold, italics) → React
// ————————————————————————————————————————————————————————————

function Inline({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|_([^_]+)_/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    if (m[1] && m[2]) {
      const href = m[2].trim();
      nodes.push(
        <a
          key={key++}
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          className="underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-black"
        >
          {m[1]}
        </a>,
      );
    } else if (m[3]) {
      nodes.push(
        <strong key={key++} style={{ fontWeight: 500 }}>
          {m[3]}
        </strong>,
      );
    } else if (m[4]) {
      nodes.push(<em key={key++}>{m[4]}</em>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

// ————————————————————————————————————————————————————————————
// Layout primitives — same rhythm as the case pages
// ————————————————————————————————————————————————————————————

function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`w-full px-5 md:px-10 ${className}`}>
      <div className="mx-auto w-full max-w-[1650px]">
        <div className="grid w-full grid-cols-1 gap-x-16 md:grid-cols-12">
          {children}
        </div>
      </div>
    </section>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <ScrollReveal className="md:col-span-4 md:col-start-1">
      <h2
        className="text-[#0a0a0a] md:sticky md:top-[120px]"
        style={{
          fontWeight: 500,
          fontSize: "clamp(29px, 2.6vw, 45px)",
          lineHeight: 1.04,
          letterSpacing: "-0.035em",
        }}
      >
        {children}
      </h2>
    </ScrollReveal>
  );
}

function BodyCol({
  children,
  full = false,
}: {
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <ScrollReveal
      className={
        full
          ? "md:col-span-7 md:col-start-6"
          : "mt-8 md:col-span-8 md:col-start-5 md:mt-0"
      }
    >
      <div
        className="flex flex-col gap-6 text-[#1a1a1a]"
        style={{
          fontWeight: 400,
          fontSize: "clamp(18px, 1.25vw, 23px)",
          lineHeight: 1.5,
          letterSpacing: "-0.015em",
        }}
      >
        {children}
      </div>
    </ScrollReveal>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.t) {
    case "p":
      return (
        <p>
          <Inline text={block.text} />
        </p>
      );
    case "h3":
      return (
        <h3
          className="mt-4 text-[#0a0a0a]"
          style={{
            fontWeight: 500,
            fontSize: "clamp(22px, 1.6vw, 31px)",
            lineHeight: 1.15,
            letterSpacing: "-0.025em",
          }}
        >
          <Inline text={block.text} />
        </h3>
      );
    case "ul":
      return (
        <ul className="flex flex-col gap-4">
          {block.items.map((t, i) => (
            <li key={i} className="flex gap-4">
              <span className="mt-[0.7em] h-[6px] w-[6px] shrink-0 rounded-full bg-[#0a0a0a]" />
              <span>
                <Inline text={t} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <figure className="rounded-[26px] bg-[#f1f3f5] p-8 md:rounded-[36px] md:p-14">
          <blockquote
            className="text-[#0a0a0a]"
            style={{
              fontWeight: 450,
              fontSize: "clamp(21px, 1.8vw, 33px)",
              lineHeight: 1.25,
              letterSpacing: "-0.03em",
            }}
          >
            <Inline text={block.text} />
          </blockquote>
        </figure>
      );
    case "img":
      return (
        <figure className="my-2 overflow-hidden rounded-[22px] bg-[#f1f3f5] md:rounded-[28px]">
          <img
            src={block.src}
            alt={block.alt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </figure>
      );
    case "video":
      return (
        <figure className="my-2 w-full overflow-hidden rounded-[22px] bg-black md:rounded-[28px]">
          <video
            src={block.src}
            controls
            playsInline
            preload="metadata"
            className="h-auto w-full"
          />
        </figure>
      );
    default:
      return null;
  }
}

function BackLink() {
  return (
    <Link
      to="/blog"
      className="group inline-flex items-center gap-5 rounded-full border border-black/25 py-4 pl-8 pr-4 text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white md:py-5 md:pl-10 md:pr-5"
    >
      <span
        style={{ fontWeight: 500, fontSize: "clamp(19px, 1.35vw, 23px)", letterSpacing: "-0.01em" }}
      >
        Все статьи
      </span>
      <span className="grid h-12 w-12 place-items-center rounded-full bg-[#0a0a0a] text-white transition-colors group-hover:bg-white group-hover:text-[#0a0a0a] md:h-14 md:w-14">
        <ArrowLeft className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.75} />
      </span>
    </Link>
  );
}

function youtubeId(url: string): string | null {
  const m =
    url.match(/youtu\.be\/([\w-]{6,})/) ||
    url.match(/[?&]v=([\w-]{6,})/) ||
    url.match(/embed\/([\w-]{6,})/);
  return m ? m[1] : null;
}

/** Lazy YouTube player: poster + black play button, iframe mounts on click. */
function ArticleVideo({ url, title }: { url: string; title: string }) {
  const id = youtubeId(url);
  const [playing, setPlaying] = useState(false);
  if (!id) return <WatchEpisode url={url} />;

  return (
    <div className="w-full">
      <div className="relative aspect-video w-full overflow-hidden rounded-[22px] bg-neutral-900 md:rounded-[28px]">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label="Смотреть выпуск"
            className="group/play absolute inset-0 h-full w-full"
          >
            <img
              src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
              alt={title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/play:scale-105"
            />
            <span className="absolute inset-0 bg-black/25 transition-opacity duration-500 group-hover/play:opacity-0" />
            <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#0a0a0a] text-white transition-transform duration-500 group-hover/play:scale-110 md:h-28 md:w-28">
              <Play className="ml-1 h-8 w-8 fill-white md:h-10 md:w-10" strokeWidth={1.25} />
            </span>
          </button>
        )}
      </div>
      <div className="mt-8">
        <WatchEpisode url={url} />
      </div>
    </div>
  );
}

function WatchEpisode({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="group/watch inline-flex w-fit max-w-full items-center gap-5 self-start rounded-full bg-[#0a0a0a] py-3 pl-4 pr-8 text-white transition-all duration-500 ease-out hover:bg-white hover:text-[#0a0a0a] hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)] md:py-4 md:pl-5 md:pr-10"
    >
      <span className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full bg-white text-[#0a0a0a] transition-colors duration-300 group-hover/watch:bg-[#0a0a0a] group-hover/watch:text-white md:h-16 md:w-16">
        <Play
          className="ml-1 h-6 w-6 fill-[#0a0a0a] transition-all duration-500 ease-out group-hover/watch:translate-x-[200%] group-hover/watch:-translate-y-[200%] group-hover/watch:fill-white md:h-7 md:w-7"
          strokeWidth={1.5}
        />
        <Play
          className="absolute ml-1 h-6 w-6 -translate-x-[200%] translate-y-[200%] fill-white transition-all duration-500 ease-out group-hover/watch:translate-x-0 group-hover/watch:translate-y-0 group-hover/watch:fill-[#0a0a0a] md:h-7 md:w-7"
          strokeWidth={1.5}
        />
      </span>
      <span
        className="relative block overflow-hidden"
        style={{ fontWeight: 500, fontSize: "clamp(19px, 1.35vw, 23px)", letterSpacing: "-0.01em" }}
      >
        <span className="block transition-transform duration-500 ease-out group-hover/watch:-translate-y-full">
          Смотреть выпуск
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-out group-hover/watch:translate-y-0"
        >
          Смотреть выпуск
        </span>
      </span>
    </a>
  );
}


// ————————————————————————————————————————————————————————————

type Group = { heading: string | null; blocks: Block[] };

function groupBlocks(blocks: Block[]): Group[] {
  const groups: Group[] = [];
  let current: Group = { heading: null, blocks: [] };
  for (const b of blocks) {
    if (b.t === "h2") {
      if (current.blocks.length || current.heading) groups.push(current);
      current = { heading: b.text, blocks: [] };
    } else {
      current.blocks.push(b);
    }
  }
  if (current.blocks.length || current.heading) groups.push(current);
  return groups;
}

function ArticlePage() {
  const { slug } = Route.useParams();
  const content = ARTICLE_CONTENT[slug];
  const post = postBySlug(slug) as Post | undefined;
  if (!content) return null;

  const groups = groupBlocks(content.blocks);
  const author = post?.author;
  const videoUrl = ARTICLE_VIDEOS[slug];

  return (
    <>
      <Header />
      <div className="lv-media-close fixed right-6 top-[100px] z-[40] md:right-12 md:top-[120px]">
        <Link
          to="/blog"
          aria-label="Закрыть статью"
          className="group relative grid h-16 w-16 place-items-center rounded-full border border-black/10 bg-black text-white shadow-lg transition-all hover:scale-105 md:h-20 md:w-20"
        >
          <div className="absolute inset-0 scale-0 rounded-full bg-white transition-transform duration-300 group-hover:scale-100" />
          <X className="relative z-10 h-8 w-8 transition-colors duration-300 group-hover:text-black" strokeWidth={1.5} />
        </Link>
      </div>
      <main className="min-h-screen w-full bg-background text-foreground">
        <div className="h-[60px] lg:h-[90px]" />

        {/* Hero */}
        <section className="w-full border-t border-foreground/15 px-5 pt-[70px] pb-[60px] md:px-10 md:pt-[110px] md:pb-[80px]">
          <div className="mx-auto w-full max-w-[1650px]">
            {post?.tags?.length ? (
              <ul className="mb-10 flex flex-wrap gap-3">
                {post.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full bg-[#f1f3f5] px-5 py-2.5 text-[#0a0a0a]"
                    style={{ fontSize: "15px", fontWeight: 500, letterSpacing: "-0.01em" }}
                  >
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}

            <h1
              className="max-w-[22ch] text-[#0a0a0a]"
              style={{
                fontWeight: 500,
                fontSize: "clamp(39px, 5.4vw, 97px)",
                lineHeight: 0.98,
                letterSpacing: "-0.045em",
              }}
            >
              {post?.title ?? content.title}
            </h1>

            {content.lede ? (
              <p
                className="mt-10 max-w-[52ch] text-[#1a1a1a]"
                style={{
                  fontWeight: 400,
                  fontSize: "clamp(19px, 1.5vw, 27px)",
                  lineHeight: 1.35,
                  letterSpacing: "-0.02em",
                }}
              >
                {content.lede}
              </p>
            ) : null}

            {author ? (
              <div className="mt-12 flex flex-wrap items-center gap-6">
                <span className="block h-20 w-20 shrink-0 overflow-hidden rounded-full ring-1 ring-black/10 md:h-24 md:w-24">
                  <img loading="lazy" decoding="async"
                    src={author.avatar}
                    alt={author.name}
                    className="h-full w-full object-cover object-[center_18%]"
                  />
                </span>
                <span className="flex flex-col leading-tight text-[#0a0a0a]">
                  <span
                    style={{
                      fontSize: "clamp(18px, 1.2vw, 21px)",
                      fontWeight: 500,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {author.name}
                  </span>
                  <span
                    className="mt-1 uppercase text-black/55"
                    style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.16em" }}
                  >
                    {author.role}
                  </span>
                </span>
              </div>
            ) : null}

            {post?.image ? (
              <div className="mt-14 aspect-[16/9] overflow-hidden rounded-[26px] bg-neutral-200 md:mt-20 md:rounded-[36px]">
                <img loading="lazy" decoding="async"
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}
          </div>
        </section>

        {groups.map((g, i) =>
          g.heading ? (
            <Section key={i} className="pb-[100px] md:pb-[150px]">
              <Heading>{g.heading}</Heading>
              <BodyCol>
                {g.blocks.map((b, j) => (
                  <BlockView key={j} block={b} />
                ))}
              </BodyCol>
            </Section>
          ) : (
            <Section key={i} className="pb-[80px] md:pb-[120px]">
              <BodyCol full>
                {g.blocks.map((b, j) => (
                  <BlockView key={j} block={b} />
                ))}
              </BodyCol>
            </Section>
          ),
        )}

        {videoUrl ? (
          <Section className="pb-[100px] md:pb-[150px]">
            <BodyCol full>
              <ArticleVideo url={videoUrl} title={post?.title ?? content.title} />
            </BodyCol>
          </Section>
        ) : null}

        <section className="w-full px-5 pb-[120px] md:px-10 md:pb-[180px]">
          <div className="mx-auto w-full max-w-[1650px]">
            <BackLink />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
