import { byName } from "@/data/team";
import { useState } from "react";

const speaker = byName("Анастасия");
import { Play, X, Video } from "lucide-react";

/**
 * Inline "voice message"-styled card that opens a vertical story-format video.
 * Sits under the company block. Waveform + explicit "видео" chip so it reads
 * as a video message, not just audio.
 */
export function FounderVoiceCard() {
  const [open, setOpen] = useState(false);
  const bars = Array.from({ length: 26 });

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Анастасия — видео о студии"
        className="lv-voice-card group inline-flex items-stretch gap-6"
      >
        {/* Left parenthesis */}
        <svg
          aria-hidden="true"
          viewBox="0 0 34 150"
          className="h-[95px] w-[26px] self-center text-foreground/42 md:h-[120px] md:w-[30px]"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
        >
          <path d="M28 6 C 2 40, 2 110, 28 144" />
        </svg>

        <div className="flex items-center gap-5 py-2">
          {/* Big avatar with play badge at bottom-right */}
          <div className="relative h-32 w-32 shrink-0 rounded-full border-2 border-foreground/42 p-[7px] md:h-40 md:w-40">
            <div className="h-full w-full overflow-hidden rounded-full">
              <img loading="lazy" decoding="async"
                src={speaker.photo}
                alt=""
                className="h-full w-full object-cover object-[center_18%] transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            {/* Play badge overlapping the avatar edge */}
            <span className="absolute -bottom-1 -right-1 grid h-12 w-12 place-items-center rounded-full bg-foreground text-background ring-4 ring-background transition-transform duration-300 group-hover:scale-105 md:h-14 md:w-14">
              <Play className="ml-0.5 h-5 w-5 fill-background" />
            </span>
          </div>

          {/* Waveform + label — visually attached to the avatar */}
          <div className="flex flex-col items-start gap-3">
            <div className="flex h-14 items-center gap-[3px] md:h-16">
              {bars.map((_, i) => (
                <span
                  key={i}
                  className="waveform-bar block w-[3px] rounded-full bg-foreground"
                  style={{
                    animationDelay: `${(i % 8) * 0.09}s`,
                    animationPlayState: "running",
                  }}
                />
              ))}
            </div>

            <div className="flex flex-col items-start gap-2">
              <span
                className="flex items-center gap-1.5 rounded-full border border-foreground/25 px-2.5 py-1 uppercase text-foreground"
                style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.18em" }}
              >
                <Video className="h-3 w-3" strokeWidth={2} /> видео · 0:48
              </span>
              <span
                className="text-left text-foreground"
                style={{
                  fontSize: "clamp(19px, 1.4vw, 23px)",
                  fontWeight: 600,
                  lineHeight: 1.2,
                  letterSpacing: "-0.015em",
                }}
              >
                Анастасия, директор студии<br />— о студии
              </span>
            </div>
          </div>
        </div>

        {/* Right parenthesis */}
        <svg
          aria-hidden="true"
          viewBox="0 0 34 150"
          className="h-[95px] w-[26px] self-center text-foreground/42 md:h-[120px] md:w-[30px]"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
        >
          <path d="M6 6 C 32 40, 32 110, 6 144" />
        </svg>
      </button>


      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setOpen(false)}
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Закрыть"
            className="absolute right-6 top-6 text-white/80 transition-colors duration-300 ease-out hover:text-white"
          >
            <X className="h-8 w-8" />
          </button>
          <video
            className="aspect-[9/16] h-[85vh] w-auto rounded-2xl bg-neutral-900 object-cover shadow-2xl"
            src="/media/698685c8-1f62-4457-90b2-80be64faff65/odnoy.mp4"
            poster={speaker.photo}
            autoPlay
            controls
            playsInline
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
