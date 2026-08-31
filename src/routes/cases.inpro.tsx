import { byName, captionRole } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight, CheckCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollAnimations";
import inproLogo from "@/assets/cases/inpro/logo-2.png.asset.json";
import inproIcons from "@/assets/cases/inpro/4-5.png.asset.json";
import m13 from "@/assets/cases/inpro/13.png.asset.json";
import m14 from "@/assets/cases/inpro/14.png.asset.json";
import m15 from "@/assets/cases/inpro/15.png.asset.json";
import m16 from "@/assets/cases/inpro/16.png.asset.json";
import m17 from "@/assets/cases/inpro/17.png.asset.json";
import dHome1 from "@/assets/cases/inpro/home-1.jpg.asset.json";
import dHome2 from "@/assets/cases/inpro/home-2.png.asset.json";
import dServices from "@/assets/cases/inpro/services.png.asset.json";
import dIndustries from "@/assets/cases/inpro/industries.jpg.asset.json";
import dMenu from "@/assets/cases/inpro/menu-hover.jpg.asset.json";
import dProducts from "@/assets/cases/inpro/products.png.asset.json";
import dCircle from "@/assets/cases/inpro/circle.png.asset.json";

export const Route = createFileRoute("/cases/inpro")({
  head: () => ({
    meta: [
      { title: "Inpro Technologies — сайт производителя Liquid Cube · Кейс Студии Т" },
      {
        name: "description",
        content:
          "Промо-сайт российского производителя высокотехнологичных решений Inpro Technologies и продукта Liquid Cube: тёмное строгое оформление, 3D-визуализация инженерных решений, мультиязычность, Yii 2, Docker, интеграция с CRM.",
      },
      { property: "og:title", content: "Inpro Technologies — сайт продукта Liquid Cube" },
      {
        property: "og:description",
        content:
          "Кейс Студии Т: как объяснить сложный enterprise-продукт с жидкостным охлаждением через сайт — 3D, собственные иллюстрации, мультиязычность и быстрый доступ к обратной связи.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cases/inpro" },
    ],
    links: [{ rel: "canonical", href: "/cases/inpro" }],
  }),
  component: InproCase,
});

const TAGS = ["Yii 2", "Интеграция с CRM", "3D", "Оптимизация", "Docker", "ИБ", "Мультиязычность"];

const FUNCTIONS = [
  { t: "Имиджевая", d: "Сайт как доказательство технологичности: компания уровня enterprise должна выглядеть и работать соответствующе" },
  { t: "Информационная", d: "Простыми словами объяснить сложный продукт и физику его работы — от погружного охлаждения до конфигурации узлов" },
  { t: "Маркетинговая", d: "Акцент на Liquid Cube: отрасли применения, сценарии, преимущества перед классическими ЦОД" },
  { t: "Корпоративная", d: "Партнёры, контакты, форма обратной связи — точка входа для заинтересованных людей и иностранных партнёров" },
];

const TASKS = [
  "Легко и просто объяснить сложный продукт и технологию его работы",
  "Показать технологичность компании за счёт самого сайта, а не деклараций",
  "Дать быстрый доступ к контактам и обратной связи с любой точки сайта",
  "Сделать мультиязычность для привлечения иностранных партнёров",
  "Показать отрасли применения продукта: от телекоммуникаций до электроэнергетики",
  "Собрать партнёров — дистрибьюторов, технологических партнёров и производителей — в одном разделе",
  "Подготовить сайт к работе на выставках: быстрая загрузка на слабых сетях, читаемость с планшета",
];

const INDUSTRIES = [
  "Телекоммуникации",
  "Электроэнергетика",
  "Нефтегазовый сектор",
  "Наука и НИОКР",
  "Промышленность и производство",
  "Транспорт и логистика",
  "ЦОД и облачные сервисы",
  "Государственный сектор",
];

const SERVICES = [
  { t: "Проектирование", d: "Инженерная проработка решения под задачу заказчика" },
  { t: "Интеграция", d: "Внедрение платформы в существующую инфраструктуру" },
  { t: "НИОКР", d: "Исследования и разработка под нестандартные сценарии" },
  { t: "Сервис", d: "Обслуживание и поддержка установленного оборудования" },
];

const STACK = [
  { title: "Backend", value: "Yii 2, PHP, MySQL" },
  { title: "Frontend", value: "JavaScript, 3D-визуализация, SVG-анимация" },
  { title: "Инфраструктура", value: "Docker-контейнеры, автодеплой" },
  { title: "Безопасность", value: "ИБ-контур, защита форм, журналирование" },
];

const RESULTS = [
  "Сложный enterprise-продукт объясняется за один скролл — без инженерного бэкграунда у читателя",
  "Собственная графика: иконки и иллюстрации отрисованы для каждого продукта и отрасли",
  "Мультиязычность открыла сайт для иностранных партнёров и зарубежных выставок",
  "Форма обратной связи связана с CRM — заявка попадает к менеджеру сразу",
  "Мобильная версия работает как самостоятельная презентация продукта на выставке",
  "Docker и оптимизация: предсказуемые окружения и быстрая загрузка тяжёлой графики",
];

function InproCase() {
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
            <img loading="lazy" decoding="async" src={inproLogo.url} alt="Inpro Technologies" className="h-8 w-auto md:h-10" />
            <div className="h-12 w-px bg-black/10 hidden md:block" />
            <span className="hidden md:block text-black/40 uppercase" style={{ fontSize: "13px", letterSpacing: "0.2em" }}>
              Промо-сайт продукта / Hi-tech производство
            </span>
          </div>

          <div className="lv-case-team flex items-center gap-6 md:gap-12">
            <div className="flex items-start -space-x-8 md:-space-x-12">
              {["Евгения", "Дмитрий", "Мария", "Илья"].map((name, idx) => (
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
              Сложный продукт<br />простым языком
            </h1>

            <div className="mt-20 grid grid-cols-1 gap-20 border-t border-black/10 pt-20 md:grid-cols-12 md:gap-32">
              <div className="md:col-span-4">
                <span className="block text-black/40 uppercase mb-4" style={{ fontSize: "16px", letterSpacing: "0.15em" }}>
                  Технологии и услуги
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
              </div>

              <div className="md:col-span-8">
                <p
                  className="text-black/80 font-normal"
                  style={{ fontSize: "clamp(25px, 2.5vw, 43px)", lineHeight: 1.25, letterSpacing: "-0.03em" }}
                >
                  Inpro Technologies&nbsp;— российский производитель высокотехнологичных решений для среднего
                  и&nbsp;крупного бизнеса. Один из&nbsp;enterprise-продуктов, на&nbsp;котором сейчас сконцентрирована
                  компания,&nbsp;— Liquid Cube: ИТ-инфраструктура, интегрированная с&nbsp;системой непосредственного
                  жидкостного охлаждения, когда оборудование погружается в&nbsp;диэлектрическую жидкость.
                </p>
                <div className="mt-24 grid grid-cols-2 gap-16 md:gap-24 border-t border-black/10 pt-20">
                  {[
                    { v: "4", l: "функции сайта: имидж, информация, маркетинг, корпоративная" },
                    { v: "3D", l: "визуализация готовых инженерных решений" },
                    { v: "2", l: "языка для иностранных партнёров" },
                    { v: "100%", l: "собственная графика и иллюстрации" },
                  ].map((s, i) => (
                    <div key={i} className="flex flex-col gap-3">
                      <div style={{ fontWeight: 500, fontSize: "clamp(49px, 5.5vw, 111px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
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
                mp4={CASE_MEDIA.inpro.mp4}
                webm={CASE_MEDIA.inpro.webm}
                poster={CASE_MEDIA.inpro.poster}
                className="h-full w-full object-contain"
              />
            </div>
          </ScrollReveal>
        </section>

        {/* STAGE 1 — CLIENT & TASK */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 1
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Клиент и задача
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    Задача звучала так: показать, что компания существует и&nbsp;ведёт активную деятельность
                    на&nbsp;рынке, сделать акцент на&nbsp;производимом продукте и&nbsp;поддерживать связь
                    с&nbsp;заинтересованными людьми.
                  </p>
                  <p>
                    Продукт сложный, поэтому изначальный запрос «нам нужен простой промо-сайт, чтобы было
                    с&nbsp;чем на&nbsp;выставки ездить» после нескольких интервью мы&nbsp;декомпозировали
                    во&nbsp;вполне понятные проблемы и&nbsp;задачи бизнеса.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up">
                <div>
                  <span className="block uppercase text-black/40 mb-10" style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.2em" }}>
                    Поставленные задачи
                  </span>
                  <div className="space-y-8">
                    {TASKS.map((t, i) => (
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
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up">
                <Quote
                  name="Евгения"
                  text="Клиент пришёл за промо-страницей для выставки. После интервью выяснилось, что настоящая боль — объяснить, почему сервер, погружённый в жидкость, это надёжно и выгодно. Сайт стал инструментом продажи технологии, а не буклетом"
                />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* STAGE 2 — FUNCTIONS */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 2
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Четыре функции<br />сайта
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px]">
              <ScrollReveal direction="up">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                  {FUNCTIONS.map((a, i) => (
                    <div key={i} className="border-t border-black/10 pt-8">
                      <div style={{ fontWeight: 500, fontSize: "clamp(25px, 2vw, 37px)", lineHeight: 1.1, letterSpacing: "-0.03em" }}>
                        {a.t}
                      </div>
                      <p className="mt-5 text-black/70" style={{ fontSize: "clamp(19px, 1.3vw, 23px)", lineHeight: 1.5 }}>
                        {a.d}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* STAGE 3 — DESIGN SOLUTION */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 3
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Решение
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <p className="text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  Строгое тёмное оформление с&nbsp;обилием негативного пространства и&nbsp;акцентом на&nbsp;технически
                  продуманную визуализацию готовых инженерных решений. Свечение бирюзовой сетки, wireframe-графика
                  и&nbsp;моноширинная типографика читаются как язык инженерной документации&nbsp;— и&nbsp;сразу
                  объясняют, чем занимается компания.
                </p>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <Quote
                  name="Дмитрий"
                  text="Тёмный фон здесь не про моду, а про физику: жидкостное охлаждение — это про глубину и свет внутри неё. Мы оставили много воздуха, чтобы каждое изображение работало как экспонат"
                />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* DESKTOP DESIGN */}
        <section className="bg-[#050a12] px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <span className="block uppercase text-white/40 mb-8" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                дизайн
              </span>
              <h2 className="text-white" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                Десктопная версия
              </h2>
              <p className="mt-10 max-w-[820px] text-white/60" style={{ fontSize: "clamp(19px, 1.4vw, 25px)", lineHeight: 1.5 }}>
                Первый экран&nbsp;— слайдер из&nbsp;трёх сообщений: компания, продукт Liquid Cube и&nbsp;отрасли применения.
                Тёмная сцена с&nbsp;wireframe-ландшафтом, 3D-объектами и&nbsp;техническими шкалами задаёт инженерный тон
                и&nbsp;работает как единый визуальный язык для всех разделов.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="up">
              <div className="mt-20 space-y-10">
                {[
                  { src: dHome1.url, alt: "Первый экран сайта Inpro Technologies с 3D-логотипом и слайдером разделов" },
                  { src: dHome2.url, alt: "Слайд Liquid Cube: 3D-модель вычислительного комплекса с жидкостным охлаждением" },
                  { src: dServices.url, alt: "Экран услуг: проектирование, интеграция, НИОКР, сервис" },
                  { src: dIndustries.url, alt: "Экран отраслей применения с wireframe-иконками" },
                  { src: dMenu.url, alt: "Ховер-состояние меню «О компании» с подразделами" },
                ].map((s, i) => (
                  <img loading="lazy" decoding="async" key={i} src={s.src} alt={s.alt} className="w-full" />
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up">
              <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-10">
                <img loading="lazy" decoding="async" src={dProducts.url} alt="Раздел «Наши продукты»: исполнения Liquid Cube OS, DS, CS, SE" className="w-full" />
                <img loading="lazy" decoding="async" src={dCircle.url} alt="Круговая навигация по услугам: проектирование, интеграция, НИОКР, сервис" className="w-full" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ILLUSTRATIONS */}

        <section className="bg-[#050a12] px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <span className="block uppercase text-white/40 mb-8" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                графика
              </span>
              <h2 className="text-white" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                Отрисовали свои иконки<br />и иллюстрации
              </h2>
              <p className="mt-10 max-w-[820px] text-white/60" style={{ fontSize: "clamp(19px, 1.4vw, 25px)", lineHeight: 1.5 }}>
                Для каждого продукта, услуги и&nbsp;отрасли применения нарисовали собственную wireframe-иллюстрацию
                в&nbsp;единой технике: проектирование, интеграция, НИОКР, сервис, телеком, энергетика, нефтегаз,
                наука, промышленность, логистика.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="up">
              <img loading="lazy" decoding="async"
                src={inproIcons.url}
                alt="Иконки и иллюстрации Inpro Technologies: циркуль, спутник, нефтяная вышка, атом, серверная стойка, микроскоп, ЛЭП, робот-манипулятор, шестерни"
                className="mt-20 w-full"
                style={{ mixBlendMode: "screen" }}
              />
            </ScrollReveal>

            <ScrollReveal direction="up">
              <div className="mt-24 grid grid-cols-1 md:grid-cols-4 gap-x-12 gap-y-10">
                {SERVICES.map((s) => (
                  <div key={s.t} className="border-t border-white/15 pt-8">
                    <div className="text-white" style={{ fontWeight: 500, fontSize: "clamp(21px, 1.6vw, 29px)", letterSpacing: "-0.02em" }}>
                      {s.t}
                    </div>
                    <p className="mt-4 text-white/55" style={{ fontSize: "17px", lineHeight: 1.5 }}>
                      {s.d}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 4
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Отрасли<br />применения
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <p className="text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  Каждая отрасль&nbsp;— отдельная страница со&nbsp;своей иллюстрацией и&nbsp;объяснением, какую задачу
                  решает Liquid Cube именно здесь. Посетитель заходит со&nbsp;своей отраслью и&nbsp;сразу видит
                  релевантный сценарий, а&nbsp;не&nbsp;общий рассказ о&nbsp;продукте.
                </p>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6">
                  {INDUSTRIES.map((t, i) => (
                    <div key={i} className="flex items-baseline gap-6 border-t border-black/10 pt-6">
                      <span className="text-black/30 tabular-nums" style={{ fontSize: "15px", fontWeight: 500, letterSpacing: "0.05em" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span style={{ fontSize: "clamp(20px, 1.4vw, 27px)", letterSpacing: "-0.02em" }}>{t}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* MOBILE */}
        <section className="bg-[#050a12] px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <span className="block uppercase text-white/40 mb-8" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                этап 5
              </span>
              <h2 className="text-white" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                Мобильная версия
              </h2>
              <p className="mt-10 max-w-[820px] text-white/60" style={{ fontSize: "clamp(19px, 1.4vw, 25px)", lineHeight: 1.5 }}>
                Мобильная версия проектировалась как отдельный сценарий: на&nbsp;выставке сайт открывают с&nbsp;телефона,
                поэтому услуги, партнёры и&nbsp;отрасли перестроены в&nbsp;вертикальные карусели, а&nbsp;телефон, почта
                и&nbsp;форма обратной связи вынесены на&nbsp;первый экран.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="up">
              <div className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-5 md:gap-10 items-start">
                {[
                  { src: m13.url, alt: "Мобильная главная Inpro Technologies с 3D-логотипом и услугами" },
                  { src: m14.url, alt: "Мобильный раздел услуг: проектирование, интеграция, НИОКР, сервис" },
                  { src: m15.url, alt: "Мобильный раздел партнёров: Dell, Lenovo, WD, Avaya" },
                  { src: m16.url, alt: "Мобильный раздел отраслей применения" },
                  { src: m17.url, alt: "Мобильная страница отрасли «Электроэнергетика»" },
                ].map((s, i) => (
                  <img loading="lazy" decoding="async" key={i} src={s.src} alt={s.alt} className="w-full rounded-[18px]" />
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up">
              <div className="mt-24">
                <QuoteDark
                  name="Мария"
                  text="На мобильном нельзя показать инженерную схему целиком, поэтому мы разложили её на шаги: один экран — одна мысль о продукте"
                />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* DEVELOPMENT */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 6
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Разработка<br />и 3D
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    Backend собрали на&nbsp;Yii&nbsp;2: мультиязычный контент, редактируемые страницы отраслей
                    и&nbsp;продуктов, формы обратной связи с&nbsp;отправкой заявок в&nbsp;CRM. Разворачивание&nbsp;—
                    в&nbsp;Docker-контейнерах, с&nbsp;требованиями по&nbsp;информационной безопасности.
                  </p>
                  <p>
                    Отдельная задача&nbsp;— 3D и&nbsp;тяжёлая графика. Мы&nbsp;оптимизировали сцены и&nbsp;изображения
                    так, чтобы сайт быстро открывался с&nbsp;мобильного интернета на&nbsp;стенде выставки,
                    без потери эффекта.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <Quote
                  name="Илья"
                  text="Самое интересное было уложить 3D и wireframe-анимации в бюджет загрузки. Мы вырезали всё лишнее из сцен и подгружаем тяжёлое только тогда, когда пользователь до него дошёл"
                />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* STACK */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <h2 className="mb-20" style={{ fontWeight: 500, fontSize: "clamp(41px, 3.6vw, 69px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                Стек проекта
              </h2>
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
                  Умеем объяснять сложные технические продукты так, чтобы их понимали и покупали.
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

function Quote({ name, text }: { name: string; text: string }) {
  const role = captionRole(byName(name).role);
  return (
    <div className="flex w-full max-w-[720px] lg:max-w-[1000px] flex-col md:flex-row gap-12 items-start bg-white p-12 rounded-[40px] border border-black/5">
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

function QuoteDark({ name, text }: { name: string; text: string }) {
  const role = captionRole(byName(name).role);
  return (
    <div className="flex w-full max-w-[720px] lg:max-w-[1000px] flex-col md:flex-row gap-12 items-start bg-white/5 p-12 rounded-[40px] border border-white/10">
      <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white/10 ring-1 ring-white/10">
        <img loading="lazy" decoding="async" src={byName(name).photo} alt={name} className="h-full w-full object-cover object-[center_20%]" />
      </div>
      <div className="flex flex-col gap-6">
        <p className="text-xl md:text-2xl font-light italic text-white/80 leading-snug">«{text}»</p>
        <div className="flex flex-col">
          <span className="font-bold text-lg uppercase tracking-wider text-white">{name}</span>
          <span className="text-white/40 text-sm uppercase tracking-widest">{role}</span>
        </div>
      </div>
    </div>
  );
}
