import { byName, captionRole } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight, CheckCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollAnimations";
import shotCupisMain from "@/assets/cases/cupis/1-3.png.asset.json";
import shotCupisMobile from "@/assets/cases/cupis/2-2.png.asset.json";
import shotItisMain from "@/assets/cases/cupis/3-3.png.asset.json";
import shotItisJobs from "@/assets/cases/cupis/4-3.png.asset.json";
import shotItisProjects from "@/assets/cases/cupis/5-2.png.asset.json";
import shotHrLanding from "@/assets/cases/cupis/6-2.png.asset.json";
import shotWallet from "@/assets/cases/cupis/7-2.png.asset.json";
import shotMobileCard from "@/assets/cases/cupis/8-2.png.asset.json";

export const Route = createFileRoute("/cases/cupis")({
  head: () => ({
    meta: [
      { title: "ЕДИНЫЙ ЦУПИС — поддержка и развитие цифровой экосистемы · Кейс Студии Т" },
      {
        name: "description",
        content:
          "Составной кейс: сайт ЕДИНЫЙ ЦУПИС на 1С-Битрикс, сервис ЦУПИС, HR-платформа ИТИС, лендинги Кошелька и Мобильной карты. Поддержка по SLA, мониторинг безопасности, docker и автодеплой.",
      },
      { property: "og:title", content: "ЕДИНЫЙ ЦУПИС — пять продуктов одной экосистемы" },
      {
        property: "og:description",
        content:
          "Как Т-студия ведёт пять цифровых продуктов финтех-группы ЦУПИС: от переезда основного сайта на 1С-Битрикс до HR-платформы и продуктовых лендингов.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cases/cupis" },
    ],
    links: [{ rel: "canonical", href: "/cases/cupis" }],
  }),
  component: CupisCase,
});

const TAGS = [
  "Поддержка по SLA",
  "Дизайн",
  "1С-Битрикс",
  "Frontend",
  "Безопасность",
  "DevOps",
  "HR-платформа",
];

const STATS = [
  { v: "5", l: "продуктов в работе" },
  { v: "24/7", l: "мониторинг и SLA" },
  { v: "1С-Битрикс", l: "перенос с самописной CMS" },
  { v: "ЦБ РФ", l: "сайт в реестре регулятора" },
];

type SubProject = {
  n: string;
  name: string;
  kicker: string;
  lead: string;
  body: string[];
  bullets?: string[];
  link?: { label: string; href: string };
  shots: { src: string; alt: string; wide?: boolean }[];
  dark?: boolean;
};

const PROJECTS: SubProject[] = [
  {
    n: "01",
    name: "ЕДИНЫЙ ЦУПИС",
    kicker: "Основной сайт группы",
    lead:
      "Перенесли основной сайт ЕДИНЫЙ ЦУПИС с самописной CMS на 1С-Битрикс. Сайт находится в реестре Центрального банка, поэтому весь процесс подчинён требованиям регулятора и работе по SLA.",
    body: [
      "Разобрали легаси-код старой CMS, собрали структуру заново и перенесли контент без потери позиций и без простоя. После релиза остались на поддержке: еженедельный мониторинг безопасности, обновления ядра и модулей, регулярные бэкапы.",
      "Разработку и релизы ведём в docker-контейнерах с автодеплоем — это позволяет выкатывать правки быстро и предсказуемо, а откатываться безопасно.",
    ],
    bullets: [
      "Перенос с самописной CMS на 1С-Битрикс",
      "Еженедельный мониторинг безопасности и обновления",
      "Docker-контейнеры и автоматический деплой",
      "Работа по SLA с фиксированным временем реакции",
    ],
    link: { label: "Открыть сайт", href: "https://cupis.ru/" },
    shots: [{ src: shotCupisMain.url, alt: "Главная страница сайта ЕДИНЫЙ ЦУПИС", wide: true }],
  },
  {
    n: "02",
    name: "ЦУПИС, сервис",
    kicker: "Платёжный сервис и мобильный интерфейс",
    lead:
      "Продуктовая часть экосистемы — сервис приёма и учёта интерактивных ставок с мобильным приложением. Отвечаем за визуальную часть и интерфейсные сценарии.",
    body: [
      "Собрали единый визуальный язык для веба и мобильного приложения: одинаковые состояния, единая типографика и иконки, компактные карточки операций. Интерфейс рассчитан на быстрые сценарии — пополнение, вывод, история операций.",
    ],
    shots: [{ src: shotCupisMobile.url, alt: "Мобильный интерфейс сервиса ЦУПИС" }],
    dark: true,
  },
  {
    n: "03",
    name: "ИТИС",
    kicker: "IT-компания группы: сайт и бренд работодателя",
    lead:
      "Сайт технологического подразделения — витрина проектов и главный инструмент найма. Тон дружелюбный, интерфейс лаконичный, вся навигация подчинена одной цели: довести разработчика до отклика.",
    body: [
      "Сделали три ключевых контура: рассказ о компании, витрину проектов платёжной экосистемы и раздел вакансий с карточками ролей и формой отклика.",
    ],
    bullets: [
      "Главная с приветственным блоком и позиционированием",
      "Раздел вакансий: карточки ролей, требования, форма отклика",
      "Витрина проектов: платёжная экосистема, Первый ЦУПИС, ЖКХ",
    ],
    shots: [
      { src: shotItisMain.url, alt: "Главная страница сайта ИТИС", wide: true },
      { src: shotItisJobs.url, alt: "Раздел вакансий ИТИС" },
      { src: shotItisProjects.url, alt: "Раздел проектов ИТИС" },
    ],
  },
  {
    n: "04",
    name: "Карьера в ЕДИНОМ ЦУПИС",
    kicker: "HR-лендинг группы",
    lead:
      "Отдельный HR-контур для всей группы: команда, ценности, условия и открытые позиции на одной странице с живыми фотографиями сотрудников.",
    body: [
      "Лендинг работает как точка входа для кандидатов из разных каналов: крупные фотоблоки, короткие смысловые секции и один сквозной call-to-action.",
    ],
    shots: [{ src: shotHrLanding.url, alt: "HR-лендинг «Карьера» ЕДИНЫЙ ЦУПИС", wide: true }],
    dark: true,
  },
  {
    n: "05",
    name: "Кошелёк",
    kicker: "Продуктовый лендинг",
    lead:
      "Надёжный и быстрый Кошелёк для операций с букмекерскими компаниями. Лендинг объясняет продукт за один экран и ведёт к установке приложения.",
    body: [
      "Структура выстроена вокруг сценариев пользователя: пополнение, вывод, безопасность и поддержка. Продуктовые скриншоты показывают интерфейс в действии, а не абстрактные иллюстрации.",
    ],
    shots: [{ src: shotWallet.url, alt: "Лендинг «Кошелёк ЦУПИС»", wide: true }],
  },
  {
    n: "06",
    name: "Мобильная карта",
    kicker: "Сайт платёжных решений",
    lead:
      "Платёжные решения и сопутствующие услуги — корпоративный сайт с понятной сеткой продуктов и разделами для партнёров.",
    body: [
      "Строгая типографика, спокойная палитра и акцент на доверии: лицензии, партнёры, прозрачные условия. Сайт поддерживается тем же контуром, что и остальные проекты группы.",
    ],
    shots: [{ src: shotMobileCard.url, alt: "Сайт «Мобильная карта»", wide: true }],
    dark: true,
  },
];

const SUPPORT = [
  "Еженедельный мониторинг безопасности и уязвимостей",
  "Плановые обновления ядра, модулей и зависимостей",
  "Docker-контейнеры и автодеплой на среды заказчика",
  "Регулярное резервное копирование и проверка восстановления",
  "Фиксированное время реакции и приоритеты инцидентов по SLA",
];

const RESULTS = [
  "Основной сайт переехал с самописной CMS на 1С-Битрикс без простоя и потери контента",
  "Пять продуктов группы ведутся в едином визуальном языке и одном контуре поддержки",
  "Требования регулятора закрыты процессами: мониторинг, обновления, бэкапы, SLA",
  "Релизы предсказуемые: docker-контейнеры и автодеплой вместо ручных выкладок",
  "HR-контур группы и ИТИС работают как самостоятельный канал найма",
];

function CupisCase() {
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
            <span className="text-2xl md:text-3xl font-medium tracking-tight uppercase">ЕДИНЫЙ ЦУПИС</span>
            <div className="h-12 w-px bg-black/10 hidden md:block" />
            <span className="hidden md:block text-black/40 uppercase" style={{ fontSize: "13px", letterSpacing: "0.2em" }}>
              Финтех / Поддержка и развитие продуктов
            </span>
          </div>

          <div className="lv-case-team flex items-center gap-6 md:gap-12">
            <div className="flex items-start -space-x-8 md:-space-x-12">
              {["Ольга", "Дмитрий", "Илья", "Александр"].map((name, idx) => (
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
              style={{ fontWeight: 500, fontSize: "clamp(57px, 10vw, 201px)", lineHeight: 0.85, letterSpacing: "-0.06em" }}
            >
              Пять продуктов<br />одной экосистемы
            </h1>

            <div className="mt-20 grid grid-cols-1 gap-20 border-t border-black/10 pt-20 md:grid-cols-12 md:gap-32">
              <div className="md:col-span-4">
                <span className="block text-black/40 uppercase mb-4" style={{ fontSize: "16px", letterSpacing: "0.15em" }}>
                  Услуги
                </span>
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
                <a
                  href="https://cupis.ru/"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative mt-10 inline-flex items-center gap-6 overflow-hidden rounded-full border border-black/25 py-5 pl-10 pr-4 text-white bg-black transition-colors hover:border-black hover:bg-white hover:text-black"
                >
                  <span
                    className="relative block overflow-hidden"
                    style={{ fontWeight: 500, fontSize: "clamp(18px, 1.2vw, 21px)", lineHeight: 1.1, letterSpacing: "-0.01em" }}
                  >
                    <span className="block transition-transform duration-500 group-hover:-translate-y-full">Открыть сайт</span>
                    <span className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                      Открыть сайт
                    </span>
                  </span>
                  <span className="relative grid h-14 w-14 shrink-0 overflow-hidden place-items-center rounded-full bg-white text-black transition-colors group-hover:bg-black group-hover:text-white">
                    <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:translate-x-[200%] group-hover:-translate-y-[200%]" strokeWidth={1.75} />
                    <ArrowUpRight className="absolute h-6 w-6 -translate-x-[200%] translate-y-[200%] transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" strokeWidth={1.75} />
                  </span>
                </a>
              </div>

              <div className="md:col-span-8">
                <p
                  className="text-black/80 font-normal"
                  style={{ fontSize: "clamp(25px, 2.5vw, 43px)", lineHeight: 1.25, letterSpacing: "-0.03em" }}
                >
                  ЕДИНЫЙ ЦУПИС&nbsp;— центр учёта переводов интерактивных ставок. Это не&nbsp;один сайт,
                  а&nbsp;группа связанных продуктов: основной сайт в&nbsp;реестре ЦБ, платёжный сервис,
                  IT-компания ИТИС, Кошелёк и&nbsp;Мобильная карта. Мы&nbsp;ведём их&nbsp;как единую экосистему&nbsp;—
                  от&nbsp;дизайна до&nbsp;релиза и&nbsp;поддержки по&nbsp;SLA.
                </p>

                <div className="mt-24 grid grid-cols-2 gap-16 md:gap-24 border-t border-black/10 pt-20">
                  {STATS.map((s, i) => (
                    <div key={i} className="flex flex-col gap-3">
                      <div style={{ fontWeight: 500, fontSize: "clamp(35px, 4.4vw, 89px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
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
                mp4={CASE_MEDIA.cupis.mp4}
                webm={CASE_MEDIA.cupis.webm}
                poster={CASE_MEDIA.cupis.poster}
                className="h-full w-full object-cover"
              />
            </div>
          </ScrollReveal>
        </section>

        {/* PROJECT INDEX */}
        <section className="px-8 py-32 md:px-12 md:py-48 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <span className="block uppercase text-black/40 mb-12" style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.2em" }}>
                Состав кейса
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
                {PROJECTS.map((p) => (
                  <a
                    key={p.n}
                    href={`#project-${p.n}`}
                    className="group flex items-baseline gap-8 border-t border-black/10 py-8 transition-opacity duration-200 hover:opacity-60"
                  >
                    <span className="text-black/30 tabular-nums" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.05em" }}>
                      {p.n}
                    </span>
                    <span className="flex flex-col gap-2">
                      <span style={{ fontWeight: 500, fontSize: "clamp(25px, 2vw, 39px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
                        {p.name}
                      </span>
                      <span className="text-black/45" style={{ fontSize: "16px", lineHeight: 1.4 }}>
                        {p.kicker}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* SUB-PROJECTS */}
        {PROJECTS.map((p) => (
          <section
            key={p.n}
            id={`project-${p.n}`}
            className={`scroll-mt-[120px] px-8 py-40 md:px-12 md:py-64 border-t border-black/10 ${p.dark ? "bg-neutral-50" : ""}`}
          >
            <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
              <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
                <ScrollReveal direction="up">
                  <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                    проект {p.n}
                  </span>
                  <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(41px, 3.6vw, 69px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                    {p.name}
                  </h2>
                  <p className="mt-6 text-black/45" style={{ fontSize: "18px", lineHeight: 1.4 }}>
                    {p.kicker}
                  </p>
                  {p.link && (
                    <a
                      href={p.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group relative mt-10 inline-flex items-center gap-6 overflow-hidden rounded-full border border-black/25 py-5 pl-10 pr-4 text-white bg-black transition-colors hover:border-black hover:bg-white hover:text-black"
                    >
                      <span
                        className="relative block overflow-hidden"
                        style={{ fontWeight: 500, fontSize: "clamp(18px, 1.2vw, 21px)", lineHeight: 1.1, letterSpacing: "-0.01em" }}
                      >
                        <span className="block transition-transform duration-500 group-hover:-translate-y-full">{p.link.label}</span>
                        <span className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                          {p.link.label}
                        </span>
                      </span>
                      <span className="relative grid h-14 w-14 shrink-0 overflow-hidden place-items-center rounded-full bg-white text-black transition-colors group-hover:bg-black group-hover:text-white">
                        <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:translate-x-[200%] group-hover:-translate-y-[200%]" strokeWidth={1.75} />
                        <ArrowUpRight className="absolute h-6 w-6 -translate-x-[200%] translate-y-[200%] transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" strokeWidth={1.75} />
                      </span>
                    </a>
                  )}
                </ScrollReveal>
              </div>

              <div className="md:col-span-8 md:pt-[36px] space-y-16">
                <ScrollReveal direction="up">
                  <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                    <p>{p.lead}</p>
                    {p.body.map((t, i) => (
                      <p key={i}>{t}</p>
                    ))}
                  </div>
                </ScrollReveal>

                {p.bullets && (
                  <ScrollReveal direction="up">
                    <div className="space-y-8">
                      {p.bullets.map((t, i) => (
                        <div key={i} className="flex gap-8 border-t border-black/10 pt-8">
                          <span className="text-black/30 tabular-nums" style={{ fontSize: "18px", fontWeight: 500, letterSpacing: "0.05em" }}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <p className="text-black/80" style={{ fontSize: "clamp(19px, 1.3vw, 25px)", lineHeight: 1.4, letterSpacing: "-0.01em" }}>
                            {t}
                          </p>
                        </div>
                      ))}
                    </div>
                  </ScrollReveal>
                )}

                <ScrollReveal direction="up">
                  <div className={p.shots.length > 1 ? "grid grid-cols-1 gap-10 md:grid-cols-2" : ""}>
                    {p.shots.map((s, i) => (
                      <img
                        key={i}
                        src={s.src}
                        alt={s.alt}
                        loading="lazy"
                        className={`h-auto w-full object-contain ${s.wide && p.shots.length > 1 ? "md:col-span-2" : ""}`}
                      />
                    ))}
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>
        ))}

        {/* SUPPORT / SLA */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  процесс
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Как устроена<br />поддержка
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-8">
                  {SUPPORT.map((t, i) => (
                    <div key={i} className="flex gap-8 border-t border-black/10 pt-8">
                      <span className="text-black/30 tabular-nums" style={{ fontSize: "18px", fontWeight: 500, letterSpacing: "0.05em" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-black/80" style={{ fontSize: "clamp(19px, 1.3vw, 25px)", lineHeight: 1.4, letterSpacing: "-0.01em" }}>
                        {t}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up">
                <Quote
                  name="Илья"
                  text="Проект в реестре ЦБ — это другой уровень дисциплины. Мы перенесли сайт на 1С-Битрикс, завернули релизы в docker и автодеплой, и теперь каждая выкладка предсказуема и обратима"
                />
              </ScrollReveal>
              <ScrollReveal direction="up">
                <Quote
                  name="Дмитрий"
                  text="Пять продуктов группы должны выглядеть как одна семья: единая типографика, одинаковые состояния и понятная иерархия — при этом у каждого проекта своя интонация"
                />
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

        {/* CTA */}
        <section className="bg-white px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full flex flex-col md:flex-row justify-between items-end gap-20">
            <div className="max-w-4xl">
              <ScrollReveal direction="up">
                <h2 style={{ fontSize: "clamp(49px, 4.5vw, 85px)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.04em" }}>
                  Готовы обсудить <br /> ваш проект?
                </h2>
                <p className="mt-12 text-black/50 text-2xl max-w-2xl leading-relaxed">
                  Ведём продуктовые экосистемы целиком: дизайн, разработка, безопасность и поддержка по SLA.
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
                <ArrowUpRight className="h-8 w-8" strokeWidth={1.5} />
              </span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Quote({ name, text }: { name: string; role?: string; text: string }) {
  const role = captionRole(byName(name).role);
  return (
    <div className="flex w-full max-w-[720px] lg:max-w-[1000px] flex-col md:flex-row gap-12 items-start bg-neutral-50 p-12 rounded-[40px] border border-black/5">
      <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-black/5">
        <img loading="lazy" decoding="async" src={byName(name).photo} alt={name} className="h-full w-full object-cover object-[center_20%]" />
      </div>
      <div className="flex flex-col gap-6">
        <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">«{text}»</p>
        <div className="flex flex-col">
          <span className="font-bold text-lg uppercase tracking-wider">{name}</span>
          <span className="text-black/40 text-sm uppercase tracking-widest">{role}</span>
        </div>
      </div>
    </div>
  );
}
