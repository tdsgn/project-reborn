import { byName } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight, CheckCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollAnimations";
import hero1 from "@/assets/cases/vodabro/hero-1.png.asset.json";
import hero2 from "@/assets/cases/vodabro/hero-2.png.asset.json";
import prep from "@/assets/cases/vodabro/prep.png.asset.json";
import features1 from "@/assets/cases/vodabro/features-1.png.asset.json";
import features2 from "@/assets/cases/vodabro/features-2.png.asset.json";
import screen1 from "@/assets/cases/vodabro/screen-1.png.asset.json";
import screen2 from "@/assets/cases/vodabro/screen-2.png.asset.json";
import screen3 from "@/assets/cases/vodabro/screen-3.png.asset.json";
import result1 from "@/assets/cases/vodabro/result-1.png.asset.json";
import result2 from "@/assets/cases/vodabro/result-2.png.asset.json";
import result3 from "@/assets/cases/vodabro/result-3.png.asset.json";
import result4 from "@/assets/cases/vodabro/result-4.png.asset.json";

export const Route = createFileRoute("/cases/vodabro")({
  head: () => ({
    meta: [
      { title: "ВодаБро — цифровая трансформация доставки воды · Кейс Студии Т" },
      {
        name: "description",
        content:
          "Интернет-магазин доставки воды с онлайн-оплатой, личным кабинетом и интеграциями с логистикой и учётными системами: дизайн, backend на Laravel, фронтенд на Vue3/Nuxt.",
      },
      { property: "og:title", content: "ВодаБро — интернет-магазин и личный кабинет доставки воды" },
      {
        property: "og:description",
        content:
          "Кейс Студии Т: от лендинга с телефонными заказами до магазина с корзиной-конструктором, эквайрингом, ЛК и автодеплоем.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cases/vodabro" },
    ],
    links: [{ rel: "canonical", href: "/cases/vodabro" }],
  }),
  component: VodabroCase,
});

const TAGS = ["Проектирование", "Дизайн", "Frontend", "Backend", "Интеграции", "Тестирование"];

const GOALS = [
  "Разработка удобного интернет-магазина с каталогом продукции и карточками товаров",
  "Реализация корзины и формы заказа с полноценной поддержкой онлайн-платежей",
  "Создание личного кабинета клиента с авторизацией, управлением профилем, историей заказов, акциями и уведомлениями",
  "Интеграция с внутренними сервисами учёта и логистики компании",
  "Внедрение автоматических процессов деплоя и мониторинга безопасности",
  "Запуск адаптивного сайта, корректно отображающегося на всех популярных платформах и браузерах",
  "Переход от малофункционального лендинга к полноценному интернет-магазину с каталогом и подробными карточками продуктов",
];

const FEATURES = [
  "Конструктор корзины для гибкого выбора объёма воды, кулеров и сопутствующих товаров",
  "Онлайн-оплата через интегрированный интернет-эквайринг",
  "Личный кабинет с регистрацией, профилем клиента, историей и статусами заказов, информированием об акциях",
  "Система внутренних и email-уведомлений для покупателей",
  "Интеграция с логистикой, сервисами доставки и учётными системами",
  "Автодеплой при обновлениях, ежедневный мониторинг безопасности",
];

const STACK = [
  { title: "Backend", value: "PHP 8.2, Laravel 10" },
  { title: "Frontend", value: "Node, Vue3, Twig, Nuxt" },
  { title: "DevOps", value: "Автоматический деплой (CI/CD)" },
  { title: "Интеграции", value: "Онлайн-эквайринг, email-уведомления" },
];

const RESULTS = [
  "Запуск большого и удобного интернет-магазина с полной автоматизацией процесса заказа и доставки воды",
  "Обеспечение стабильной работы на всех платформах и актуальных браузерах",
  "Рост числа постоянных клиентов и повышение лояльности благодаря удобному личному кабинету и прозрачной системе заказов",
  "Существенное сокращение нагрузки на менеджеров, улучшение логистики и повышение скорости обработки заявок",
];

function VodabroCase() {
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
            <span className="text-2xl md:text-3xl font-medium tracking-tight uppercase">ВодаБро</span>
            <div className="h-12 w-px bg-black/10 hidden md:block" />
            <span className="hidden md:block text-black/40 uppercase" style={{ fontSize: "13px", letterSpacing: "0.2em" }}>
              Сайты и сервисы / Интернет-магазин
            </span>
          </div>

          <div className="lv-case-team flex items-center gap-6 md:gap-12">
            <div className="flex items-start -space-x-8 md:-space-x-12">
              {["Евгения", "Ольга", "Илья", "Александр"].map((name, idx) => (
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
              Вода<br />по клику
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
                    href="https://xn--80acjvwjdnr.xn--p1ai/"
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
                  Цифровая трансформация сервиса доставки воды: от&nbsp;лендинга с&nbsp;заказами по&nbsp;телефону
                  до&nbsp;интернет-магазина с&nbsp;онлайн-оплатой и&nbsp;личным кабинетом.
                </p>
                <div className="mt-24 grid grid-cols-2 gap-16 md:gap-24 border-t border-black/10 pt-20">
                  {[
                    { v: "4", l: "типовых разрешения макетов" },
                    { v: "6", l: "ключевых модулей сервиса" },
                    { v: "CI/CD", l: "автодеплой и мониторинг" },
                    { v: "100%", l: "адаптив под все платформы" },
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
                mp4={CASE_MEDIA.vodabro.mp4}
                webm={CASE_MEDIA.vodabro.webm}
                poster={CASE_MEDIA.vodabro.poster}
                className="h-full w-full object-contain"
              />
            </div>
          </ScrollReveal>
        </section>

        {/* HERO SCREENS */}
        <section className="px-8 pb-24 md:px-12 md:pb-40">
          <ScrollReveal direction="up">
            <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-12">
              <img loading="lazy" decoding="async" src={hero1.url} alt="Главная страница интернет-магазина ВодаБро" className="w-full" />
              <img loading="lazy" decoding="async" src={hero2.url} alt="Каталог продукции ВодаБро" className="w-full" />
            </div>
          </ScrollReveal>
        </section>

        {/* CLIENT & TASK */}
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
            <div className="md:col-span-8 md:pt-[36px]">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    На&nbsp;момент обращения у&nbsp;клиента был только небольшой лендинг, а&nbsp;все заказы принимались вручную
                    по&nbsp;телефону&nbsp;— автоматизация полностью отсутствовала.
                  </p>
                  <p>
                    Возникла задача вывести бизнес на&nbsp;новый уровень: создать интернет-магазин с&nbsp;онлайн-оплатой, личным кабинетом
                    и&nbsp;интеграциями с&nbsp;внутренними системами компании.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* GOALS */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 2
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Цели и задачи
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px]">
              <ScrollReveal direction="up">
                <div className="space-y-8">
                  {GOALS.map((g, i) => (
                    <div key={i} className="flex gap-8 border-t border-black/10 pt-8">
                      <span className="text-black/30 tabular-nums" style={{ fontSize: "18px", fontWeight: 500, letterSpacing: "0.05em" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-black/80" style={{ fontSize: "clamp(20px, 1.4vw, 27px)", lineHeight: 1.4, letterSpacing: "-0.01em" }}>
                        {g}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* PREPARATION */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 3
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Предпроектная подготовка
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    В&nbsp;основе работы лежали дизайн-макеты, подготовленные в&nbsp;Figma и&nbsp;адаптированные под четыре типовых
                    разрешения&nbsp;— для комфортной работы на&nbsp;десктопах, смартфонах и&nbsp;планшетах.
                  </p>
                  <p>
                    Каждый модуль и&nbsp;пользовательская логика были разработаны на&nbsp;базе текущих бизнес-процессов заказчика
                    и&nbsp;анализа клиентского опыта. Были собраны и&nbsp;структурированы требования, на&nbsp;их&nbsp;основе подготовлено
                    подробное техническое задание и&nbsp;сценарии пользовательских потоков.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <img loading="lazy" decoding="async" src={prep.url} alt="Структура и сценарии пользовательских потоков ВодаБро" className="w-full" />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* QUOTE */}
        <section className="px-8 py-32 md:px-12 md:py-48 border-t border-black/10">
          <ScrollReveal direction="up">
            <div className="mx-auto flex w-full max-w-[720px] lg:max-w-[1000px] flex-col md:flex-row gap-12 items-start bg-neutral-50 p-12 rounded-[40px] border border-black/5">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-black/5">
                <img loading="lazy" decoding="async" src={byName("Ольга").photo} alt="Ольга" className="h-full w-full object-cover object-[center_20%]" />
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">
                  «Заказ воды&nbsp;— бытовая привычка. Поэтому магазин мы&nbsp;строили вокруг корзины-конструктора:
                  выбрать объём, кулер и&nbsp;сопутствующие товары нужно за&nbsp;несколько кликов, без лишних экранов»
                </p>
                <div className="flex flex-col">
                  <span className="font-bold text-lg uppercase tracking-wider">Ольга</span>
                  <span className="text-black/40 text-sm uppercase tracking-widest">Дизайнер</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* FEATURES */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 4
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Функционал и особенности
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px]">
              <ScrollReveal direction="up">
                <div className="space-y-8">
                  {FEATURES.map((f, i) => (
                    <div key={i} className="border-t border-black/10 pt-8">
                      <p className="text-black/80" style={{ fontSize: "clamp(20px, 1.4vw, 27px)", lineHeight: 1.4, letterSpacing: "-0.01em" }}>
                        {f}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* PRODUCT SCREENS */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <div className="grid grid-cols-1 gap-12">
                <img loading="lazy" decoding="async" src={features1.url} alt="Каталог и карточка товара ВодаБро" className="w-full" />
                <img loading="lazy" decoding="async" src={features2.url} alt="Корзина-конструктор и оформление заказа" className="w-full" />
                <img loading="lazy" decoding="async" src={screen1.url} alt="Личный кабинет клиента" className="w-full" />
                <img loading="lazy" decoding="async" src={screen2.url} alt="История и статусы заказов" className="w-full" />
                <img loading="lazy" decoding="async" src={screen3.url} alt="Акции и уведомления" className="w-full" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* STACK */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                этап 5
              </span>
              <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                Технологии
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up">
              <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
                {STACK.map((s) => (
                  <div key={s.title} className="border-t border-black/10 pt-8">
                    <span className="block uppercase text-black/40 mb-4" style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.2em" }}>
                      {s.title}
                    </span>
                    <div style={{ fontWeight: 500, fontSize: "clamp(27px, 2.4vw, 45px)", lineHeight: 1.1, letterSpacing: "-0.03em" }}>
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
                  Результат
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
              <ScrollReveal direction="up">
                <p className="mt-20 text-white/60" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  Кейс ВодаБро&nbsp;— пример успешной цифровой трансформации традиционного бизнеса за&nbsp;счёт грамотной интеграции
                  дизайна, технологий и&nbsp;бизнес-процессов.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* RESULT SCREENS */}
        <section className="px-8 py-40 md:px-12 md:py-64">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
                <img loading="lazy" decoding="async" src={result1.url} alt="Мобильный экран: главная" className="w-full" />
                <img loading="lazy" decoding="async" src={result2.url} alt="Мобильный экран: каталог" className="w-full" />
                <img loading="lazy" decoding="async" src={result3.url} alt="Мобильный экран: корзина" className="w-full" />
                <img loading="lazy" decoding="async" src={result4.url} alt="Мобильный экран: личный кабинет" className="w-full" />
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
                  Мы поможем автоматизировать процессы и создать современный цифровой продукт для вашей компании.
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
