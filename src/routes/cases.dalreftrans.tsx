import { byName } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight, Search, Layout, Database, Smartphone, Globe, Code, ShieldCheck, Microscope, PieChart, Activity, CheckCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal, Counter } from "@/components/ScrollAnimations";
import img1 from "@/assets/cases/fesco/1.jpg.asset.json";
import img2 from "@/assets/cases/fesco/2.jpg.asset.json";
import img3 from "@/assets/cases/fesco/3.jpg.asset.json";
import img4 from "@/assets/cases/fesco/4.jpg.asset.json";
import designNew from "@/assets/cases/fesco/design-main-new.png.asset.json";
import dsLong1 from "@/assets/cases/fesco/design-system-long-1.png.asset.json";
import dsLong2 from "@/assets/cases/fesco/design-system-long-2.png.asset.json";
import dsShort1 from "@/assets/cases/fesco/design-system-2-1.png.asset.json";
import dsShort2 from "@/assets/cases/fesco/design-system-2-2.png.asset.json";
import drt13 from "@/assets/cases/fesco/drt-13.jpg.asset.json";
import drt14 from "@/assets/cases/fesco/drt-14.jpg.asset.json";
import drt15 from "@/assets/cases/fesco/drt-15.jpg.asset.json";
import drt16 from "@/assets/cases/fesco/drt-16.jpg.asset.json";
import drt17 from "@/assets/cases/fesco/drt-17.jpg.asset.json";
import drt18 from "@/assets/cases/fesco/drt-18.jpg.asset.json";
import drt19 from "@/assets/cases/fesco/drt-19.jpg.asset.json";

export const Route = createFileRoute("/cases/dalreftrans")({
  head: () => ({
    meta: [
      { title: "Дальрефтранс — корпоративный портал логистики · Кейс Студии Т" },
      {
        name: "description",
        content:
          "Как мы обновили и масштабировали сайт транспортной компании группы FESCO: аналитика, трекинг грузов и дизайн-система.",
      },
      { property: "og:title", content: "Дальрефтранс — корпоративный портал логистики" },
      { property: "og:description", content: "Кейс digital-студии Т: масштабная реновация портала для Дальрефтранс (FESCO)." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cases/dalreftrans" },
    ],
    links: [{ rel: "canonical", href: "/cases/dalreftrans" }],
  }),
  component: DalreftransCase,
});

const TAGS = ["Аналитика", "UX-аудит", "Дизайн-система", "Frontend", "Backend", "Трекинг грузов", "Тестирование"];

function DalreftransCase() {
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
            <img loading="lazy" decoding="async" src="/assets/cases/fesco/fesco-logo.svg" alt="Дальрефтранс" className="h-10 md:h-12 w-auto" />
            <div className="h-12 w-px bg-black/10 hidden md:block" />
            <span className="text-2xl md:text-3xl font-medium tracking-tight hidden md:block uppercase">Дальрефтранс</span>
          </div>
          
            <div className="lv-case-team flex items-center gap-6 md:gap-12">
              <div className="flex items-start -space-x-8 md:-space-x-12">
                {["Дмитрий", "Анастасия", "Илья", "Мария"].map((name, idx) => (
                  <div key={name} className="relative h-24 w-24 md:h-[156px] md:w-[156px] overflow-hidden rounded-full border-[8px] border-white ring-1 ring-black/5 bg-white" style={{ zIndex: 10 - idx }}>
                    <img loading="lazy" decoding="async" src={byName(name).photo} alt={name} title={name} className="h-full w-full object-cover object-[center_20%]" />
                  </div>
                ))}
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
              Логистика<br />будущего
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
                    href="https://dalreftrans.ru"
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
                  ООО «Дальрефтранс» входит в транспортную группу FESCO. Крупнейший оператор рефрижераторных контейнерных перевозок в Российской Федерации. Сайт предназначается для привлечения клиентов из России с целью заинтересовать их различными услугами компании. Основная цель нового сайта – улучшить показатели конверсии, а также повысить качество лидов.
                </p>
                <div className="mt-24 grid grid-cols-2 gap-16 md:gap-24 border-t border-black/10 pt-20">
                  {[
                    { v: "33 000+", l: "TEU в год" },
                    { v: "24/7", l: "дилерский сервис" },
                    { v: "01", l: "оператор в РФ" },
                    { v: "FESCO", l: "часть группы" },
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

        {/* HERO VIDEO SECTION */}
        <section className="pb-24 md:pb-40">
           <ScrollReveal direction="up">
              <div className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-neutral-100">
                <CoverVideo 
                  mp4={CASE_MEDIA.dalreftrans.mp4}
                  webm={CASE_MEDIA.dalreftrans.webm}
                  poster={CASE_MEDIA.dalreftrans.poster}
                  className="h-full w-full object-cover"
                />
              </div>
           </ScrollReveal>
        </section>

        {/* ANALYTICS SECTION */}
        <section className="px-8 py-40 md:px-12 md:py-64">
          <div className="w-full md:w-[80%] grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>этап 1</span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>Аналитика</h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8">
              <ScrollReveal direction="up">
                <p className="mb-20 text-black/90" style={{ fontSize: "clamp(21px, 1.8vw, 33px)", lineHeight: 1.35, letterSpacing: "-0.02em" }}>
                  Мы начали работу с разбора исходного ТЗ, фиксирования требований, а далее пересмотрели структуру сайта. Убрали несколько страниц, и несколько добавили и согласовали. Особое внимание уделили китайской версии сайта и странице контактов.
                </p>
                
                {/* Analyst Quote */}
                <div className="mb-32 flex flex-col md:flex-row gap-12 items-start bg-neutral-50 p-12 rounded-[40px] border border-black/5 md:w-[60%] lg:w-[84%]">
                  <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-black/5">
                    <img loading="lazy" decoding="async" 
                      src={byName("Мария").photo} 
                      alt="Мария" 
                      className="h-full w-full object-cover object-[center_20%]"
                    />
                  </div>
                  <div className="flex flex-col gap-6">
                    <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">
                      «Мы начали работу с разбора исходного ТЗ, фиксирования требований, а далее пересмотрели структуру сайта. Убрали несколько страниц, и несколько добавили и согласовали. Начали делать прототипы»
                    </p>
                    <div className="flex flex-col">
                      <span className="font-bold text-lg uppercase tracking-wider">Мария</span>
                      <span className="text-black/40 text-sm uppercase tracking-widest">{byName("Мария").role}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                  {[
                    { n: "01", title: "Разбор ТЗ", text: "Фиксирование жестких технических требований: скорость загрузки, вес страниц, интеграция с Fesco." },
                    { n: "02", title: "Структура", text: "Переработка иерархии страниц для упрощения пути пользователя к заказу услуг." },
                    { n: "03", title: "Китайская версия", text: "Проверка читабельности и структуры страницы китайскими партнерами заказчика." },
                    { n: "04", title: "Логика контактов", text: "Удобное размещение большого количества филиалов и городов на одной странице." }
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
          
          <div className="mt-40 grid grid-cols-1 md:grid-cols-2 gap-12">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <ScrollReveal key={num} direction="up" delay={num * 0.1}>
                <div className="group relative overflow-hidden rounded-[20px] md:rounded-[40px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] transition-all duration-700 hover:scale-[1.02] h-full">
                  <img loading="lazy" decoding="async" 
                    src={`/assets/cases/fesco/proto/${num}.png`} 
                    alt={`Прототип ${num}`} 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* DESIGN SECTION */}
        <section className="bg-neutral-50 px-8 py-40 md:px-12 md:py-80">
          <div className="w-full relative overflow-visible">
            <div className="flex flex-col gap-48 w-full">
              <div>
                <ScrollReveal direction="up">
                  <span className="block uppercase text-black/40" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>этап 2</span>
                  <h2 className="mt-8 md:w-[80%]" style={{ fontSize: "clamp(57px, 5vw, 97px)", fontWeight: 500, lineHeight: 1, letterSpacing: "-0.04em" }}>Дизайн</h2>
                  <div className="w-full md:w-[80%]">
                    <p className="mt-12 text-black/70 text-2xl leading-relaxed max-w-4xl">
                      Для «Дальрефтранса» мы предложили концепцию в светлых тонах с фирменным синим акцентом. Использовали строгие формы для презентабельности, швейцарскую верстку и качественные профильные фотографии.
                    </p>
                    <div className="mt-20 overflow-hidden w-full rounded-[20px] md:rounded-[40px]">
                       <img loading="lazy" decoding="async" src={designNew.url} alt="Дизайн главной" className="w-full object-cover" />
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Designer Quote 1 & Screenshots */}
              <div className="w-full md:w-[80%] mx-auto">
                <ScrollReveal direction="up">
                  <div className="mb-24 flex flex-col md:flex-row gap-12 items-start bg-white p-12 rounded-[40px] border border-black/5 md:w-[60%] lg:w-[84%]">
                    <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-black/5">
                      <img loading="lazy" decoding="async" 
                        src={byName("Мария").photo} 
                        alt="Мария" 
                        className="h-full w-full object-cover object-[center_20%]"
                      />
                    </div>
                    <div className="flex flex-col gap-6">
                      <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">
                        «После презентации и обсуждения остановились на концепции № 1. Так как она предполагала большое количество фото контента, мы подготовили рекомендации по фотосессии для сайта»
                      </p>
                      <div className="flex flex-col">
                        <span className="font-bold text-lg uppercase tracking-wider">Мария</span>
                        <span className="text-black/40 text-sm uppercase tracking-widest">{byName("Мария").role}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-32">
                    <img loading="lazy" decoding="async" src={img2.url} alt="Дизайн 8" className="w-full shadow-lg rounded-[20px] md:rounded-[40px]" />
                    <img loading="lazy" decoding="async" src={img3.url} alt="Дизайн 9" className="w-full shadow-lg rounded-[20px] md:rounded-[40px]" />
                  </div>
                </ScrollReveal>
              </div>

              {/* Designer Quote 2 */}
              <div className="w-full md:w-[80%] mx-auto pb-32">
                <ScrollReveal direction="up">
                  <div className="flex flex-col md:flex-row gap-12 items-start bg-white p-12 rounded-[40px] border border-black/5 md:w-[60%] lg:w-[84%]">
                    <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-black/5">
                      <img loading="lazy" decoding="async" 
                        src={byName("Мария").photo} 
                        alt="Мария" 
                        className="h-full w-full object-cover object-[center_20%]"
                      />
                    </div>
                    <div className="flex flex-col gap-6">
                      <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">
                        «На что ушло большое количество времени? Страница «Контакты». На этапе дизайна поняли, что не хватает какого-то интерактивного взаимодействия, что облегчит жизнь пользователя. Один клик, и ты видишь контакты своего города. Пришли к решению интерактивной карты, как способу фильтрации»
                      </p>
                      <div className="flex flex-col">
                        <span className="font-bold text-lg uppercase tracking-wider">Мария</span>
                        <span className="text-black/40 text-sm uppercase tracking-widest">{byName("Мария").role}</span>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              <div className="pt-48 border-t border-black/10 grid grid-cols-1 md:grid-cols-12 gap-20 items-start relative overflow-visible">
                  <div className="md:col-span-4 self-start sticky top-[120px] z-[20]">
                      <span className="block uppercase text-black/40 mb-10" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>дизайн-система</span>
                      <div className="space-y-6 text-2xl text-black/80">
                        <p>— Гибкая сетка</p>
                        <p>— Типографика FESCO</p>
                        <p>— Набор иконок</p>
                        <p>— Адаптивность</p>
                      </div>
                  </div>
                  <div className="md:col-span-8 flex flex-col gap-20 -ml-4 md:-ml-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                      <ScrollReveal direction="up"><img loading="lazy" decoding="async" src={dsLong1.url} alt="Дизайн-система 1" className="w-full shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[20px] md:rounded-[40px] transition-transform hover:scale-[1.02] duration-700" /></ScrollReveal>
                      <ScrollReveal direction="up"><img loading="lazy" decoding="async" src={dsLong2.url} alt="Дизайн-система 2" className="w-full shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[20px] md:rounded-[40px] transition-transform hover:scale-[1.02] duration-700" /></ScrollReveal>
                      <ScrollReveal direction="up"><img loading="lazy" decoding="async" src={dsShort1.url} alt="Дизайн-система 3" className="w-full shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[20px] md:rounded-[40px] transition-transform hover:scale-[1.02] duration-700" /></ScrollReveal>
                      <ScrollReveal direction="up"><img loading="lazy" decoding="async" src={dsShort2.url} alt="Дизайн-система 4" className="w-full shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[20px] md:rounded-[40px] transition-transform hover:scale-[1.02] duration-700" /></ScrollReveal>
                    </div>
                  </div>
              </div>
            </div>
          </div>
        </section>

        {/* DEVELOPMENT SECTION */}
        <section className="px-8 py-40 md:px-12 md:py-64">
          <div className="w-full">
            <div className="flex flex-col gap-32">
              <div className="w-full md:w-[64%] mx-auto text-center">
                <ScrollReveal direction="up">
                  <span className="block uppercase text-black/40" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>этап 3</span>
                  <h2 className="mt-8 mb-16" style={{ fontSize: "clamp(57px, 5vw, 85px)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.03em" }}>Разработка</h2>
                  <p className="text-black/70 text-2xl leading-relaxed mx-auto max-w-3xl">
                    Для разработки мы выбрали 1С-Битрикс, обеспечив интеграцию с FESCO по API и CRM заказчика. Реализовали интерактивные карты, мультиязычность и трекинг контейнеров в реальном времени.
                  </p>
                  <div className="mt-12 flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                    {["PHP 7.4", "MySQL", "Vue.js", "Pure JS", "Dadata API", "FESCO API", "1С-Битрикс", "Docker"].map(tech => (
                      <span key={tech} className="px-5 py-2 rounded-full border border-black/10 text-black/50 text-base font-medium bg-neutral-50/50">
                        {tech}
                      </span>
                    ))}
                  </div>
                </ScrollReveal>
              </div>
                
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full md:w-[90%] mx-auto">
                {[
                  { icon: Globe, t: "1С-Битрикс", d: "Надежная CMS для управления контентом и новостями компании." },
                  { icon: Code, t: "API Интеграция", d: "Прямая связь с CRM и внутренними базами данных группы FESCO." },
                  { icon: Database, t: "Трекинг", d: "Сервис отслеживания рефрижераторных контейнеров по всему миру." }
                ].map((item, idx) => (
                  <div key={idx} className="group p-10 border border-black/5 bg-neutral-50 hover:bg-black hover:text-white transition-all duration-500 rounded-[20px] md:rounded-[40px]">
                    <item.icon className="w-12 h-12 mb-8 text-black/20 group-hover:text-white/40 transition-colors" />
                    <h3 className="font-medium text-3xl tracking-tight mb-4">{item.t}</h3>
                    <p className="text-black/50 group-hover:text-white/60 text-lg leading-relaxed">{item.d}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-32 w-full md:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                <ScrollReveal direction="up">
                  <div className="flex flex-col md:flex-row gap-8 items-start bg-neutral-50 p-10 rounded-[40px] border border-black/5">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-black/5">
                      <img loading="lazy" decoding="async" src={byName("Илья").photo} alt="Илья" className="h-full w-full object-cover object-[center_20%]" />
                    </div>
                    <div className="flex flex-col gap-4">
                      <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">
                        «После создания проекта у нас на сервере и подготовки админ. системы к разработке выбираем лицензию Битрикса. Для создания сайтов средней сложности — лицензия „Стандарт“ самый оптимальный вариант»
                      </p>
                      <div className="flex flex-col">
                        <span className="font-bold text-lg uppercase tracking-wider">Илья</span>
                        <span className="text-black/40 text-sm uppercase tracking-widest">{byName("Илья").role}</span>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
                <ScrollReveal direction="up" delay={0.2}>
                  <div className="flex flex-col md:flex-row gap-8 items-start bg-neutral-50 p-10 rounded-[40px] border border-black/5">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-black/5">
                      <img loading="lazy" decoding="async" src={byName("Карина").photo} alt="Карина" className="h-full w-full object-cover object-[center_20%]" />
                    </div>
                    <div className="flex flex-col gap-4">
                      <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">
                        «Мы работали по методам разработчиков со стороны заказчика. В форме заказа услуги поле „Компания“ интегрировали с сервисом Dadata и фиксировали намного больше данных для заявки, чем видел пользователь»
                      </p>
                      <div className="flex flex-col">
                        <span className="font-bold text-lg uppercase tracking-wider">Карина</span>
                        <span className="text-black/40 text-sm uppercase tracking-widest">{byName("Карина").role}</span>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              <div className="mt-32 w-full md:w-[80%] mx-auto">
                 <ScrollReveal direction="up">
                    <h3 className="font-medium tracking-tight" style={{ fontSize: "clamp(33px, 3vw, 57px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
                      Мультиязычность сайта
                    </h3>
                    <p className="mt-8 max-w-4xl text-black/70" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                      У&nbsp;компании контент для разных стран отличался, поэтому нужна была возможность редактировать каждую версию независимо от&nbsp;других. В&nbsp;итоге каждая языковая версия сайта в&nbsp;админ. системе редактируется отдельно.
                    </p>
                    <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                       <img loading="lazy" decoding="async" src={drt13.url} alt="Мультиязычность: английская версия" className="w-full shadow-lg rounded-[20px] md:rounded-[40px]" />
                       <img loading="lazy" decoding="async" src={drt14.url} alt="Мультиязычность: китайская версия" className="w-full shadow-lg rounded-[20px] md:rounded-[40px]" />
                       <img loading="lazy" decoding="async" src={drt15.url} alt="Пункты отправления в админ. системе" className="w-full shadow-lg rounded-[20px] md:rounded-[40px]" />
                       <img loading="lazy" decoding="async" src={drt16.url} alt="Построение маршрута: информационные блоки" className="w-full shadow-lg rounded-[20px] md:rounded-[40px]" />
                    </div>
                 </ScrollReveal>
              </div>

            </div>
          </div>
        </section>

        {/* QA & TESTING SECTION */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-12 gap-24 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>этап 4</span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>Итоги тестирования</h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    На&nbsp;этом проекте применяли обновленный процесс тестирования и&nbsp;подключили&nbsp;QA уже на&nbsp;этапе аналитики и&nbsp;прототипирования.
                  </p>
                  <p>
                    ТЗ&nbsp;и&nbsp;макеты были протестированы и&nbsp;скорректированы еще до&nbsp;начала разработки, была составлена тестовая документация в&nbsp;виде тест-плана, чек-листов и&nbsp;тест-кейсов.
                  </p>
                  <p>
                    Главная особенность тестирования проекта на&nbsp;Битриксе&nbsp;— возможность редактирования контента как в&nbsp;Административном разделе, так и&nbsp;в&nbsp;Публичном. Поэтому один и&nbsp;тот&nbsp;же функционал необходимо проверять несколькими путями.
                  </p>
                </div>

                <div className="mt-20 flex flex-col md:flex-row gap-12 items-start bg-neutral-50 p-12 rounded-[40px] border border-black/5 md:w-[60%] lg:w-[84%]">
                  <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-black/5">
                    <img loading="lazy" decoding="async" src={byName("Александр").photo} alt="Александр" className="h-full w-full object-cover object-[center_20%]" />
                  </div>
                  <div className="flex flex-col gap-6">
                    <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">
                      «Специфика проекта на Битриксе требует проверки функционала через оба интерфейса — это критически важно для надежности системы»
                    </p>
                    <div className="flex flex-col">
                      <span className="font-bold text-lg uppercase tracking-wider">Александр</span>
                      <span className="text-black/40 text-sm uppercase tracking-widest">{byName("Александр").role}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* TESTING & RESULTS SECTION */}
        <section className="bg-neutral-900 text-white px-8 py-40 md:px-12 md:py-80 overflow-hidden">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-12 gap-32 items-center">
            <div className="md:col-span-6">
              <ScrollReveal direction="left">
                <span className="block uppercase text-white/40 mb-10" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>финал</span>
                <h2 style={{ fontSize: "clamp(57px, 5vw, 97px)", fontWeight: 500, lineHeight: 1, letterSpacing: "-0.04em" }}>Результат</h2>
                <div className="mt-16 space-y-12">
                   {[
                     { t: "Стабильность", d: "Отказоустойчивость системы 99.9% при высоких нагрузках." },
                     { t: "Скорость", d: "Время отклика на запросы трекинга сократилось в 3 раза." },
                     { t: "Лояльность", d: "Рост положительных отзывов от клиентов о работе с порталом." }
                   ].map((res, i) => (
                     <div key={i} className="flex gap-8 group border-t border-white/10 pt-10">
                        <CheckCircle className="w-10 h-10 text-white/20 group-hover:text-white transition-colors" />
                        <div>
                          <div className="text-3xl font-medium mb-3">{res.t}</div>
                          <div className="text-white/50 text-xl">{res.d}</div>
                        </div>
                     </div>
                   ))}
                </div>
              </ScrollReveal>
            </div>
            <div className="md:col-span-6 relative">
               <ScrollReveal direction="right">
                  <div className="relative z-10 scale-110 md:scale-125">
                     <div className="grid grid-cols-1 gap-8">
                        <img loading="lazy" decoding="async" src={drt18.url} alt="Раздел «Активы»" className="w-full rounded-[20px] md:rounded-[40px] shadow-2xl" />
                        <img loading="lazy" decoding="async" src={drt17.url} alt="Страница 404" className="w-full rounded-[20px] md:rounded-[40px] shadow-2xl" />
                        <img loading="lazy" decoding="async" src={drt19.url} alt="Страница «Контакты» с интерактивной картой" className="w-full rounded-[20px] md:rounded-[40px] shadow-2xl" />
                     </div>

                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-white/5 blur-[120px] rounded-full pointer-events-none" />
               </ScrollReveal>
            </div>
          </div>
        </section>

        {/* CEO QUOTE */}
        <section className="bg-white px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
             <ScrollReveal direction="up">
                <div className="flex flex-col md:flex-row gap-12 items-start bg-neutral-50 p-12 rounded-[40px] border border-black/5 md:w-[60%] lg:w-[84%]">
                   <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-black/5">
                      <img loading="lazy" decoding="async" src={byName("Валерий").photo} alt="Валерий Пеньков" className="h-full w-full object-cover object-[center_20%]" />
                   </div>
                   <div className="flex flex-col gap-6">
                      <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">
                        «В&nbsp;итоге получился хороший кейс. Простой сайт с&nbsp;обилием технических интеграций, оптимизаций и&nbsp;применением новых решений. Новый сайт отлично был встроен в&nbsp;экосистему компании. Я&nbsp;доволен командой и&nbsp;итоговым результатом»
                      </p>
                      <div className="flex flex-col">
                         <span className="font-bold text-lg uppercase tracking-wider">Валерий Пеньков</span>
                         <span className="text-black/40 text-sm uppercase tracking-widest">Основатель Т-студии</span>
                      </div>
                   </div>
                </div>
             </ScrollReveal>

          </div>
        </section>

        {/* NEXT STEPS / CTA */}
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

