import { byName, captionRole } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight, CheckCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollAnimations";
import screen1 from "@/assets/cases/neostack/screen-1.jpg.asset.json";
import screen2 from "@/assets/cases/neostack/screen-2.jpg.asset.json";
import screen3 from "@/assets/cases/neostack/screen-3.jpg.asset.json";
import concept1 from "@/assets/cases/neostack/concept-1.png.asset.json";
import concept2 from "@/assets/cases/neostack/concept-2.jpg.asset.json";
import frontDesktop from "@/assets/cases/neostack/front-desktop.jpg.asset.json";
import frontMobile from "@/assets/cases/neostack/front-mobile.jpg.asset.json";
import tasksMp4 from "@/assets/cases/neostack/video-tasks.mp4.asset.json";
import tasksWebm from "@/assets/cases/neostack/video-tasks.webm.asset.json";
import tasksJpg from "@/assets/cases/neostack/video-tasks.jpg.asset.json";
import motionMp4 from "@/assets/cases/neostack/video-motion.mp4.asset.json";
import motionWebm from "@/assets/cases/neostack/video-motion.webm.asset.json";
import motionJpg from "@/assets/cases/neostack/video-motion.jpg.asset.json";

export const Route = createFileRoute("/cases/neostack")({
  head: () => ({
    meta: [
      { title: "NeoStack Technology — сайт геоинформационной IT-компании · Кейс Студии Т" },
      {
        name: "description",
        content:
          "Корпоративный сайт разработчика геоинформационного ПО: аналитика, прототипирование, стайлборд, дизайн-концепция, фронтенд на Vue.js, бэкенд на Laravel 8 и релиз в docker-контейнере.",
      },
      { property: "og:title", content: "NeoStack Technology — геосистемы это сложно, но красиво" },
      {
        property: "og:description",
        content:
          "Кейс Студии Т: сайт для компании, которая разрабатывает геоинформационное ПО. Две языковые версии, крупная типографика, кастомные лэйауты и анимация.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cases/neostack" },
    ],
    links: [{ rel: "canonical", href: "/cases/neostack" }],
  }),
  component: NeoStackCase,
});

const TAGS = ["Аналитика", "Прототипирование", "Брендинг", "Дизайн", "Разработка сайта", "Тестирование"];

const TASKS = [
  "Информировать клиента о компании, компетенциях, продуктах, установке и эксплуатации продуктов, опыте",
  "Валидировать компанию и специалистов за счёт статей и отзывов",
  "Собирать лиды для продуктов через форму — проконсультироваться, посмотреть демо, обратиться к сейлзу",
  "Сформировать базу заинтересованных через подписки на новостную и тематическую рассылку",
  "Собрать лиды «тёплых», «органических» клиентов через форму",
  "Отработать начальные возражения",
  "Быть лицом бренда работодателя",
  "Размещать информацию о вакансиях и иметь форму подачи резюме",
];

const PRODUCT_GOALS = [
  "Оптимизировать бизнес-процессы предприятия по работе с картографическими материалами",
  "Упорядочить и систематизировать объекты картографии",
  "Обеспечить доступность геоданных всем заинтересованным лицам",
  "Создать единую цифровую информационную среду",
];

const FUNCTIONS = [
  "Приём и визуализация пространственных и картографических данных",
  "Разграничение прав доступа и авторизация пользователей",
  "Анализ работы пользователей",
  "Обзор, навигация и масштабирование по карте",
  "Получение и визуализация информации об объектах",
  "Управление слоями, управление картой",
  "Измерение расстояний и площадей, построение маршрутов",
  "Интеграция со сторонними системами",
];

const FEEDBACK = [
  "Минимализм смотрится хорошо, а вот чёрные концепции точно не рассматриваем",
  "Интересна идея вынесения меню в левую часть экрана, крупные элементы",
  "Можно использовать фирменный треугольник и анимировать его",
  "Крупный растровый контент подходит для страницы о компании, в странице продукта не особо применим",
];

const PARALLEL = [
  "Пока frontend разрабатывал десктопную версию — в дизайне шла отрисовка адаптивных макетов",
  "После фронтенда нескольких страниц — отдаём страницу на бэкенд (админ-система и интеграция)",
  "После того, как готовы и согласованы адаптивные макеты — адаптируем готовую страницу и добавляем анимацию",
  "После — передаём на полное тестирование",
];

const STACK = [
  { title: "Frontend", value: "Vue.js, TWIG, Sass" },
  { title: "Backend", value: "Laravel 8, PHP 7" },
  { title: "База данных", value: "PostgreSQL" },
  { title: "Релиз", value: "Docker-контейнер на сервере заказчика" },
];

const RESULTS = [
  "Сайт информирует о компании, продуктах и компетенциях и валидирует экспертизу статьями и отзывами",
  "Формы консультации, демо и связи с сейлзом собирают лиды, подписки формируют базу заинтересованных",
  "Отдельный контур бренда работодателя: вакансии и форма подачи резюме",
  "Две языковые версии — русская и английская, с адаптацией форм под международных клиентов",
  "Студия перешла на Laravel 8 и впервые зарелизила проект в docker-контейнере, уложившись в сроки",
];

function NeoStackCase() {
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
            <span className="text-2xl md:text-3xl font-medium tracking-tight uppercase">NeoStack Technology</span>
            <div className="h-12 w-px bg-black/10 hidden md:block" />
            <span className="hidden md:block text-black/40 uppercase" style={{ fontSize: "13px", letterSpacing: "0.2em" }}>
              Сайты и сервисы / Геоинформационное ПО
            </span>
          </div>

          <div className="lv-case-team flex items-center gap-6 md:gap-12">
            <div className="flex items-start -space-x-8 md:-space-x-12">
              {["Евгения", "Ольга", "Дмитрий", "Илья"].map((name, idx) => (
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
              Геосистемы — это<br />сложно, но красиво
            </h1>

            <div className="mt-20 grid grid-cols-1 gap-20 border-t border-black/10 pt-20 md:grid-cols-12 md:gap-32">
              <div className="md:col-span-4">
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
                <a
                  href="https://www.neostk.com/"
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
                  Компания NeoStack Technology занимается разработкой геоинформационного ПО и&nbsp;IT-консалтингом:
                  нефтегазовая отрасль, сельское хозяйство, городское хозяйство, промышленность, строительство,
                  экологический мониторинг. Мы&nbsp;разработали для неё новый сайт&nbsp;— от&nbsp;аналитики до&nbsp;релиза.
                </p>
                <div className="mt-24 grid grid-cols-2 gap-16 md:gap-24 border-t border-black/10 pt-20">
                  {[
                    { v: "8", l: "задач сайта" },
                    { v: "2", l: "языковые версии" },
                    { v: "2", l: "концепции стайлборда" },
                    { v: "1920", l: "px — базовое разрешение макетов" },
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
                mp4={CASE_MEDIA.neostack.mp4}
                webm={CASE_MEDIA.neostack.webm}
                poster={CASE_MEDIA.neostack.poster}
                className="h-full w-full object-contain"
              />
            </div>
          </ScrollReveal>
        </section>

        {/* INPUT DATA */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 1
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Исходные данные
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    Компания обратилась к&nbsp;нам с&nbsp;целью разработать новый сайт. У&nbsp;них уже было собрано
                    предварительное ТЗ, проведён сравнительный анализ в&nbsp;разных аспектах, примерная структура сайта
                    и&nbsp;примерное понимание, какой результат они хотят получить.
                  </p>
                  <p>
                    Продукт компании&nbsp;— веб-приложение, формирующее единое информационное пространство для сбора,
                    хранения, обработки и&nbsp;моделирования пространственных данных и&nbsp;связанной с&nbsp;ними
                    атрибутивной информации, содержащее картографические материалы и&nbsp;аналитические данные.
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
                  <div className="mt-16">
                    <CoverVideo
                      mp4={tasksMp4.url}
                      webm={tasksWebm.url}
                      poster={tasksJpg.url}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
              </ScrollReveal>


              <ScrollReveal direction="up">
                <div>
                  <span className="block uppercase text-black/40 mb-10" style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.2em" }}>
                    Цели продукта
                  </span>
                  <div className="space-y-8">
                    {PRODUCT_GOALS.map((t, i) => (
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
            </div>
          </div>
        </section>

        {/* FUNCTIONS */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 2
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Основные функции<br />продукта
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px]">
              <ScrollReveal direction="up">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
                  {FUNCTIONS.map((t, i) => (
                    <div key={i} className="border-t border-black/10 pt-8">
                      <span className="block text-black/30 tabular-nums mb-4" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.05em" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-black/80" style={{ fontSize: "clamp(19px, 1.3vw, 25px)", lineHeight: 1.4, letterSpacing: "-0.01em" }}>
                        {t}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ANALYTICS */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 3
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Аналитика
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-8">
                  {[
                    "Изучили полученные данные по требованиям, метрикам и целевой аудитории от заказчика",
                    "Провели ещё пару брифингов для уточнения деталей и адаптации материала для нас",
                  ].map((t, i) => (
                    <div key={i} className="flex gap-8 border-t border-black/10 pt-8">
                      <span className="text-black/30 tabular-nums" style={{ fontSize: "18px", fontWeight: 500, letterSpacing: "0.05em" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-black/80" style={{ fontSize: "clamp(20px, 1.4vw, 27px)", lineHeight: 1.4, letterSpacing: "-0.01em" }}>
                        {t}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <Quote
                  name="Евгения"
                  text="Исходя из дополненных вводных, обсудили с командой и согласовали итоговый вариант структуры с заказчиком. После перешли к прототипированию страниц сайта"
                />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* DESIGN: PROTOTYPING */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 4
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Дизайн<br />и прототипирование
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    Мы&nbsp;продумывали и&nbsp;проектировали каждую страницу, а&nbsp;затем обсуждали результат
                    с&nbsp;заказчиком. Обсуждали множество вариантов решений и&nbsp;вносили правки.
                  </p>
                  <p>
                    Ориентировались на&nbsp;цели и&nbsp;задачи клиента, поэтому некоторые страницы требовали разработки
                    нескольких вариантов прототипа.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <Quote
                  name="Дмитрий"
                  text="Чтобы синхронизироваться с заказчиком по направлению стилевого решения, мы разработали стайлборд, где рассмотрели две концепции"
                />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* STYLEBOARD */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto space-y-24">
            <ScrollReveal direction="up">
              <h2 style={{ fontWeight: 500, fontSize: "clamp(41px, 3.6vw, 69px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                Стайлборд
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up">
              <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
                <div className="space-y-8">
                  <img loading="lazy" decoding="async" src={concept1.url} alt="Концепция «Воздушная» — стайлборд для NeoStack" className="w-full" />
                  <p className="text-black/70" style={{ fontSize: "clamp(19px, 1.3vw, 25px)", lineHeight: 1.4 }}>
                    В&nbsp;данной концепции предлагали использовать большую типографику, сочные цвета
                    и&nbsp;разбавлять всё это микро-анимациями&nbsp;— интерактивными элементами.
                  </p>
                </div>
                <div className="space-y-8">
                  <img loading="lazy" decoding="async" src={concept2.url} alt="Концепция «Объёмная» — стайлборд для NeoStack" className="w-full" />
                  <p className="text-black/70" style={{ fontSize: "clamp(19px, 1.3vw, 25px)", lineHeight: 1.4 }}>
                    В&nbsp;этой концепции предлагали использовать тени, яркие цвета и&nbsp;их&nbsp;оттенки для создания
                    объёма и&nbsp;гармоничного сочетания. За&nbsp;счёт теней создаём эффект «многослойного» сайта.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up">
              <div>
                <span className="block uppercase text-black/40 mb-10" style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  Собранный фидбек
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
                  {FEEDBACK.map((t, i) => (
                    <div key={i} className="border-t border-black/10 pt-8">
                      <span className="block text-black/30 tabular-nums mb-4" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.05em" }}>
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
                name="Дмитрий"
                text="Многие концепции не понравились, и для нас это было хорошей обратной связью — мы точно поняли, какие решения не стоит использовать в итоговых дизайн-концепциях. Определили с заказчиком цвета в порядке приоритетности, пересобрали концепцию в мудборде, внесли правки и отправили на согласование"
              />
            </ScrollReveal>
          </div>
        </section>

        {/* DESIGN CONCEPT */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 5
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Дизайн-концепция
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    Стайлборд и&nbsp;прототипы согласованы, остаётся задать цветовые и&nbsp;стилевые решения сайта.
                    Разработку дизайна начинаем с&nbsp;главной страницы и&nbsp;согласовываем всю концепцию сайта.
                    Создаём моушн главной страницы, чтобы заказчику было проще представить, как страница будет
                    выглядеть в&nbsp;реализации.
                  </p>
                  <p>
                    Вторая задача&nbsp;— отстроиться от&nbsp;конкурентов. Поэтому задействовали полноэкранный контейнер
                    для контента, кастомные лэйауты и&nbsp;декоративные разделители.
                  </p>
                  <p>
                    Каждую страницу согласовывали с&nbsp;заказчиком в&nbsp;десктопной версии, в&nbsp;разрешении
                    1920&times;1080. Вносили правки, доводили до&nbsp;конечного варианта и&nbsp;анимировали. После
                    согласования страниц аналитик разрабатывал техническое задание уже для разработки системы.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <CoverVideo
                  mp4={motionMp4.url}
                  webm={motionWebm.url}
                  poster={motionJpg.url}
                  className="w-full h-auto object-contain"
                />
              </ScrollReveal>
              <ScrollReveal direction="up">
                <Quote
                  name="Дмитрий"
                  text="Главная задача — разработать современный дизайн-концепт, который бы пришёлся по вкусу и тёртым инженерам, и техническим директорам, и потенциальным сотрудникам компании. Поэтому выбор пал на строгие формы, крупную типографику и порционную подачу информации"
                />
              </ScrollReveal>

            </div>
          </div>
        </section>

        {/* SCREENS */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <div className="grid grid-cols-1 gap-12">
                <img loading="lazy" decoding="async" src={screen1.url} alt="Блок событий и новостей на сайте NeoStack" className="w-full" />
                <img loading="lazy" decoding="async" src={screen2.url} alt="Блок рейтингов и партнёрских статусов на сайте NeoStack" className="w-full" />
                <img loading="lazy" decoding="async" src={screen3.url} alt="Раздел услуг на сайте NeoStack" className="w-full" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* DEVELOPMENT */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 6
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Разработка
                </h2>
                <p className="mt-10 text-black/50" style={{ fontSize: "18px", lineHeight: 1.5 }}>
                  Для заказчика была важна быстрая реализация проекта, поэтому мы решили вести процессы в разработке
                  параллельно.
                </p>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-8">
                  {PARALLEL.map((t, i) => (
                    <div key={i} className="border-t border-black/10 pt-8">
                      <span className="block uppercase text-black/40 mb-4" style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.2em" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-black/80" style={{ fontSize: "clamp(20px, 1.4vw, 27px)", lineHeight: 1.4, letterSpacing: "-0.01em" }}>
                        {t}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <Quote
                  name="Евгения"
                  text="Почти все специалисты работали параллельно над проектом. И это очень сильно ускорило процесс"
                />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* FRONTEND */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 7
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Фронтенд-разработка
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    В&nbsp;работе использовали стек, который соответствует проекту с&nbsp;базовым наполнением,
                    но&nbsp;нетривиальной анимацией: Vue.js, TWIG и&nbsp;Sass. Развернули проект, сделали все настройки
                    и&nbsp;начали разработку.
                  </p>
                  <p>
                    Проекты такого типа привычны для нас, поэтому вначале делали фронтенд страницы, затем анимировали
                    страницу и&nbsp;отдавали на&nbsp;ревью дизайнерам. После ревью вносили правки и&nbsp;передавали
                    страницу на&nbsp;интеграцию.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-[2fr_1fr] items-start">
                  <img loading="lazy" decoding="async" src={frontDesktop.url} alt="Страница вакансии на сайте NeoStack, десктоп" className="w-full" />
                  <img loading="lazy" decoding="async" src={frontMobile.url} alt="Адаптивная версия сайта NeoStack" className="w-full" />
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <Quote name="Илья" text="Анимации делали порционно: сначала логика страницы, потом появления блоков и микровзаимодействия" />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* BACKEND */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 8
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Бэкенд-разработка
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    На&nbsp;бэкенде Студия переходила на&nbsp;новый фреймворк&nbsp;— Laravel&nbsp;8. До&nbsp;этого
                    использовался Yii2. Мы&nbsp;предложили заказчику написать проект на&nbsp;новейшем фреймворке,
                    и&nbsp;наше предложение поддержали.
                  </p>
                  <p>
                    Хотя это оба MVC-фреймворка на&nbsp;PHP, среди рисков перехода была задержка сроков из-за новых
                    и&nbsp;непривычных технологий, плюс на&nbsp;Yii2 у&nbsp;нас оставалось огромное множество наработок.
                  </p>
                  <p>
                    Мы&nbsp;подключили к&nbsp;проекту сразу несколько разработчиков и&nbsp;определили дедлайн, после
                    которого подводим итог: если понимаем, что не&nbsp;укладываемся&nbsp;— бросаем и&nbsp;быстро делаем
                    на&nbsp;Yii2.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <Quote
                  name="Илья"
                  text="В итоге мы успели сделать на Laravel и получили отличный опыт. Теперь все проекты Студии разрабатываются на этом фреймворке"
                />
              </ScrollReveal>
              <ScrollReveal direction="up">
                <div>
                  <span className="block uppercase text-black/40 mb-6" style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.2em" }}>
                    Мультиязычность
                  </span>
                  <p className="text-black/80" style={{ fontSize: "clamp(20px, 1.4vw, 27px)", lineHeight: 1.4 }}>
                    После того как собрали весь сайт, протестировали и&nbsp;разработали мультиязычность. Сайт
                    предполагает две языковые версии&nbsp;— заказчики у&nbsp;компании могут быть из&nbsp;разных стран,
                    поэтому в&nbsp;заполняемых формах при смене языка на&nbsp;английский убрали маску для заполнения
                    номера телефона.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* TESTING & RELEASE */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 9
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Тестирование<br />и релиз
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    Каждая страница вначале проходила несколько итераций функционального тестирования, затем
                    кроссбраузерного и&nbsp;кроссплатформенного. После демонстрации заказчикам финального результата
                    начали работать над правками, иногда даже над багами.
                  </p>
                  <p>
                    После согласования итоговой версии сайта и&nbsp;закрытия документов перенесли и&nbsp;запустили сайт
                    на&nbsp;сервере заказчика. Наши заказчики хорошо знают о&nbsp;текущих возможностях
                    devops-инструментов, поэтому мы&nbsp;сошлись на&nbsp;решении отдавать-принимать сайт
                    в&nbsp;docker-контейнере. Для нас это был первый опыт релиза в&nbsp;docker-контейнере.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <Quote
                  name="Александр"
                  text="Много внимания и времени уделили анимации сайта. Углублялись в тонкости и делали появления блоков, правили миллисекунды появления блоков — и в результате пришли к рабочему продукту, готовому к релизу"
                />
              </ScrollReveal>
              <ScrollReveal direction="up">
                <Quote
                  name="Евгения"
                  text="В итоге мы уложились в сроки. Перед релизом ещё внесли пул правок и зарелизили сайт. Опыт получился хороший: перешли на новые технологии, улучшили процессы разработки в сжатые сроки и сделали красивый сайт"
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
                  Мы умеем объяснять сложные технологические продукты понятно и красиво — от аналитики до релиза.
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
