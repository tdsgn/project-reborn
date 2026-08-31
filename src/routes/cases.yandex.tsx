import { byName } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight, CheckCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollAnimations";
import logo from "@/assets/cases/yandex/logo.png.asset.json";
import img1 from "@/assets/cases/yandex/1.png.asset.json";
import img3 from "@/assets/cases/yandex/3.png.asset.json";
import img6 from "@/assets/cases/yandex/6.png.asset.json";
import img7 from "@/assets/cases/yandex/7.png.asset.json";
import img8 from "@/assets/cases/yandex/8.png.asset.json";
import img9 from "@/assets/cases/yandex/9.png.asset.json";
import img10 from "@/assets/cases/yandex/10.png.asset.json";
import img23 from "@/assets/cases/yandex/2_3.png.asset.json";
import img4 from "@/assets/cases/yandex/4.png.asset.json";
import c1 from "@/assets/cases/yandex/5.1.png.asset.json";
import c2 from "@/assets/cases/yandex/5.2.png.asset.json";
import c3 from "@/assets/cases/yandex/5.3.png.asset.json";
import c4 from "@/assets/cases/yandex/5.4.png.asset.json";
import v1 from "@/assets/cases/yandex/5.2_1.png.asset.json";
import v2 from "@/assets/cases/yandex/5.2_2.png.asset.json";
import v3 from "@/assets/cases/yandex/5.2_3.png.asset.json";
import v4 from "@/assets/cases/yandex/5.2_4.png.asset.json";


export const Route = createFileRoute("/cases/yandex")({
  head: () => ({
    meta: [
      { title: "Яндекс.Касса — визуальный стиль и иллюстрации · Кейс Студии Т" },
      {
        name: "description",
        content:
          "Дизайн-поддержка Яндекс.Кассы: визуальный стиль, шаблоны для социальных сетей, гайдлайн, иллюстрации и рекламные посты.",
      },
      { property: "og:title", content: "Яндекс.Касса — визуальный стиль, иллюстрации и гайдлайн" },
      {
        property: "og:description",
        content:
          "Кейс Студии Т: креатив и дизайн-поддержка платёжного сервиса Яндекс.Касса — концепция, гайдлайн, иллюстрации, соцсети.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cases/yandex" },
    ],
    links: [{ rel: "canonical", href: "/cases/yandex" }],
  }),
  component: YandexCase,
});

const TAGS = ["Дизайн-поддержка", "Креатив", "Концепция", "Гайдлайн", "Иллюстрации", "Соцсети"];

const TASKS = [
  "Разработали визуальный стиль сервиса",
  "Подготовили шаблоны для социальных сетей",
  "Составили гайдлайн по дальнейшему использованию стиля",
  "Отрисовали серию авторских иллюстраций",
  "Создали рекламные посты для социальных сетей",
];

function YandexCase() {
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
            <img loading="lazy" decoding="async" src={logo.url} alt="Яндекс.Касса" className="h-8 w-auto md:h-11" />
            <div className="h-12 w-px bg-black/10 hidden md:block" />
            <span className="hidden md:block text-black/40 uppercase" style={{ fontSize: "13px", letterSpacing: "0.2em" }}>
              Дизайн-поддержка / Креатив
            </span>
          </div>

          <div className="lv-case-team flex items-center gap-6 md:gap-12">
            <div className="flex items-start -space-x-8 md:-space-x-12">
              {["Дмитрий", "Мария", "Ольга", "Полина"].map((name, idx) => (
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
              Платежи<br />с характером
            </h1>

            <div className="mt-20 grid grid-cols-1 gap-20 border-t border-black/10 pt-20 md:grid-cols-12 md:gap-32">
              <div className="md:col-span-4">
                <div className="space-y-12">
                  <div>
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
                  </div>
                </div>
              </div>

              <div className="md:col-span-8">
                <p
                  className="text-black/80 font-normal"
                  style={{ fontSize: "clamp(25px, 2.5vw, 43px)", lineHeight: 1.25, letterSpacing: "-0.03em" }}
                >
                  Разработали визуальный стиль, шаблоны для&nbsp;социальных сетей и&nbsp;гайдлайн по&nbsp;их дальнейшему использованию.
                  Отрисовали иллюстрации и&nbsp;создали рекламные посты.
                </p>
                <div className="mt-24 grid grid-cols-2 gap-16 md:gap-24 border-t border-black/10 pt-20">
                  {[
                    { v: "37,6%", l: "сайтов рунета принимают платежи через кассу" },
                    { v: "120+", l: "макетов и публикаций" },
                    { v: "1", l: "гайдлайн по визуальному стилю" },
                    { v: "24/7", l: "режим дизайн-поддержки" },
                  ].map((s, i) => (
                    <div key={i} className="flex flex-col gap-3">
                      <div style={{ fontWeight: 500, fontSize: "clamp(49px, 5vw, 105px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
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
                mp4={CASE_MEDIA.yandex.mp4}
                webm={CASE_MEDIA.yandex.webm}
                poster={CASE_MEDIA.yandex.poster}
                className="h-full w-full object-contain"
              />
            </div>
          </ScrollReveal>
        </section>


        {/* CLIENT & TASK */}
        <section className="px-8 py-40 md:px-12 md:py-64">
          <div className="w-full md:w-[80%] grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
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
                <div
                  className="space-y-12 text-black/80"
                  style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}
                >
                  <p>
                    Яндекс.Касса&nbsp;— российский платёжный провайдер, сервис по&nbsp;приёму платежей через интернет в&nbsp;пользу юридических
                    лиц, ИП&nbsp;и&nbsp;некоммерческих организаций.
                  </p>
                  <p>
                    Задача&nbsp;— собрать узнаваемый визуальный язык для&nbsp;коммуникаций сервиса: от&nbsp;обложек исследований
                    до&nbsp;рекламных постов, и&nbsp;закрепить его в&nbsp;гайдлайне, чтобы команда клиента могла масштабировать стиль
                    самостоятельно.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* VISUAL LANGUAGE — wide */}
        <section className="border-t border-black/10 bg-neutral-50 py-40 md:py-64">
          <div className="px-8 md:px-12">
            <ScrollReveal direction="up">
              <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                этап 2
              </span>
              <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                Визуальный язык
              </h2>
              <p
                className="mt-12 max-w-4xl text-black/70"
                style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}
              >
                В&nbsp;основе&nbsp;— голографические градиенты, ломаная графика «гор» и&nbsp;фирменная палитра: глубокий синий, электрик,
                мятный и&nbsp;оранжевый акцент. Такой набор одинаково живо работает и&nbsp;на&nbsp;баннере, и&nbsp;в&nbsp;ленте соцсетей.
              </p>
            </ScrollReveal>
          </div>
          <ScrollReveal direction="up">
            <div className="mt-20 md:mt-28">
              <img loading="lazy" decoding="async" src={img3.url} alt="Голографическая графика фирменного стиля Яндекс.Кассы" className="w-full" />
            </div>
          </ScrollReveal>
        </section>

        {/* QUOTE */}
        <section className="px-8 py-32 md:px-12 md:py-48 border-t border-black/10">
          <ScrollReveal direction="up">
            <div className="mx-auto flex w-full max-w-[720px] lg:max-w-[1000px] flex-col md:flex-row gap-12 items-start bg-neutral-50 p-12 rounded-[40px] border border-black/5">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-black/5">
                <img loading="lazy" decoding="async" src={byName("Дмитрий").photo} alt="Дмитрий" className="h-full w-full object-cover object-[center_20%]" />
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">
                  «Платёжный сервис легко сделать скучным. Мы&nbsp;пошли от&nbsp;обратного: добавили в&nbsp;строгую финтех-эстетику живые
                  иллюстрации и&nbsp;голографию&nbsp;— и&nbsp;получили стиль, который узнают в&nbsp;ленте с&nbsp;первого кадра»
                </p>
                <div className="flex flex-col">
                  <span className="font-bold text-lg uppercase tracking-wider">Дмитрий</span>
                  <span className="text-black/40 text-sm uppercase tracking-widest">Арт-директор</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* ILLUSTRATIONS */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                этап 3
              </span>
              <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                Иллюстрации
              </h2>
              <p
                className="mt-12 max-w-3xl text-black/70"
                style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}
              >
                Отрисовали серию персонажей и&nbsp;сезонных сюжетов&nbsp;— от&nbsp;повседневных сцен до&nbsp;праздничных спецвыпусков.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up">
              <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                <img loading="lazy" decoding="async" src={img7.url} alt="Иллюстрация: персонаж с кофе" className="w-full" />
                <img loading="lazy" decoding="async" src={img10.url} alt="Сезонная иллюстрация к Хэллоуину" className="w-full" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* SOCIAL POSTS */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                этап 4
              </span>
              <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                Посты и&nbsp;шаблоны
              </h2>
              <p
                className="mt-12 max-w-3xl text-black/70"
                style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}
              >
                Рекламные макеты и&nbsp;шаблоны публикаций: продуктовые сообщения, цифры исследований и&nbsp;короткие поводы&nbsp;— всё
                в&nbsp;единой сетке и&nbsp;типографике.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up">
              <div className="mt-20 grid grid-cols-1 gap-8 md:gap-12">
                <img loading="lazy" decoding="async" src={img9.url} alt="Рекламный пост: настройте приём платежей под свой бизнес" className="w-full" />
                <img loading="lazy" decoding="async" src={img6.url} alt="Рекламный пост: настройте рекламу за несколько минут" className="w-full" />
                <img loading="lazy" decoding="async" src={img23.url} alt="Пост-подборка: три сервиса для тех, кто работает без бухгалтера" className="w-full" />

              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* STATS CREATIVES */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <h2 style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                Цифры исследований
              </h2>
              <p
                className="mt-12 max-w-3xl text-black/70"
                style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}
              >
                Для&nbsp;аналитики сервиса собрали отдельный формат: крупная цифра, лаконичный текст и&nbsp;фирменная графика.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="up">
              <div className="mt-20 grid grid-cols-1 gap-8 md:gap-12">
                <img loading="lazy" decoding="async" src={img1.url} alt="Креатив: 37,6% сайтов рунета принимают платежи через Яндекс.Кассу" className="w-full" />
                <img loading="lazy" decoding="async" src={img8.url} alt="Креатив: 55% продавцов отметили рост доли продаж в социальных каналах" className="w-full" />
                <img loading="lazy" decoding="async" src={img4.url} alt="Инфографика: с каких устройств чаще всего делают покупки в интернете" className="w-full" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* CAROUSELS */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                этап 5
              </span>
              <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                Карусели для&nbsp;соцсетей
              </h2>
              <p
                className="mt-12 max-w-3xl text-black/70"
                style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}
              >
                Отдельный формат для&nbsp;длинных историй: обложка задаёт вопрос, а&nbsp;следующие слайды раскрывают его по&nbsp;шагам.
                Единая сетка, крупная типографика и&nbsp;сквозной сюжет с&nbsp;курсорами связывают карточки в&nbsp;цельную ленту.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up">
              <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                <img loading="lazy" decoding="async" src={c1.url} alt="Обложка карусели: три причины, по которым клиент уходит без покупки" className="w-full" />
                <img loading="lazy" decoding="async" src={c2.url} alt="Слайд карусели: пришёл за одним товаром, но не вписался в бюджет" className="w-full" />
                <img loading="lazy" decoding="async" src={c3.url} alt="Слайд карусели: нашёл, что искал, но оказалось дороже" className="w-full" />
                <img loading="lazy" decoding="async" src={c4.url} alt="Слайд карусели: пришёл прицениться, а покупку отложил до зарплаты" className="w-full" />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up">
              <p className="mt-24 mb-12 text-black/40 uppercase" style={{ fontSize: "14px", fontWeight: 500, letterSpacing: "0.2em" }}>
                Вертикальные адаптации для сторис
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                <img loading="lazy" decoding="async" src={v1.url} alt="Вертикальная адаптация слайда с репликой клиента" className="w-full" />
                <img loading="lazy" decoding="async" src={v2.url} alt="Вертикальная адаптация слайда с банковскими картами" className="w-full" />
                <img loading="lazy" decoding="async" src={v3.url} alt="Вертикальная адаптация слайда с монетой и смартфоном" className="w-full" />
                <img loading="lazy" decoding="async" src={v4.url} alt="Вертикальная адаптация слайда с копилкой" className="w-full" />
              </div>
            </ScrollReveal>
          </div>
        </section>


        {/* TASKS DONE */}
        <section className="bg-neutral-900 text-white px-8 py-40 md:px-12 md:py-80 overflow-hidden border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-12 gap-24 items-start">
            <div className="md:col-span-5">
              <ScrollReveal direction="left">
                <span className="block uppercase text-white/40 mb-10" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  финал
                </span>
                <h2 style={{ fontSize: "clamp(49px, 4.5vw, 89px)", fontWeight: 500, lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Выполненные задачи
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-7">
              <ScrollReveal direction="right">
                <div className="space-y-10">
                  {TASKS.map((t, i) => (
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
                  Соберём визуальный язык бренда и&nbsp;возьмём на&nbsp;себя дизайн-поддержку коммуникаций.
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
