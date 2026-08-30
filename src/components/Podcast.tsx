import { CLIENT_LOGOS_SHORT } from "@/data/clientLogos";
import { Play, ArrowUpRight } from "lucide-react";
import podcastVideo from "@/assets/odnoy.mp4.asset.json";

const clientLogos = CLIENT_LOGOS_SHORT;

const stats = [
  { n: "120+", l: "выпусков" },
  { n: "2.4M", l: "просмотров" },
  { n: "180K", l: "подписчиков" },
  { n: "4 года", l: "в эфире" },
];

export function Podcast() {
  return (
    <section className="relative w-full bg-white pt-24 pb-24 text-[#0a0a0a] md:pt-32 md:pb-32">
      <div className="relative z-10 px-8 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-32">
          <div className="order-2 flex flex-col gap-12 md:order-2">
            <div aria-hidden className="hidden md:block" style={{ visibility: "hidden" }}>
              <h2
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(41px, 4.2vw, 73px)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.04em",
                }}
              >
                Делаем первый и крупнейший подкаст про IT, digital и бизнес в России
              </h2>
            </div>

            <div>
              <p
                className="text-[#0a0a0a]"
                style={{
                  fontSize: "clamp(27px, 2.2vw, 41px)",
                  fontWeight: 500,
                  lineHeight: 1.15,
                  letterSpacing: "-0.025em",
                }}
              >
                Мы запустили его одними из первых на рынке — интервью с
                основателями студий, продакт-менеджерами, разработчиками и
                предпринимателями. Без пресс-релизов, без глянца.
              </p>

              <a
                href="https://youtube.com/@odnoynogoy"
                target="_blank"
                rel="noreferrer"
                className="lv-allep group/allep relative mt-[200px] inline-flex w-fit items-center gap-4 overflow-hidden rounded-full border border-black/25 py-4 pl-7 pr-3 text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white"
                style={{ fontSize: "clamp(18px, 1.2vw, 21px)", fontWeight: 500, letterSpacing: "-0.01em" }}
              >
                <span className="relative block overflow-hidden">
                  <span className="block transition-transform duration-500 group-hover/allep:-translate-y-full">
                    Смотреть все выпуски
                  </span>
                  <span className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover/allep:translate-y-0">
                    Смотреть все выпуски
                  </span>
                </span>
                <span className="relative grid h-11 w-11 shrink-0 overflow-hidden place-items-center rounded-full bg-[#0a0a0a] text-white transition-colors group-hover/allep:bg-white group-hover/allep:text-[#0a0a0a]">
                  <ArrowUpRight
                    className="h-5 w-5 transition-transform duration-500 group-hover/allep:translate-x-[200%] group-hover/allep:-translate-y-[200%]"
                    strokeWidth={1.75}
                  />
                  <ArrowUpRight
                    className="absolute h-5 w-5 -translate-x-[200%] translate-y-[200%] transition-transform duration-500 group-hover/allep:translate-x-0 group-hover/allep:translate-y-0"
                    strokeWidth={1.75}
                  />
                </span>
              </a>
            </div>

            <div className="border-t border-black/15 pt-8">
              <div
                className="mb-5 uppercase text-black/45"
                style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.18em" }}
              >
                снимали для
              </div>
              <div className="lv-logo-row flex flex-wrap items-center gap-x-10 gap-y-5 md:gap-x-14 md:gap-y-6">
                {clientLogos.map((l) => (
                  <span
                    key={l.name}
                    className="flex h-16 shrink-0 items-center md:h-[74px]"
                    style={l.offsetY ? { transform: `translateY(${l.offsetY}px)` } : undefined}
                  >
                    <img
                      src={l.url}
                      alt={l.name}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-auto max-w-[230px] object-contain opacity-75 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 md:max-w-[276px]"
                    />
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-10">
              {stats.map((s) => (
                <div key={s.l}>
                  <div
                    style={{
                      fontSize: "clamp(53px, 4.6vw, 89px)",
                      fontWeight: 500,
                      letterSpacing: "-0.045em",
                      lineHeight: 0.9,
                    }}
                  >
                    {s.n}
                  </div>
                  <div
                    className="mt-4 uppercase text-black/55"
                    style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.18em" }}
                  >
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 flex flex-col gap-10 md:order-1 md:gap-12">
            <div>
              <h2
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(41px, 4.2vw, 73px)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.04em",
                }}
              >
                Делаем первый и крупнейший подкаст про IT, digital и бизнес в России
              </h2>
            </div>

            <a
              href="https://youtube.com/@odnoynogoy"
              target="_blank"
              rel="noreferrer"
              className="group relative block aspect-video w-full overflow-hidden rounded-[22px] bg-neutral-900 transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(0,0,0,0.15)] md:rounded-[28px]"
            >
              <video
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                src={podcastVideo.url}
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="absolute inset-0 bg-black/25 transition-colors duration-500 group-hover:bg-black/45" />

              <span
                className="absolute left-5 top-5 inline-flex items-center rounded-full bg-white/95 px-4 py-2.5 uppercase text-[#0a0a0a] md:left-6 md:top-6 md:px-5 md:py-2.5"
                style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.16em" }}
              >
                @odnoynogoy
              </span>

              <span
                className="pointer-events-none absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/12 backdrop-blur-md ring-1 ring-white/40 transition-transform duration-500 group-hover:scale-105"
                style={{ height: "clamp(145px, 16vw, 231px)", width: "clamp(145px, 16vw, 231px)" }}
              >
                <Play
                  className="ml-2 fill-white stroke-white"
                  style={{ height: "40%", width: "40%" }}
                  strokeWidth={1}
                />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
