import { useState } from "react";
import { Play } from "lucide-react";
import { LazyVideo } from "@/components/LazyVideo";
import { TalkStoryModal } from "@/components/TalkStoryModal";
import { TALKS, talkTime, type TalkKey } from "@/data/talks";

/**
 * Карточка «слово команды» на первом экране кейса:
 * вертикальный превью-луп 9:16 без звука + подпись, по клику — сторис-плеер.
 */
export function CaseTalkCard({ talkKey, className = "" }: { talkKey: TalkKey; className?: string }) {
  const talk = TALKS[talkKey];
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className={`lv-talk-card flex flex-col items-start gap-4 ${className}`}>
        <button
          onClick={() => setOpen(true)}
          aria-label={`${talk.speaker} — ${talk.title}`}
          className="group relative w-[172px] shrink-0 overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-black/10 transition-transform duration-500 hover:-translate-y-1 md:w-[218px]"
          style={{ aspectRatio: "9 / 16" }}
        >
          <LazyVideo
            src={talk.preview}
            poster={talk.poster}
            loop
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <span className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-full bg-white text-black transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-0.5 h-4 w-4 fill-black" />
          </span>
        </button>

        <div className="w-full min-w-0 max-w-[24ch]">
          <div
            className="whitespace-nowrap uppercase text-black/40"
            style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.18em" }}
          >
            Слово команды · {talkTime(talk.duration)}
          </div>
          <div
            className="mt-2 text-pretty text-black"
            style={{ fontSize: "clamp(15px, 1.35vw, 20px)", fontWeight: 550, lineHeight: 1.2, letterSpacing: "-0.02em" }}
          >
            {talk.speaker}, {talk.role} — {talk.title}
          </div>
        </div>



      </div>


      <TalkStoryModal talk={talk} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
