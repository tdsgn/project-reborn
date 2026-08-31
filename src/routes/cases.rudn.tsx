import { byName } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { CaseTalkCard } from "@/components/CaseTalkCard";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight, BookOpen, Layers, ShieldCheck, Database, Layout, Smartphone, Globe, Code, Zap } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal, Counter } from "@/components/ScrollAnimations";
import mobile1Asset from "@/assets/cases/rudn/mobile1.png.asset.json";
import mobile2Asset from "@/assets/cases/rudn/mobile2.png.asset.json";
import mobile3Asset from "@/assets/cases/rudn/mobile3.png.asset.json";
import mobile4Asset from "@/assets/cases/rudn/mobile4.png.asset.json";
import rudnDesign1 from "@/assets/rudn-design-1.png.asset.json";
import rudnDesign2 from "@/assets/rudn-design-2.png.asset.json";
import rudnDesign3 from "@/assets/rudn-design-3.png.asset.json";
import rudnDesign4 from "@/assets/rudn-design-4.png.asset.json";
import rudnExtra1 from "@/assets/rudn-extra-1.png.asset.json";
import rudnExtra2 from "@/assets/rudn-extra-2.png.asset.json";
import rudnExtra3 from "@/assets/rudn-extra-3.png.asset.json";

export const Route = createFileRoute("/cases/rudn")({
  head: () => ({
    meta: [
      { title: "РУДН — цифровая экосистема университета · Кейс Студии Т" },
      {
        name: "description",
        content:
          "Как мы создали библиотеку и личные кабинеты для РУДН: аналитика, CustDev, интеграция с внутренними системами и безопасность.",
      },
      { property: "og:title", content: "РУДН — цифровая экосистема университета" },
      { property: "og:description", content: "Кейс digital-студии Т: масштабная цифровая трансформация для РУДН." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cases/rudn" },
    ],
    links: [{ rel: "canonical", href: "/cases/rudn" }],
  }),
  component: RudnCase,
});

const TAGS = ["Аналитика", "Проектирование", "Дизайн", "Frontend", "Backend", "Интеграции", "Админ-панель", "Тестирование"];

function RudnCase() {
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
        {/* TOP PROJECT NAV BAR (logo + team) */}
        <div className="relative flex w-full items-center justify-between px-8 py-12 md:px-12 md:py-20">
          <div className="flex items-center gap-6">
            <img loading="lazy" decoding="async" src="/assets/cases/rudn/rudn-logo.webp" alt="РУДН" className="h-12 md:h-16 w-auto" />
            <div className="h-12 w-px bg-black/10 hidden md:block" />
            <span className="text-2xl md:text-3xl font-medium tracking-tight hidden md:block">УНИБЦ РУДН</span>
          </div>
          
            <div className="lv-case-team flex items-center gap-6 md:gap-12">
              <div className="flex items-start -space-x-8 md:-space-x-12">
                {["Дмитрий", "Анастасия", "Илья", "Карина"].map((name, idx) => (
                  <div key={name} className="relative h-24 w-24 md:h-[156px] md:w-[156px] overflow-hidden rounded-full border-[8px] border-white ring-1 ring-black/5 bg-white" style={{ zIndex: 10 - idx }}>
                    <img loading="lazy" decoding="async" src={byName(name).photo} alt={name} title={name} className="h-full w-full object-cover object-[center_20%]" />
                  </div>
                ))}
                <div className="relative h-24 w-24 md:h-[156px] md:w-[156px] flex items-center justify-center rounded-full border-[8px] border-white bg-neutral-100 ring-1 ring-black/5 text-black/40 font-medium md:text-4xl" style={{ zIndex: 5 }}>
                  +7
                </div>
              </div>
              <div className="text-xs md:text-sm font-medium text-black/40 uppercase tracking-[0.2em] leading-tight max-w-[100px] md:max-w-none pt-4">Команда проекта</div>
            </div>
        </div>

        {/* INTRO SECTION */}
        <section className="px-8 pt-12 pb-24 md:px-12 md:pt-20 md:pb-40">
          <div className="w-full">
            <h1
              className="text-black"
              style={{
                fontWeight: 500,
                fontSize: "clamp(65px, 11vw, 221px)",
                lineHeight: 0.8,
                letterSpacing: "-0.06em",
              }}
            >
              Цифровая<br />экосистема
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
                    href="https://rudn.ru"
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
                  <div className="border-t border-black/10 pt-10">
                    <CaseTalkCard talkKey="rudn" />
                  </div>
                </div>
              </div>

              <div className="md:col-span-8">
                <p
                  className="text-black/80 font-normal"
                  style={{ fontSize: "clamp(25px, 2.5vw, 43px)", lineHeight: 1.25, letterSpacing: "-0.03em" }}
                >
                  Учебно-научный информационный библиотечный центр РУДН — это крупнейший образовательный и научный ресурс университета, обслуживающий более 30 000 студентов и сотрудников.
                </p>
                <div className="mt-24 grid grid-cols-2 gap-16 md:gap-24 border-t border-black/10 pt-20">
                  {[
                    { v: ">30,000", l: "студентов и сотрудников" },
                    { v: "24", l: "таблицы в базе данных" },
                    { v: "0.27с", l: "время загрузки главной" },
                    { v: "5", l: "адаптивных разрешений" },
                  ].map((s, i) => (
                    <div key={i} className="flex flex-col gap-3">
                      <div style={{ fontWeight: 500, fontSize: "clamp(65px, 7vw, 141px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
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

        {/* HERO IMAGE SECTION */}
        <section className="pb-24 md:pb-40">
           <ScrollReveal direction="up">
              <div className="relative aspect-video w-full overflow-hidden">
                <CoverVideo 
                  mp4={CASE_MEDIA.rudn.mp4} 
                  webm={CASE_MEDIA.rudn.webm} 
                  poster={CASE_MEDIA.rudn.poster} 
                  className="h-full w-full object-cover" 
                />
              </div>
           </ScrollReveal>
        </section>

        {/* WHAT WAS AT STAKE (Refined Hierarchy) */}
        <section className="px-8 py-40 md:px-12 md:py-64">
          <div className="w-full md:w-[80%] grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>что стояло на кону</span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>Проблематика</h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8">
              <ScrollReveal direction="up">
                <p className="mb-20 text-black/90" style={{ fontSize: "clamp(21px, 1.8vw, 33px)", lineHeight: 1.35, letterSpacing: "-0.02em" }}>
                  На старом сайте библиотеки (mega.rudn.ru) был накоплен огромный массив информации и функций, но инфраструктура не справлялась с запросами современного университета.
                </p>
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                  {[
                    { n: "01", title: "Устаревший стек", text: "Дизайн и структура не отвечали современным стандартам UX/UI и требованиям безопасности." },
                    { n: "02", title: "Отсутствие сервиса", text: "Студенты не могли управлять заказами книг онлайн, что создавало очереди." },
                    { n: "03", title: "Фрагментация", text: "Авторизация была изолированной, требуя от пользователей лишних действий." },
                    { n: "04", title: "Сложность поиска", text: "Найти нужный ресурс среди десятков тысяч книг было нетривиальной задачей." },
                    { n: "05", title: "Mobile gap", text: "Мобильная версия не обеспечивала полноценного доступа к ресурсам центра." }
                  ].map((item) => (
                    <div key={item.n} className="group border-t border-black/10 pt-8 transition-colors hover:border-black/30">
                      <div className="text-black/30 mb-6" style={{ fontSize: "14px", fontWeight: 500 }}>{item.n}</div>
                      <h3 className="mb-4" style={{ fontSize: "28px", fontWeight: 500, letterSpacing: "-0.02em" }}>{item.title}</h3>
                      <p className="text-black/60 text-lg leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* PROJECT GOAL */}
        <section className="bg-neutral-50 px-8 py-32 md:px-12 md:py-48">
           <div className="w-full">
             <div className="w-full md:w-[60%] ml-auto">
               <ScrollReveal direction="up">
                  <span className="block uppercase text-black/50" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.18em" }}>задача</span>
                  <h2 className="mt-10 text-left" style={{ fontWeight: 500, fontSize: "clamp(33px, 3.5vw, 65px)", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
                    Создать современный портал с личным кабинетом, который объединит все цифровые сервисы библиотеки, будет интегрирован с внутренними системами РУДН и обеспечит комфортную работу пользователей на любом устройстве.
                  </h2>
               </ScrollReveal>
             </div>
           </div>
        </section>

        {/* ANALYTICS & DESIGN (Structured & High-end) */}
        <section className="px-8 py-40 md:px-12 md:py-80">
          <div className="w-full relative overflow-visible">
            <div className="flex flex-col gap-48 w-full">
              <div>
                <ScrollReveal direction="up">
                  <span className="block uppercase text-black/40" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>глубокая аналитика</span>
                  <h2 className="mt-8 md:w-[80%]" style={{ fontSize: "clamp(57px, 5vw, 97px)", fontWeight: 500, lineHeight: 1, letterSpacing: "-0.04em" }}>Проектирование</h2>
                  <div className="w-full md:w-[80%]">
                    <p className="mt-12 text-black/70 text-2xl leading-relaxed max-w-4xl">
                      Мы начали с подробного изучения текущих бизнес-процессов библиотеки, цепочек взаимодействия пользователей и технической инфраструктуры.
                    </p>
                    <ScrollReveal direction="up">
                      <div className="mt-20 overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] transition-transform hover:scale-[1.01] duration-700 w-full rounded-[20px]">
                         <img loading="lazy" decoding="async" src="/assets/cases/rudn/analytics.webp" alt="Проектирование" className="w-full object-cover" />
                      </div>
                    </ScrollReveal>

                    <div className="mt-24 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
                      {[
                        { n: "01", t: "Интервью с командой УНИБЦ", d: "Выявление ключевых сценариев и болей пользователей." },
                        { n: "02", t: "Аудит старого сайта", d: "Приоритизация разделов и удаление технического долга." },
                        { n: "03", t: "Картирование интеграций", d: "PASSPORT RUDN, ЕИС-1С, АИБС «МегаПро», Библиопоиск." },
                        { n: "04", t: "Data Architecture", d: "Проектирование БД с 24 таблицами и сложными связями." },
                        { n: "05", t: "API-протоколы", d: "Разработка регламентов безопасности и обмена данными." }
                      ].map((item) => (
                        <div key={item.n} className="flex gap-8 group border-t border-black/10 pt-10">
                          <div className="text-black/20 text-2xl font-medium pt-1">{item.n}</div>
                          <div>
                            <div className="font-medium text-3xl tracking-tight group-hover:text-black transition-colors">{item.t}</div>
                            <div className="text-black/50 mt-4 text-xl">{item.d}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              <div className="pt-48 border-t border-black/10 grid grid-cols-1 md:grid-cols-12 gap-20 items-start relative overflow-visible">
                  <div className="md:col-span-4 self-start sticky top-[120px] z-[20]">
                      <span className="block uppercase text-black/40 mb-10" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>дизайн-система</span>
                      <div className="space-y-6 text-2xl text-black/80">
                        <p>— Адаптив под 5 разрешений</p>
                        <p>— Двуязычная среда (RU/EN)</p>
                        <p>— Доступность (a11y)</p>
                        <p>— Академическая эстетика</p>
                      </div>
                  </div>
                  <div className="md:col-span-8 flex flex-col gap-20">
                    <ScrollReveal direction="up">
                      <img loading="lazy" decoding="async" src={rudnDesign1.url} alt="Дизайн-система 1" className="lv-case-wide-shot w-[120%] -ml-[20%] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] transition-transform hover:scale-[1.02] duration-700 rounded-[20px]" />
                    </ScrollReveal>
                    <ScrollReveal direction="up">
                      <img loading="lazy" decoding="async" src={rudnDesign2.url} alt="Дизайн-система 2" className="lv-case-wide-shot w-[120%] -ml-[20%] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] transition-transform hover:scale-[1.02] duration-700 rounded-[20px]" />
                    </ScrollReveal>
                    <ScrollReveal direction="up">
                      <img loading="lazy" decoding="async" src={rudnDesign3.url} alt="Дизайн-система 3" className="lv-case-wide-shot w-[120%] -ml-[20%] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] transition-transform hover:scale-[1.02] duration-700 rounded-[20px]" />
                    </ScrollReveal>
                    <ScrollReveal direction="up">
                      <img loading="lazy" decoding="async" src={rudnDesign4.url} alt="Дизайн-система 4" className="lv-case-wide-shot w-[120%] -ml-[20%] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] transition-transform hover:scale-[1.02] duration-700 rounded-[20px]" />
                    </ScrollReveal>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PERSONAL ACCOUNT (Immersive dark section) */}
        <section className="bg-neutral-900 px-8 py-32 text-white md:px-12 md:py-48">
          <div className="w-full flex flex-col gap-24">
            <div className="w-full md:w-[70%] ml-auto">
              <ScrollReveal direction="up">
                <span className="block uppercase text-white/40" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>личный кабинет</span>
                <h2 className="mt-8" style={{ fontSize: "clamp(57px, 5vw, 85px)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.03em" }}>Центр управления</h2>
              </ScrollReveal>
            </div>
            <div className="w-full md:w-[70%] ml-auto space-y-24">
              <ScrollReveal direction="up">
                <div className="w-full shadow-[0_40px_100px_rgba(0,0,0,0.6)] rounded-[20px] overflow-hidden">
                   <img loading="lazy" decoding="async" src="/assets/cases/rudn/cabinet.webp" alt="Личный кабинет" className="w-full" />
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { i: ShieldCheck, t: "OAuth2 PASSPORT RUDN", d: "Единая и безопасная точка входа для всех цифровых систем университета." },
                  { i: Layers, t: "ESI-1C Core Sync", d: "Автоматическая синхронизация профиля, ролей и академического статуса." },
                  { i: BookOpen, t: "Smart Library Flow", d: "Бесшовный заказ, продление и контроль выдачи книг в один клик." }
                ].map((item, idx) => (
                  <ScrollReveal key={idx} direction="up" delay={idx * 0.1}>
                    <div className="flex flex-col gap-6 group bg-white/5 p-8 rounded-2xl hover:bg-white/10 transition-colors h-full">
                      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors">
                        <item.i className="h-6 w-6 text-white/80" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-medium tracking-tight mb-3">{item.t}</h3>
                        <p className="text-white/50 text-lg leading-relaxed">{item.d}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* INTEGRATIONS & ADMIN (Refined grid) */}
        <section className="px-8 py-40 md:px-12 md:py-64 bg-white">
          <div className="w-full">
            <div className="flex flex-col gap-32">
              <div className="w-full md:w-[64%] mx-auto">
                <ScrollReveal direction="up">
                  <span className="block uppercase text-black/40" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>экосистема</span>
                  <h2 className="mt-8 mb-16" style={{ fontSize: "clamp(57px, 5vw, 85px)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.03em" }}>Интеграции</h2>
                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                    {[
                      { t: "АИБС «МегаПро»", d: "МегаAPI для глубокой синхронизации каталогов и бронирования." },
                      { t: "Библиопоиск", d: "Бесшовный мета-поиск по внутренним и внешним базам знаний." },
                      { t: "ЭБС РУДН", d: "Интеграция с контент-провайдерами электронных ресурсов." },
                      { t: "Live Support", d: "Интеллектуальный чат с передачей контекста пользователя." }
                    ].map((item, idx) => (
                      <div key={idx} className="group p-10 py-16 border border-black/5 bg-neutral-50 hover:bg-black hover:text-white transition-all duration-500 rounded-[32px]">
                        <h3 className="font-medium text-3xl tracking-tight mb-4">{item.t}</h3>
                        <p className="text-black/50 group-hover:text-white/60 text-lg leading-relaxed">{item.d}</p>
                      </div>
                    ))}
                  </div>
                </ScrollReveal>
              </div>
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-20 items-start border-t border-black/10 pt-32 w-full md:w-[90%] mx-auto">
                  <div className="md:col-span-4 space-y-12">
                    <ScrollReveal direction="up">
                        <span className="block uppercase text-black/40" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>управление контентом</span>
                        <h3 className="mt-8 text-5xl font-medium tracking-tighter leading-tight">Filament 3.1 & Laravel 10 — мощный движок для независимого управления.</h3>
                        <div className="mt-16 space-y-8 text-2xl text-black/60 leading-relaxed">
                          <p>Мы спроектировали панель управления так, чтобы сотрудники библиотеки могли обновлять любую часть портала без привлечения разработчиков.</p>
                          <div className="pt-8 grid grid-cols-2 gap-12 text-black font-medium">
                             <div className="space-y-6">
                                <p>— TinyMCE + N1ED</p>
                                <p>— Role Model Security</p>
                             </div>
                             <div className="space-y-6">
                                <p>— Media Management</p>
                                <p>— Livewire 3</p>
                             </div>
                          </div>
                        </div>
                    </ScrollReveal>
                  </div>
                  
                  <div className="md:col-span-8 flex flex-col gap-12 relative z-0">
                     <ScrollReveal direction="up" delay={0.2}>
                        <div className="overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] transition-transform hover:scale-[1.02] duration-700 w-full rounded-[20px]">
                           <img loading="lazy" decoding="async" src="/assets/cases/rudn/admin1.webp" alt="Admin Dashboard" className="w-full object-cover" />
                        </div>
                     </ScrollReveal>
                     <ScrollReveal direction="up" delay={0.3}>
                        <div className="overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] transition-transform hover:scale-[1.02] duration-700 w-full rounded-[20px]">
                           <img loading="lazy" decoding="async" src="/assets/cases/rudn/admin2.webp" alt="Content Editor" className="w-full object-cover" />
                        </div>
                     </ScrollReveal>
                  </div>
                </div>
             </div>
          </div>
        </section>

        {/* TESTING & LAUNCH */}
        <section className="bg-neutral-900 px-8 py-40 text-white md:px-12 md:py-64">
          <div className="w-full">
            <div className="flex flex-col gap-24">
              <ScrollReveal direction="up">
                <span className="block uppercase text-white/40" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.18em" }}>тестирование и ввод в эксплуатацию</span>
                <h2 className="mt-12" style={{ fontSize: "clamp(49px, 4vw, 73px)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.03em" }}>Перед запуском мы провели:</h2>
              </ScrollReveal>
              
              <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
                {[
                  { n: "01", t: "Многоуровневое тестирование интеграций", d: "От API PASSPORT RUDN до АИБС «МегаПро»." },
                  { n: "02", t: "Кросс-девайс проверка", d: "Корректность отображения на 20+ различных устройствах." },
                  { n: "03", t: "Нагрузочное тестирование", d: "Проверка устойчивости системы при пиковых нагрузках." },
                  { n: "04", t: "Обучение персонала", d: "Подготовка команды библиотеки к работе с новой админ-системой." }
                ].map((item, idx) => (
                  <ScrollReveal key={item.n} direction="up" delay={idx * 0.1}>
                    <div className="flex flex-col gap-8 group bg-white/5 p-12 rounded-[32px] hover:bg-white/10 transition-colors h-full border border-white/5">
                      <div className="text-white/30 text-2xl font-medium">{item.n}</div>
                      <h3 className="text-3xl font-medium tracking-tight leading-tight">{item.t}</h3>
                      <p className="text-white/50 text-xl leading-relaxed">{item.d}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TECH STACK */}
        <section className="px-8 py-32 md:px-12 md:py-48 bg-neutral-50">
          <div className="w-full">
            <ScrollReveal direction="up">
              <span className="block uppercase text-black/40" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>технологии</span>
              <h2 className="mt-8 mb-20" style={{ fontSize: "clamp(57px, 5vw, 85px)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.03em" }}>Стек проекта</h2>
              <div className="flex flex-wrap gap-6">
                {[
                  { icon: Zap, label: "PHP 8.2 & Laravel 10", color: "bg-indigo-50 text-indigo-700" },
                  { icon: Layout, label: "Filament 3.1 & Livewire 3", color: "bg-amber-50 text-amber-700" },
                  { icon: Smartphone, label: "Tailwind CSS & Blade", color: "bg-cyan-50 text-cyan-700" },
                  { icon: Globe, label: "Nginx & Docker", color: "bg-emerald-50 text-emerald-700" },
                  { icon: Database, label: "PostgreSQL & Redis", color: "bg-blue-50 text-blue-700" },
                  { icon: Code, label: "GitHub Actions CI/CD", color: "bg-neutral-900 text-white" }
                ].map((tech, idx) => (
                  <div key={idx} className={`flex items-center gap-4 rounded-2xl px-8 py-5 shadow-sm transition-transform hover:-translate-y-1 ${tech.color}`}>
                    <tech.icon className="h-6 w-6" strokeWidth={1.5} />
                    <span className="text-xl font-medium">{tech.label}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* RESULTS & TESTIMONIAL (Redesigned) */}
        <section className="px-8 py-40 md:px-12 md:py-64">
           <div className="w-full">
             <div className="grid grid-cols-1 md:grid-cols-12 gap-32 items-start">
                <div className="md:col-span-5">
                  <ScrollReveal direction="up">
                     <span className="block uppercase text-black/40" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>результаты</span>
                     <h2 className="mt-8" style={{ fontSize: "clamp(49px, 4vw, 73px)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.03em" }}>Показатели эффективности</h2>
                   <div className="mt-20 space-y-16">
                     {[
                       { v: "100%", l: "Доступность 24/7 под высокой нагрузкой" },
                       { v: "0.27с", l: "Мгновенный отклик ключевых страниц" },
                       { v: "PASSPORT", l: "Безопасная сквозная авторизация" }
                     ].map((res, i) => (
                       <div key={i} className="flex items-center gap-12 border-b border-black/5 pb-12">
                          <div className="text-5xl font-medium min-w-[140px]">{res.v}</div>
                          <div className="text-2xl text-black/60 leading-tight">{res.l}</div>
                       </div>
                     ))}
                   </div>
                  </ScrollReveal>
                </div>

                <div className="md:col-span-7 md:pr-[10%]">
                  <ScrollReveal direction="up" delay={0.2}>
                     <div className="bg-neutral-50 p-12 md:p-20 rounded-[48px] relative">
                      <div className="absolute top-20 right-20 text-neutral-200">
                         <Layout className="h-24 w-24 opacity-20" />
                      </div>
                      <p className="leading-tight text-black/80 relative z-10" style={{ fontSize: "clamp(29px, 3vw, 49px)" }}>
                        «Проект по обновлению учебно-научного информационного библиотечного центра РУДН (УНИБЦ РУДН) стал для нас настоящим вызовом. Нам нужно было не просто обновить дизайн, а полностью переосмыслить подход к предоставлению цифровых услуг в университете, объединив десятки разрозненных сервисов в единую, удобную и безопасную экосистему».
                      </p>
                      <div className="mt-16 flex items-center gap-8">
                          <div className="lv-case-quote-author h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl flex items-center justify-center bg-neutral-200 md:h-40 md:w-40">
                            <img loading="lazy" decoding="async" src={byName("Анастасия").photo} alt="Анастасия Дикович" className="h-full w-full object-cover object-[center_20%]" style={{ objectPosition: "50% 20%" }} />
                         </div>
                         <div>
                             <div className="text-xl font-medium md:text-3xl">Анастасия Дикович</div>
                             <div className="text-black/40 text-[13px] uppercase mt-1 md:text-lg">Директор</div>
                         </div>
                      </div>
                     </div>
                  </ScrollReveal>
                </div>
             </div>
           </div>
        </section>

        {/* GALLERY SECTION (Mobile Screenshots) */}
        <section className="px-8 pb-40 md:px-12 md:pb-64">
          <div className="w-full">
            <div className="relative pt-20 px-4 md:px-0">
               <ScrollReveal direction="up">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 items-center justify-items-center">
                     <div className="w-full translate-y-12 md:translate-y-20">
                        <img loading="lazy" decoding="async" src={mobile1Asset.url} alt="Mobile View 1" className="w-full h-auto shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[20px]" />
                     </div>
                     <div className="w-full -translate-y-12 md:-translate-y-20">
                        <img loading="lazy" decoding="async" src={mobile2Asset.url} alt="Mobile View 2" className="w-full h-auto shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[20px]" />
                     </div>
                     <div className="w-full translate-y-12 md:translate-y-20">
                        <img loading="lazy" decoding="async" src={mobile3Asset.url} alt="Mobile View 3" className="w-full h-auto shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[20px]" />
                     </div>
                     <div className="w-full -translate-y-12 md:-translate-y-20">
                        <img loading="lazy" decoding="async" src={mobile4Asset.url} alt="Mobile View 4" className="w-full h-auto shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[20px]" />
                     </div>
                  </div>
               </ScrollReveal>
            </div>
          </div>
        </section>

        {/* EXTRA SCREENSHOTS SECTION */}
        <section className="px-8 pb-40 md:px-12 md:pb-64 overflow-visible">
          <div className="w-full relative px-4 md:px-20">
            <div className="flex flex-col gap-[100px] items-start">
              <ScrollReveal direction="up" className="w-full">
                <div className="w-full md:w-[70%] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] relative z-10 transition-transform hover:scale-[1.02] duration-700 rounded-[20px] overflow-hidden">
                  <img loading="lazy" decoding="async" src={rudnExtra1.url} alt="Extra Site View 1" className="w-full h-auto" />
                </div>
              </ScrollReveal>
              
              <ScrollReveal direction="up" delay={0.1} className="w-full flex justify-end">
                <div className="w-full md:w-[70%] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] relative z-20 transition-transform hover:scale-[1.02] duration-700 rounded-[20px] overflow-hidden">
                  <img loading="lazy" decoding="async" src={rudnExtra2.url} alt="Extra Site View 2" className="w-full h-auto" />
                </div>
              </ScrollReveal>
              
              <ScrollReveal direction="up" delay={0.2} className="w-full">
                <div className="w-full md:w-[70%] md:ml-[10%] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] relative z-30 transition-transform hover:scale-[1.02] duration-700 rounded-[20px] overflow-hidden">
                  <img loading="lazy" decoding="async" src={rudnExtra3.url} alt="Extra Site View 3" className="w-full h-auto" />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="px-8 py-40 md:px-12 md:py-80 bg-white text-black text-center">
          <ScrollReveal direction="up">
            <h2 
              className="max-w-5xl mx-auto leading-[1.1] mb-20 text-black"
              style={{ fontWeight: 500, fontSize: "clamp(33px, 4.5vw, 73px)", letterSpacing: "-0.04em" }}
            >
              Проведём аналитику вашего проекта и предложим лучшие решения
            </h2>
            <Link
              to="/contacts"
              hash="zayavka"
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
                  Обсудить проект
                </span>
                <span className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                  Обсудить проект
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
            </Link>
          </ScrollReveal>
        </section>

        <Footer />
      </main>
    </>
  );
}

