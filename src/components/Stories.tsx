import { useState } from "react";
import { X } from "lucide-react";

const STORIES = [
  { id: 1, title: "Новый проект РУДН", gradient: "from-rose-500 to-orange-400" },
  { id: 2, title: "Наша команда", gradient: "from-fuchsia-500 to-pink-500" },
  { id: 3, title: "AI в дизайне", gradient: "from-sky-500 to-indigo-500" },
  { id: 4, title: "Битрикс кейс", gradient: "from-emerald-500 to-teal-500" },
  { id: 5, title: "Награды", gradient: "from-amber-400 to-orange-500" },
  { id: 6, title: "Процесс", gradient: "from-violet-500 to-purple-600" },
  { id: 7, title: "React‑разработка", gradient: "from-cyan-500 to-blue-500" },
  { id: 8, title: "Соцсети клиентов", gradient: "from-pink-500 to-rose-500" },
  { id: 9, title: "Митап", gradient: "from-yellow-400 to-red-500" },
];

export function Stories() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="media" className="border-t border-border py-16 md:py-24">
      <div className="px-6 md:px-10">
        <p className="text-sm font-light uppercase tracking-[0.14em] text-muted-foreground">
          Медиа · сторис
        </p>
        <h2 className="mt-4 max-w-2xl text-3xl font-light leading-tight tracking-tight md:text-5xl">
          Мгновения из жизни студии — процессы, релизы, команда
        </h2>
      </div>

      <div className="mt-10 flex gap-4 overflow-x-auto px-6 pb-4 md:mt-14 md:gap-6 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {STORIES.map((s) => (
          <button
            key={s.id}
            onClick={() => setActive(s.id)}
            className="group flex shrink-0 flex-col items-center gap-3"
          >
            <span className="rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[3px] transition-transform group-hover:scale-105">
              <span className="block rounded-full bg-background p-[3px]">
                <span
                  className={`block h-24 w-24 rounded-full bg-gradient-to-br ${s.gradient} md:h-28 md:w-28`}
                />
              </span>
            </span>
            <span className="max-w-[7rem] truncate text-center text-xs font-light text-foreground md:text-sm">
              {s.title}
            </span>
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setActive(null)}
        >
          <button
            onClick={() => setActive(null)}
            aria-label="Закрыть"
            className="absolute right-6 top-6 text-white/80 transition-colors duration-300 ease-out hover:text-white"
          >
            <X className="h-8 w-8" />
          </button>
          <div
            className={`aspect-[9/16] h-[80vh] max-h-[900px] w-auto rounded-2xl bg-gradient-to-br ${
              STORIES.find((s) => s.id === active)?.gradient
            } shadow-2xl`}
          />
        </div>
      )}
    </section>
  );
}
