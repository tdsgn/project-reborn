import { Asterisk, Award, Star, Trophy, Medal, Sparkles, Crown, Zap } from "lucide-react";
import { FounderVoiceCard } from "./FounderVoiceCard";


// Company + numbers block — parametr.space geometric grid:
// full-bleed hairlines frame every cell, vertical dividers run edge-to-edge.

const stats = [
  { value: "17", unit: "лет", caption: "на digital-рынке, отточенные процессы и опытная команда" },
  { value: "350+", unit: "проектов", caption: "сайты, сервисы, приложения и креатив для крупного бизнеса" },
  { value: "53", unit: "награды", caption: "одно из самых награждаемых digital-агентств Сибири" },
];

const awards = [
  { icon: Asterisk, count: 3, label: "European Design Awards" },
  { icon: Zap, count: 2, label: "FWA" },
  { icon: Sparkles, count: 4, label: "CSS Design Awards" },
  { icon: Star, count: 3, label: "Awwwards" },
  { icon: Trophy, count: 15, label: "Рейтинг Рунета" },
  { icon: Award, count: 12, label: "Tagline" },
  { icon: Medal, count: 8, label: "Золотой сайт" },
  { icon: Crown, count: 6, label: "Workspace Digital Awards" },
];

function AwardChip({
  icon: Icon,
  count,
  label,
}: {
  icon: typeof Asterisk;
  count: number;
  label: string;
}) {
  // Chulakov-style coin stack: one ring per award, tight offset, capped.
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
            const i = shown - 1 - idx; // draw back-to-front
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
          <span data-no-count>×{count}</span>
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


export function Numbers() {
  return (
    <section className="w-full border-t border-foreground/15 px-6 pb-14 md:px-10 md:pb-20">
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left — company */}
          <div className="md:border-r md:border-foreground/15 p-8 pt-[100px] pb-20 md:p-12 md:pt-[140px] md:pb-28" data-reveal-stagger="0.1">
            <h2
              className="lv-company-h2 mb-20 block text-foreground md:mb-32"
              style={{
                fontWeight: 500,
                fontSize: "clamp(57px, 6.5vw, 113px)",
                lineHeight: 0.95,
                letterSpacing: "-0.04em",
              }}
            >
              Компания
            </h2>

            <p
              className="max-w-[1040px] text-foreground"
              style={{
                fontWeight: 400,
                fontSize: "clamp(23px, 1.9vw, 33px)",
                lineHeight: 1.35,
                letterSpacing: "-0.015em",
              }}
            >
              Работаем с крупными и средними компаниями из широкого спектра отраслей — от банков и
              авиакомпаний до IT-дистрибуторов и промышленных корпораций. Разрабатываем сайты,
              сервисы и мобильные приложения, ведём соцсети и делаем креатив с использованием AI.
              Умеем в сложные интеграции, сжатые сроки и прозрачные процессы.
            </p>

            <div className="lv-voice-wrap mt-24 flex justify-end md:mt-32 md:pr-[100px]">
              <FounderVoiceCard />
            </div>
          </div>

          {/* Right — numbers, parametr-style: huge numeral + tiny superscript unit + bottom-right caption */}
          <ul className="md:grid md:h-full md:grid-rows-3">
            {stats.map((s, i) => (
              <li
                key={i}
                className={`lv-stat-row relative flex min-h-[320px] items-start justify-between gap-6 px-8 pb-20 pt-20 md:min-h-[380px] md:px-14 md:pb-24 md:pt-24 ${
                  i > 0 ? "border-t border-foreground/15" : ""
                }`}
                data-reveal-stagger="0.1"
              >
                <div className="flex items-start">
                  <span
                    className="text-foreground"
                    style={{
                      fontWeight: 500,
                      fontSize: "clamp(121px, 14vw, 241px)",
                      lineHeight: 0.85,
                      letterSpacing: "-0.055em",
                    }}
                  >
                    {s.value}
                  </span>
                  <span
                    className="mt-2 ml-2 uppercase text-foreground md:mt-3 md:ml-3"
                    style={{
                      fontWeight: 500,
                      fontSize: "clamp(14px, 0.95vw, 18px)",
                      letterSpacing: "0.04em",
                      lineHeight: 1,
                    }}
                  >
                    {s.unit}
                  </span>
                </div>

                <p
                  className="lv-stat-caption max-w-[300px] self-end text-right text-foreground/75"
                  style={{
                    fontWeight: 400,
                    fontSize: "clamp(18px, 1.25vw, 23px)",
                    lineHeight: 1.4,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {s.caption}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Awards */}
        <div className="border-t border-foreground/15 pb-[100px] md:pb-[140px]">
          <div className="px-8 md:px-12 pt-[100px] pb-10 md:pt-[140px] md:pb-14">
            <h2
              className="block text-foreground"
              style={{
                fontWeight: 500,
                fontSize: "clamp(57px, 6.5vw, 113px)",
                lineHeight: 0.95,
                letterSpacing: "-0.04em",
              }}
            >
              Награды
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" data-reveal-stagger="0.1" data-reveal-wrap="4">
            {awards.map((a) => (
              <div key={a.label}>
                <AwardChip {...a} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
