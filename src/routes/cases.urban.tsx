import { byName } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight, CheckCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollAnimations";
import hero1 from "@/assets/cases/urban/hero-1.png.asset.json";
import hero2 from "@/assets/cases/urban/hero-2.png.asset.json";
import stage1 from "@/assets/cases/urban/stage-1.png.asset.json";
import stage2 from "@/assets/cases/urban/stage-2.png.asset.json";
import stage3 from "@/assets/cases/urban/stage-3.png.asset.json";
import result1 from "@/assets/cases/urban/result-1.png.asset.json";
import result2 from "@/assets/cases/urban/result-2.png.asset.json";
import result3 from "@/assets/cases/urban/result-3.png.asset.json";
import result4 from "@/assets/cases/urban/result-4.png.asset.json";

export const Route = createFileRoute("/cases/urban")({
  head: () => ({
    meta: [
      { title: "Urban Development — сайт для девелопера · Кейс Студии Т" },
      {
        name: "description",
        content:
          "Корпоративный сайт компании по реновации, флиппингу и управлению недвижимостью: аналитика ниши, дизайн, разработка на PHP и JS, чат-бот с финмоделями и кейсами.",
      },
      { property: "og:title", content: "Urban Development — современный сайт для real estate" },
      {
        property: "og:description",
        content:
          "Кейс Студии Т: сайт как основной канал привлечения инвесторов и клиентов, чат-бот с автоконсультациями, финмоделями и кейсами.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cases/urban" },
    ],
    links: [{ rel: "canonical", href: "/cases/urban" }],
  }),
  component: UrbanCase,
});

const TAGS = ["Аналитика", "Проектирование", "Дизайн", "Разработка", "Интеграции", "Тестирование"];

const PROBLEMS = [
  "Нечёткая презентация услуг приводила к низкой конверсии и путанице у инвесторов и владельцев объектов",
  "Отсутствие автоматизации консультаций перегружало менеджеров рутинными запросами о кейсах и финмоделях",
  "Сложность объяснения ниши реновации и флиппинга снижала доверие и скорость принятия решений клиентами",
];

const STAGES = [
  {
    title: "Анализ и проектирование",
    text: "Собрали требования через интервью с командой Urban, провели CustDev с инвесторами и владельцами объектов, спроектировали структуру",
  },
  {
    title: "Дизайн и прототипирование",
    text: "Разработали эффектный, но строгий и минималистичный UI/UX с отзывчивым дизайном, анимацией и блоками услуг; протестировали wireframes на usability",
  },
  {
    title: "Вёрстка и разработка",
    text: "Создали сайт на PHP для серверной логики, JavaScript (включая чат-бот и интерактивные элементы), HTML5 и CSS3/SCSS для фронтенда; интегрировали чат-бот с автоконсультациями и финмоделями",
  },
  {
    title: "Тестирование и интеграции",
    text: "Проверили безопасность, скорость, кроссбраузерность; настроили аналитику и формы заявок",
  },
  {
    title: "Запуск и поддержка",
    text: "Деплой с мониторингом, обучение команды",
  },
];

const STACK = [
  { title: "Backend", value: "PHP" },
  { title: "Frontend", value: "JavaScript, HTML5, CSS3/SCSS" },
  { title: "Автоматизация", value: "Чат-бот с финмоделями и кейсами" },
  { title: "Аналитика", value: "Формы заявок, сквозная аналитика" },
];

const RESULTS = [
  "Сайт стал основным каналом привлечения клиентов и инвесторов, чётко объясняя сложные услуги вроде реновации и флиппинга",
  "Чат-бот разгружает команду, предоставляя финмодели и кейсы мгновенно, что ускоряет сделки в несколько раз",
  "Разные сценарии для разных ЦА: стать инвестором, отдать объект в управление, купить или продать недвижимость",
  "Проект вошёл в портфолио как пример цифровой трансформации для real estate — с фокусом на удобство и автоматизацию",
];

function UrbanCase() {
  return (
    <>
      <Header />
      <div className="lv-case-close fixed right-6 top-[100px] z-[40] md:right-12 md:top-[120px]">
        <Link
          to="/cases"
          aria-label="Закрыть кейс"
          className="group relative grid h-16 w-16 place-items-center rounded-full border border-black/10 bg-black text-white shadow-lg transition-all hover:scale-105 md:h-20 md:w-20"
        >
          <div className="absolute inset-0 scale-0 rounded-full bg-white transition-transform duration-300 group-hover:scale-100" />
          <X className="relative z-10 h-8 w-8 transition-colors duration-300 group-hover:text-black" strokeWidth={1.5} />
        </Link>
      </div>

      <main className="lv-case-page relative w-full bg-white text-[#0a0a0a] pt-[80px]">
        {/* TOP PROJECT NAV BAR */}
        <div className="relative flex w-full items-center justify-between px-8 py-12 md:px-12 md:py-20">
          <div className="flex items-center gap-6">
            <span className="text-2xl md:text-3xl font-medium tracking-tight uppercase">Urban Development</span>
            <div className="h-12 w-px bg-black/10 hidden md:block" />
            <span className="hidden md:block text-black/40 uppercase" style={{ fontSize: "13px", letterSpacing: "0.2em" }}>
              Сайты и сервисы / Недвижимость
            </span>
          </div>

          <div className="lv-case-team flex items-center gap-6 md:gap-12">
            <div className="flex items-start -space-x-8 md:-space-x-12">
              {["Екатерина", "Мария", "Илья", "Александр"].map((name, idx) => (
                <div
                  key={name}
                  className="relative h-24 w-24 md:h-[156px] md:w-[156px] overflow-hidden rounded-full border-[8px] border-white ring-1 ring-black/5 bg-white"
                  style={{ zIndex: 10 - idx }}
                >
                  <img loading="lazy" decoding="async" src={byName(name).photo} alt={name} title={name} className="h-full w-full object-cover object-[center_20%]" />
                </div>
              ))}
            </div>
            <div className="text-xs md:text-sm font-medium text-black/40 uppercase tracking-[0.2em] leading-tight max-w-[100px] md:max-w-none pt-4">
              Команда проекта
            </div>
          </div>
        </div>

        {/* INTRO */}
        <section className="px-8 pt-12 pb-24 md:px-12 md:pt-20 md:pb-40">
          <div className="w-full">
            <h1
              className="text-black"
              style={{ fontWeight: 500, fontSize: "clamp(65px, 11vw, 221px)", lineHeight: 0.8, letterSpacing: "-0.06em" }}
            >
              Вторая жизнь<br />недвижимости
            </h1>

            <div className="mt-20 grid grid-cols-1 gap-20 border-t border-black/10 pt-20 md:grid-cols-12 md:gap-32">
              <div className="md:col-span-4">
                <div className="space-y-12">
                  <div>
                    <span className="block text-black/40 uppercase mb-4" style={{ fontSize: "16px", letterSpacing: "0.15em" }}>Услуги</span>
                    <div className="flex flex-wrap gap-2">
                      {TAGS.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-black/10 px-5 py-2 text-black/70 bg-neutral-50"
                          style={{ fontSize: "18px", letterSpacing: "-0.01em" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href="https://urbandev.pro/"
                    target="_blank"
                    rel="noreferrer"
                    className="group relative inline-flex items-center gap-6 overflow-hidden rounded-full border border-black/25 py-5 pl-10 pr-4 text-white bg-black transition-colors hover:border-black hover:bg-white hover:text-black"
                  >
                    <span
                      className="relative block overflow-hidden"
                      style={{
                        fontWeight: 500,
                        fontSize: "clamp(18px, 1.2vw, 21px)",
                        lineHeight: 1.1,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      <span className="block transition-transform duration-500 group-hover:-translate-y-full">
                        Открыть сайт
                      </span>
                      <span className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                        Открыть сайт
                      </span>
                    </span>
                    <span className="relative grid h-14 w-14 shrink-0 overflow-hidden place-items-center rounded-full bg-white text-black transition-colors group-hover:bg-black group-hover:text-white">
                      <ArrowUpRight
                        className="h-6 w-6 transition-transform duration-500 group-hover:translate-x-[200%] group-hover:-translate-y-[200%]"
                        strokeWidth={1.75}
                      />
                      <ArrowUpRight
                        className="absolute h-6 w-6 -translate-x-[200%] translate-y-[200%] transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0"
                        strokeWidth={1.75}
                      />
                    </span>
                  </a>
                </div>
              </div>

              <div className="md:col-span-8">
                <p
                  className="text-black/80 font-normal"
                  style={{ fontSize: "clamp(25px, 2.5vw, 43px)", lineHeight: 1.25, letterSpacing: "-0.03em" }}
                >
                  Компания, которая занимается недвижимостью: реновация, флиппинг, аренда, привлечение инвестиций
                  и&nbsp;управление объектами. Мы&nbsp;разработали современный корпоративный сайт, который подчёркивает
                  экспертизу в&nbsp;преображении объектов, привлечении инвестиций и&nbsp;управлении активами.
                </p>
                <div className="mt-24 grid grid-cols-2 gap-16 md:gap-24 border-t border-black/10 pt-20">
                  {[
                    { v: "5", l: "этапов реализации" },
                    { v: "3", l: "целевые аудитории" },
                    { v: "24/7", l: "автоконсультации чат-бота" },
                    { v: "100%", l: "адаптив под все устройства" },
                  ].map((s, i) => (
                    <div key={i} className="flex flex-col gap-3">
                      <div style={{ fontWeight: 500, fontSize: "clamp(57px, 6vw, 121px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                        {s.v}
                      </div>
                      <div className="text-black/50 text-sm md:text-base font-medium uppercase tracking-widest leading-tight">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HERO VIDEO */}
        <section className="pb-24 md:pb-40">
          <ScrollReveal direction="up">
            <div className="relative mx-auto w-full aspect-[5/4] overflow-hidden bg-neutral-100">
              <CoverVideo
                mp4={CASE_MEDIA.urban.mp4}
                webm={CASE_MEDIA.urban.webm}
                poster={CASE_MEDIA.urban.poster}
                className="h-full w-full object-contain"
              />
            </div>
          </ScrollReveal>
        </section>

        {/* HERO SCREENS */}
        <section className="px-8 pb-24 md:px-12 md:pb-40">
          <ScrollReveal direction="up">
            <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-12">
              <img loading="lazy" decoding="async" src={hero1.url} alt="Главный экран сайта Urban Development" className="lv-urban-shot-wide w-full" />
              <img loading="lazy" decoding="async" src={hero2.url} alt="Блок услуг компании Urban Development" className="lv-urban-shot-wide w-full" />
            </div>
          </ScrollReveal>
        </section>

        {/* GOALS */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 1
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Цели проекта
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px]">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    Создать основной канал привлечения инвесторов и&nbsp;клиентов&nbsp;— для демонстрации услуг и&nbsp;возможностей
                    реновации, флиппинга и&nbsp;управления недвижимостью. Показать кейсы по&nbsp;инвестированию.
                  </p>
                  <p>
                    Вторая задача&nbsp;— упростить взаимодействие через чат-бот с&nbsp;финмоделями и&nbsp;кейсами и&nbsp;разгрузить
                    менеджеров от&nbsp;повторяющихся вопросов.
                  </p>
                  <p>
                    Сайт должен повысить конверсию заявок и&nbsp;упростить коммуникацию за&nbsp;счёт удобного интерфейса
                    для разной целевой аудитории.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* TASKS */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 2
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Задачи проекта
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px]">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    Сайт должен чётко презентовать услуги и&nbsp;повести по&nbsp;разным сценариям: стать инвестором, отдать объект
                    в&nbsp;управление, купить или продать недвижимость.
                  </p>
                  <p>
                    Мы&nbsp;собрали аналитику ниши, выявили потребности и&nbsp;паттерны для нескольких ЦА&nbsp;— инвесторов, владельцев
                    объектов и&nbsp;покупателей. Особое внимание уделили дизайну и&nbsp;интерфейсу, демонстрации преимуществ.
                  </p>
                  <p>
                    Компания делает очень красивые объекты, даёт вторую жизнь недвижимости с&nbsp;премиальным уровнем
                    и&nbsp;подходом. Нужно было отобразить всё это в&nbsp;дизайне и&nbsp;интерфейсе.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* PROBLEMS */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 3
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Проблемы,<br />которые мы закрыли
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px]">
              <ScrollReveal direction="up">
                <div className="space-y-8">
                  {PROBLEMS.map((p, i) => (
                    <div key={i} className="flex gap-8 border-t border-black/10 pt-8">
                      <span className="text-black/30 tabular-nums" style={{ fontSize: "18px", fontWeight: 500, letterSpacing: "0.05em" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-black/80" style={{ fontSize: "clamp(20px, 1.4vw, 27px)", lineHeight: 1.4, letterSpacing: "-0.01em" }}>
                        {p}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* QUOTE */}
        <section className="px-8 py-32 md:px-12 md:py-48 border-t border-black/10">
          <ScrollReveal direction="up">
            <div className="mx-auto flex w-full max-w-[720px] lg:max-w-[1000px] flex-col md:flex-row gap-12 items-start bg-neutral-50 p-12 rounded-[40px] border border-black/5">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-black/5">
                <img loading="lazy" decoding="async" src={byName("Мария").photo} alt="Мария" className="h-full w-full object-cover object-[center_20%]" />
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">
                  «Компания даёт объектам вторую жизнь на&nbsp;премиальном уровне&nbsp;— и&nbsp;интерфейс должен звучать так&nbsp;же:
                  строго, минималистично, с&nbsp;акцентом на&nbsp;фотографии объектов и&nbsp;цифрах доходности»
                </p>
                <div className="flex flex-col">
                  <span className="font-bold text-lg uppercase tracking-wider">Мария</span>
                  <span className="text-black/40 text-sm uppercase tracking-widest">Старший дизайнер</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* STAGES */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 4
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Этапы реализации
                </h2>
                <p className="mt-10 text-black/50" style={{ fontSize: "18px", lineHeight: 1.5 }}>
                  Проект реализован в 5 ключевых этапов для обеспечения качества и соответствия бизнес-целям.
                </p>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px]">
              <ScrollReveal direction="up">
                <div className="space-y-8">
                  {STAGES.map((s, i) => (
                    <div key={i} className="border-t border-black/10 pt-8">
                      <span className="block uppercase text-black/40 mb-4" style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.2em" }}>
                        {String(i + 1).padStart(2, "0")} — {s.title}
                      </span>
                      <p className="text-black/80" style={{ fontSize: "clamp(20px, 1.4vw, 27px)", lineHeight: 1.4, letterSpacing: "-0.01em" }}>
                        {s.text}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* PROCESS SCREENS */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <div className="grid grid-cols-1 gap-12">
                <img loading="lazy" decoding="async" src={stage1.url} alt="Раздел услуг сайта Urban Development" className="lv-urban-shot-wide w-full" />
                <img loading="lazy" decoding="async" src={stage2.url} alt="Раздел для инвесторов с финансовыми моделями" className="lv-urban-shot-wide w-full" />
                <img loading="lazy" decoding="async" src={stage3.url} alt="Кейсы объектов и результаты реновации" className="lv-urban-shot-wide w-full" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* SOLUTION */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 5
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Решение
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    Спроектировали структуру с&nbsp;нуля: ключевые блоки для услуг, инструмент консультаций, разделы для инвесторов
                    с&nbsp;финансовыми моделями и&nbsp;кейсами. Интегрировали плавную анимацию, отзывчивый дизайн и&nbsp;призывы
                    к&nbsp;действию для оперативной связи.
                  </p>
                  <p>
                    Сайт построен на&nbsp;PHP и&nbsp;JavaScript для динамики, обеспечивая лёгкое обновление контента, безопасность
                    и&nbsp;высокую скорость загрузки. Автоматизировали подачу заявок через чат-бот, что сильно упростило работу
                    менеджеров и&nbsp;повысило конверсию.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
                  {STACK.map((s) => (
                    <div key={s.title} className="border-t border-black/10 pt-8">
                      <span className="block uppercase text-black/40 mb-4" style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.2em" }}>
                        {s.title}
                      </span>
                      <div style={{ fontWeight: 500, fontSize: "clamp(23px, 2vw, 37px)", lineHeight: 1.1, letterSpacing: "-0.03em" }}>
                        {s.value}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* RESULTS */}
        <section className="bg-neutral-900 text-white px-8 py-40 md:px-12 md:py-80 overflow-hidden border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-12 gap-24 items-start">
            <div className="md:col-span-5">
              <ScrollReveal direction="left">
                <span className="block uppercase text-white/40 mb-10" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  финал
                </span>
                <h2 style={{ fontSize: "clamp(49px, 4.5vw, 89px)", fontWeight: 500, lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Результаты
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-7">
              <ScrollReveal direction="right">
                <div className="space-y-10">
                  {RESULTS.map((t, i) => (
                    <div key={i} className="flex gap-8 group border-t border-white/10 pt-8">
                      <CheckCircle className="w-9 h-9 shrink-0 text-white/20 group-hover:text-white transition-colors" />
                      <div className="text-2xl md:text-3xl font-medium leading-snug">{t}</div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* RESULT SCREENS */}
        <section className="px-8 py-40 md:px-12 md:py-64">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                <img loading="lazy" decoding="async" src={result1.url} alt="Экран сайта Urban Development: инвестиции" className="lv-urban-shot w-full" />
                <img loading="lazy" decoding="async" src={result2.url} alt="Экран сайта Urban Development: управление объектами" className="lv-urban-shot w-full" />
                <img loading="lazy" decoding="async" src={result3.url} alt="Экран сайта Urban Development: кейсы" className="lv-urban-shot w-full" />
                <img loading="lazy" decoding="async" src={result4.url} alt="Экран сайта Urban Development: чат-бот и заявки" className="lv-urban-shot w-full" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-white px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full flex flex-col md:flex-row justify-between items-end gap-20">
            <div className="max-w-4xl">
              <ScrollReveal direction="up">
                <h2 style={{ fontSize: "clamp(49px, 4.5vw, 85px)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.04em" }}>
                  Готовы обсудить <br /> ваш проект?
                </h2>
                <p className="mt-12 text-black/50 text-2xl max-w-2xl leading-relaxed">
                  Мы поможем упаковать сложные услуги, автоматизировать консультации и превратить сайт в основной канал продаж.
                </p>
              </ScrollReveal>
            </div>

            <Link
              to="/contacts"
              hash="zayavka"
              className="group relative inline-flex items-center gap-6 overflow-hidden rounded-full border border-black py-8 pl-16 pr-6 text-white bg-black transition-all hover:bg-white hover:text-black duration-500"
            >
              <span className="relative z-10 text-2xl font-medium tracking-tight">Обсудить проект</span>
              <span className="relative z-10 grid h-16 w-16 place-items-center rounded-full bg-white text-black transition-colors group-hover:bg-black group-hover:text-white">
                <ArrowUpRight className="h-8 w-8 transition-transform duration-500 group-hover:translate-x-[200%] group-hover:-translate-y-[200%]" strokeWidth={1.5} />
                <ArrowUpRight className="absolute h-8 w-8 -translate-x-[200%] translate-y-[200%] transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" strokeWidth={1.5} />
              </span>
            </Link>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}
