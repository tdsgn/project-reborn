import { CLIENT_LOGOS, type ClientLogo } from "@/data/clientLogos";

type Logo = ClientLogo;

const LOGOS: Logo[] = CLIENT_LOGOS;

// Two visually distinct rows — offset order so rows don't look identical.
const ROW_A: Logo[] = LOGOS.filter((_, i) => i % 2 === 0).concat(
  LOGOS.filter((_, i) => i % 2 === 1),
);
const ROW_B: Logo[] = LOGOS.slice(7).concat(LOGOS.slice(0, 7)).reverse();


function LogoItem({ logo }: { logo: Logo }) {
  return (
    <span className="mx-10 flex h-16 min-w-[120px] shrink-0 items-center justify-center md:mx-14 md:h-[74px] md:min-w-[150px]">
      <img
        src={logo.url}
        alt={logo.name}
        loading="eager"
        decoding="async"
        draggable={false}
        style={logo.offsetY ? { transform: `translateY(${logo.offsetY}px)` } : undefined}
        className="h-full w-auto max-w-[230px] object-contain opacity-75 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 md:max-w-[276px]"
      />
    </span>
  );
}


function Row({ items, direction }: { items: Logo[]; direction: "left" | "right" }) {
  // Repeat enough times that one -50% shift lines up perfectly with the next copy.
  // Two identical halves are required for a seamless loop; extra repeats guarantee
  // the track is wider than any viewport so no gap can appear at the edges.
  const half = [...items, ...items, ...items];
  const doubled = [...half, ...half];
  return (
    <div className="overflow-hidden">
      <div
        className={`marquee-track ${
          direction === "left" ? "marquee-left" : "marquee-right"
        }`}
        aria-hidden="true"
      >
        {doubled.map((logo, i) => (
          <LogoItem key={`${logo.name}-${i}`} logo={logo} />
        ))}
      </div>
    </div>
  );
}


export function ClientsMarquee() {
  return (
    <section id="clients" className="border-t border-border py-16 md:py-24">
      <div className="px-6 md:px-10">
        <p className="text-sm font-light uppercase tracking-[0.14em] text-muted-foreground">
          Наши ключевые клиенты
        </p>
      </div>
      <div className="mt-6 space-y-3 md:mt-8 md:space-y-4">
        <Row items={ROW_A} direction="left" />
        <Row items={ROW_B} direction="right" />
      </div>
    </section>
  );
}
