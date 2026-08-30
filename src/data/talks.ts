export type Talk = {
  /** Вертикальное видео 9:16 (mp4, h264, сжатое) */
  src: string;
  poster: string;
  speaker: string;
  role: string;
  /** Короткая подпись, о чём видео */
  title: string;
  /** Длительность в секундах — для подписи */
  duration: number;
};

const base = "/media/talks";

export const TALKS = {
  about: {
    src: `${base}/talk-about_tdsgn.mp4`,
    poster: `${base}/talk-about_tdsgn.jpg`,
    speaker: "Анастасия",
    role: "директор студии",
    title: "О студии",
    duration: 60,
  },
  principles: {
    src: `${base}/talk-principal.mp4`,
    poster: `${base}/talk-principal.jpg`,
    speaker: "Валерий",
    role: "основатель студии",
    title: "Принципы Т-студии",
    duration: 63,
  },
  rudn: {
    src: `${base}/talk-rudn.mp4`,
    poster: `${base}/talk-rudn.jpg`,
    speaker: "Анастасия",
    role: "директор студии",
    title: "О проекте РУДН",
    duration: 51,
  },
  alfacapital: {
    src: `${base}/talk-alfa.mp4`,
    poster: `${base}/talk-alfa.jpg`,
    speaker: "Валерий",
    role: "основатель студии",
    title: "Об Альфа-Капитале",
    duration: 62,
  },
} satisfies Record<string, Talk>;

export type TalkKey = keyof typeof TALKS;

/** «0:48» из секунд */
export function talkTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
