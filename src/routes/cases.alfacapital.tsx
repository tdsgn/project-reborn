import { byName } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { CaseTalkCard } from "@/components/CaseTalkCard";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight, CheckCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollAnimations";
import comp8 from "@/assets/cases/alfa/comp-8.png.asset.json";
import comp9 from "@/assets/cases/alfa/comp-9.png.asset.json";
import alfa1 from "@/assets/cases/alfa/alfa-1.png.asset.json";
import alfa2 from "@/assets/cases/alfa/alfa-2.png.asset.json";
import alfa3 from "@/assets/cases/alfa/alfa-3.png.asset.json";
import alfa4 from "@/assets/cases/alfa/alfa-4.png.asset.json";
import alfa5 from "@/assets/cases/alfa/alfa-5.png.asset.json";
import alfa6 from "@/assets/cases/alfa/alfa-6.png.asset.json";
import alfa7 from "@/assets/cases/alfa/alfa-7.png.asset.json";

export const Route = createFileRoute("/cases/alfacapital")({
  head: () => ({
    meta: [
      { title: "Альфа-Капитал — личный кабинет и Госуслуги · Кейс Студии Т" },
      {
        name: "description",
        content:
          "Разработка личного кабинета и форм авторизации для УК «Альфа-Капитал»: интеграция с API компании и авторизация через Госуслуги.",
      },
      { property: "og:title", content: "Альфа-Капитал — личный кабинет и формы с Госуслугами" },
      {
        property: "og:description",
        content:
          "Кейс Студии Т: формы регистрации и заявок на инвестиционные продукты, React, интеграция с Госуслугами и API.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cases/alfacapital" },
    ],
    links: [{ rel: "canonical", href: "/cases/alfacapital" }],
  }),
  component: AlfaCapitalCase,
});

const TAGS = ["Личный кабинет", "UX/UI дизайн", "React", "Формы", "API-интеграция", "Госуслуги", "Мобильная адаптация"];

const TASKS = [
  "Доработки личного кабинета на React",
  "Разработка форм регистрации и авторизации",
  "Разработка дизайна личного кабинета в фирменном стиле компании",
  "Интеграция с API основной системы",
  "Интеграция с Госуслугами",
  "Адаптация под мобильные устройства",
];

function AlfaCapitalCase() {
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
            <span className="text-2xl md:text-3xl font-medium tracking-tight uppercase">Альфа-Капитал</span>
            <div className="h-12 w-px bg-black/10 hidden md:block" />
            <span className="hidden md:block text-black/40 uppercase" style={{ fontSize: "13px", letterSpacing: "0.2em" }}>
              Сайты и сервисы / Личный кабинет
            </span>
          </div>

          <div className="lv-case-team flex items-center gap-6 md:gap-12">
            <div className="flex items-start -space-x-8 md:-space-x-12">
              {["Анастасия", "Мария", "Карина", "Илья"].map((name, idx) => (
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

        {/* INTRO SECTION */}
        <section className="px-8 pt-12 pb-24 md:px-12 md:pt-20 md:pb-40">
          <div className="w-full">
            <h1
              className="text-black"
              style={{ fontWeight: 500, fontSize: "clamp(65px, 11vw, 221px)", lineHeight: 0.8, letterSpacing: "-0.06em" }}
            >
              Инвестиции<br />в один вход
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
                    href="https://alfacapital.ru"
                    target="_blank"
                    rel="noreferrer"
                    className="group relative inline-flex items-center gap-6 overflow-hidden rounded-full border border-black/25 py-5 pl-10 pr-4 text-white bg-black transition-colors hover:border-black hover:bg-white hover:text-black"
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
                  <div className="border-t border-black/10 pt-10">
                    <CaseTalkCard talkKey="alfacapital" />
                  </div>
                </div>
              </div>

              <div className="md:col-span-8">
                <p
                  className="text-black/80 font-normal"
                  style={{ fontSize: "clamp(25px, 2.5vw, 43px)", lineHeight: 1.25, letterSpacing: "-0.03em" }}
                >
                  Разработка личного кабинета и&nbsp;форм авторизации для инвестиционной компании. Интеграция с&nbsp;Госуслугами.
                </p>
                <div className="mt-24 grid grid-cols-2 gap-16 md:gap-24 border-t border-black/10 pt-20">
                  {[
                    { v: "React", l: "стек проекта" },
                    { v: "ЕСИА", l: "вход через Госуслуги" },
                    { v: "API", l: "интеграция с кабинетом" },
                    { v: "100%", l: "адаптив под мобильные" },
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
                mp4={CASE_MEDIA.alfacapital.mp4}
                webm={CASE_MEDIA.alfacapital.webm}
                poster={CASE_MEDIA.alfacapital.poster}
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
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    УК&nbsp;«Альфа-Капитал» является частью консорциума «Альфа-Групп», который входит в&nbsp;число самых крупных и&nbsp;надежных
                    финансово-промышленных структур России.
                  </p>
                  <p>
                    Поставленная задача&nbsp;— разработать формы регистрации и&nbsp;отправки заявок на&nbsp;инвестиционные продукты через личный
                    кабинет компании. Нужна интеграция с&nbsp;существующим кабинетом через&nbsp;API и&nbsp;возможность авторизации через Госуслуги
                    с&nbsp;автоматическим заполнением паспортных данных и&nbsp;проверкой документов.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* PREPARATION */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 2
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Подготовительный этап
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 space-y-24">
              <ScrollReveal direction="up">
                <h3 className="mb-10 text-black/40 uppercase" style={{ fontSize: "14px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  Основные компоненты форм
                </h3>
                <img loading="lazy" decoding="async" src={comp8.url} alt="Основные компоненты форм" className="w-full" />
              </ScrollReveal>
              <ScrollReveal direction="up">
                <h3 className="mb-10 text-black/40 uppercase" style={{ fontSize: "14px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  Для мобильной версии
                </h3>
                <img loading="lazy" decoding="async" src={comp9.url} alt="Компоненты форм для мобильной версии" className="w-full" />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* SOLUTION */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                этап 3
              </span>
              <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                Решение
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up">
              <div className="mt-20 md:w-[60%]">
                <img loading="lazy" decoding="async" src={alfa1.url} alt="Формы авторизации Альфа-Капитал" className="w-full h-auto" />
              </div>
            </ScrollReveal>

            {/* Quote */}
            <ScrollReveal direction="up">
              <div className="mt-24 flex flex-col md:flex-row gap-12 items-start bg-neutral-50 p-12 rounded-[40px] border border-black/5 md:w-[60%] lg:w-[84%]">
                <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-black/5">
                  <img loading="lazy" decoding="async" src={byName("Анастасия").photo} alt="Анастасия" className="h-full w-full object-cover object-[center_20%]" />
                </div>
                <div className="flex flex-col gap-6">
                  <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">
                    «Дизайн форм и&nbsp;новых страниц нужно было разработать „с&nbsp;нуля“, освежив общий вид, при&nbsp;этом не&nbsp;отойти
                    от&nbsp;фирменного стиля компании и&nbsp;узнаваемости бренда»
                  </p>
                  <div className="flex flex-col">
                    <span className="font-bold text-lg uppercase tracking-wider">Анастасия</span>
                    <span className="text-black/40 text-sm uppercase tracking-widest">Директор Студии</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up">
              <p className="mt-20 max-w-4xl text-black/70" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                Действующий сайт и&nbsp;кабинет работают на&nbsp;React&apos;е, поэтому стек оставили такой&nbsp;же, чтобы доработки было легко
                интегрировать.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up">
              <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                <img loading="lazy" decoding="async" src={alfa3.url} alt="Личный кабинет — экраны" className="w-full" />
                <img loading="lazy" decoding="async" src={alfa2.url} alt="Мобильные формы" className="w-full" />
                <img loading="lazy" decoding="async" src={alfa4.url} alt="Формы регистрации" className="w-full" />
                <img loading="lazy" decoding="async" src={alfa7.url} alt="Интеграция с Госуслугами" className="w-full" />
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

        {/* RESULT SCREENS */}
        <section className="px-8 py-40 md:px-12 md:py-64">
          <div className="w-full md:w-[80%] mx-auto">
            <ScrollReveal direction="up">
              <div className="grid grid-cols-1 gap-12">
                <img loading="lazy" decoding="async" src={alfa5.url} alt="Итоговые экраны личного кабинета" className="w-full" />
                <img loading="lazy" decoding="async" src={alfa6.url} alt="Итоговые экраны форм" className="w-full" />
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
