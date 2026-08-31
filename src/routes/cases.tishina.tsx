import { byName } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight, BookOpen, Layers, ShieldCheck, Database, Layout, Smartphone, Globe, Zap, Code } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal, Counter } from "@/components/ScrollAnimations";

import tishinaHero from "@/assets/cases/tishina/tishina-hero.asset.json";
import tishinaLogo from "@/assets/cases/tishina/tishina-logo.asset.json";
import tishina1 from "@/assets/cases/tishina/tishina-1.asset.json";
import tishina2 from "@/assets/cases/tishina/tishina-2.asset.json";
import tishina3 from "@/assets/cases/tishina/tishina-3.asset.json";
import tishina4 from "@/assets/cases/tishina/tishina-4.asset.json";
import tishina5 from "@/assets/cases/tishina/tishina-5.asset.json";
import tishina6 from "@/assets/cases/tishina/tishina-6.asset.json";
import tishina7 from "@/assets/cases/tishina/tishina-7.asset.json";
import tishina8 from "@/assets/cases/tishina/tishina-8.asset.json";
import tishinaSImg from "@/assets/cases/tishina/tishina-s-img.asset.json";

export const Route = createFileRoute("/cases/tishina")({
  head: () => ({
    meta: [
      { title: "Тишина — платформа закрытого инвест-клуба · Кейс Студии Т" },
      {
        name: "description",
        content:
          "Как мы собрали цифровую площадку для закрытого сообщества инвесторов «Тишина»: позиционирование, UX без шума, Telegram-бот, интеграция с CRM.",
      },
      { property: "og:title", content: "Тишина — платформа закрытого инвест-клуба" },
      { property: "og:description", content: "Кейс digital-студии Т: закрытая платформа для инвестиционного сообщества «Тишина»." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cases/tishina" },
    ],
    links: [{ rel: "canonical", href: "/cases/tishina" }],
  }),
  component: TishinaCase,
});

const TAGS = ["Проектирование", "Дизайн", "Frontend", "Backend", "Интеграции", "CRM"];

function TishinaCase() {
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
            <img loading="lazy" decoding="async" src={tishinaLogo.url} alt="Тишина" className="h-10 md:h-12 w-auto" />
            <div className="h-12 w-px bg-black/10 hidden md:block" />
            <span className="text-2xl md:text-3xl font-medium tracking-tight hidden md:block">ИНВЕСТ-КЛУБ</span>
          </div>
          
          <div className="lv-case-team flex items-center gap-6 md:gap-12">
            <div className="flex items-start -space-x-8 md:-space-x-12">
              {["Дмитрий", "Илья", "Карина", "Алина"].map((name, idx) => (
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
            <h1 className="text-black" style={{ fontWeight: 500, fontSize: "clamp(65px, 11vw, 221px)", lineHeight: 0.8, letterSpacing: "-0.06em" }}>
              Тишина<br />инвест-клуб
            </h1>

            <div className="mt-20 grid grid-cols-1 gap-20 border-t border-black/10 pt-20 md:grid-cols-12 md:gap-32">
              <div className="md:col-span-4">
                <div className="space-y-12">
                  <div>
                    <span className="block text-black/40 uppercase mb-4" style={{ fontSize: "16px", letterSpacing: "0.15em" }}>Услуги</span>
                    <div className="flex flex-wrap gap-2">
                      {TAGS.map((t) => (
                        <span key={t} className="rounded-full border border-black/10 px-5 py-2 text-black/70 bg-neutral-50" style={{ fontSize: "18px", letterSpacing: "-0.01em" }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <a href="https://tishina.club" target="_blank" rel="noreferrer" className="group relative inline-flex items-center gap-6 overflow-hidden rounded-full border border-black/25 py-5 pl-10 pr-4 text-white bg-black transition-colors hover:border-black hover:bg-white hover:text-black">
                    <span className="relative block overflow-hidden font-medium text-[clamp(17px,1.1vw,20px)] leading-none tracking-tight">
                      <span className="block transition-transform duration-500 group-hover:-translate-y-full">Открыть сайт</span>
                      <span className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover:translate-y-0">Открыть сайт</span>
                    </span>
                    <span className="relative grid h-14 w-14 shrink-0 overflow-hidden place-items-center rounded-full bg-white text-black transition-colors group-hover:bg-black group-hover:text-white">
                      <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:translate-x-[200%] group-hover:-translate-y-[200%]" strokeWidth={1.75} />
                      <ArrowUpRight className="absolute h-6 w-6 -translate-x-[200%] translate-y-[200%] transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" strokeWidth={1.75} />
                    </span>
                  </a>
                </div>
              </div>

              <div className="md:col-span-8">
                <p className="text-black/80 font-normal" style={{ fontSize: "clamp(25px, 2.5vw, 43px)", lineHeight: 1.25, letterSpacing: "-0.03em" }}>
                  Создали единую цифровую площадку для закрытого инвестиционного сообщества «Тишина» — без рекламы, без шума, только сделки и доверие.
                </p>
                <div className="mt-24 grid grid-cols-2 gap-16 md:gap-24 border-t border-black/10 pt-20">
                  {[
                    { v: "1000", l: "человек в сообществе", suffix: "+" },
                    { v: "20", l: "рост качественных заявок", suffix: "%" },
                    { v: "93", l: "сценария чат-бота" },
                    { v: "7", l: "дополнительных лендингов" },
                  ].map((s, i) => (
                      <div key={i} className="flex flex-col gap-3">
                        <div style={{ fontWeight: 500, fontSize: "clamp(65px, 7vw, 141px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                          {isNaN(parseInt(s.v)) ? s.v : <Counter end={parseInt(s.v)} />}
                          {s.suffix}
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
                  mp4={CASE_MEDIA.tishina?.mp4 || ""} 
                  webm={CASE_MEDIA.tishina?.webm || ""} 
                  poster={tishinaHero.url} 
                  className="h-full w-full object-cover" 
                />
              </div>
           </ScrollReveal>
        </section>

        {/* PROBLEM SECTION */}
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
                  Сообществу нужен был не просто сайт, а инструмент отбора «своих» — понятная точка входа, которая передаёт приватность и разгружает менеджмент клуба.
                </p>
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                  {[
                    { n: "01", title: "Нет площадки", text: "У клуба не было ресурса для презентации ценностей и результатов." },
                    { n: "02", title: "Эксклюзивность", text: "Интерфейс должен отсеивать нецелевую аудиторию." },
                    { n: "03", title: "Конфиденциальность", text: "Дизайн должен усиливать доверие, а не выглядеть как шаблон." },
                    { n: "04", title: "Шум", text: "Никаких лишних блоков — фокус на сделках." }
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

        {/* GOAL SECTION */}
        <section className="bg-neutral-50 px-8 py-32 md:px-12 md:py-48">
           <div className="w-full">
             <div className="w-full md:w-[60%] ml-auto">
               <ScrollReveal direction="up">
                  <span className="block uppercase text-black/50" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.18em" }}>задача</span>
                  <h2 className="mt-10 text-left" style={{ fontWeight: 500, fontSize: "clamp(33px, 3.5vw, 65px)", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
                    Создать закрытую цифровую площадку, интегрированную с CRM и Telegram-экосистемой, сохранив атмосферу эксклюзивности и чистоту дизайна
                  </h2>
               </ScrollReveal>
             </div>
           </div>
        </section>

        {/* PROCESS / DESIGN */}
        <section className="px-8 py-40 md:px-12 md:py-80">
          <div className="w-full relative">
            <div className="flex flex-col gap-48 w-full">
              <div>
                <ScrollReveal direction="up">
                  <span className="block uppercase text-black/40" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>процесс</span>
                  <h2 className="mt-8 md:w-[80%]" style={{ fontSize: "clamp(57px, 5vw, 97px)", fontWeight: 500, lineHeight: 1, letterSpacing: "-0.04em" }}>Проектирование</h2>
                  <div className="w-full md:w-[80%]">
                    <p className="mt-12 text-black/70 text-2xl leading-relaxed max-w-4xl">
                      Тон «Тишины» построен на паузах. Мы спроектировали логику взаимодействия, где каждый элемент работает на удержание атмосферы спокойствия.
                    </p>
                  </div>
                </ScrollReveal>
              </div>

              <div className="pt-48 border-t border-black/10 grid grid-cols-1 md:grid-cols-12 gap-20 items-start relative overflow-visible">
                  <div className="md:col-span-4 self-start sticky top-[120px] z-[20]">
                      <span className="block uppercase text-black/40 mb-10" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>дизайн-система</span>
                      <div className="space-y-6 text-2xl text-black/80">
                        <p>— UX без шума</p>
                        <p>— Приватность по умолчанию</p>
                        <p>— Быстрые взаимодействия</p>
                        <p>— Telegram-экосистема</p>
                      </div>
                  </div>
                  <div className="md:col-span-8 flex flex-col gap-20">
                     <ScrollReveal direction="up"><img loading="lazy" decoding="async" src={tishina1.url} alt="Design System Architecture" className="w-[120%] -ml-[20%] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[clamp(13px,1.56vw,41px)] transition-transform hover:scale-[1.02] duration-700" /></ScrollReveal>
                     <ScrollReveal direction="up"><img loading="lazy" decoding="async" src={tishina2.url} alt="Design System" className="w-[120%] -ml-[20%] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[clamp(13px,1.56vw,41px)] transition-transform hover:scale-[1.02] duration-700" /></ScrollReveal>
                     <ScrollReveal direction="up"><img loading="lazy" decoding="async" src={tishina3.url} alt="Design System" className="w-[120%] -ml-[20%] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[clamp(13px,1.56vw,41px)] transition-transform hover:scale-[1.02] duration-700" /></ScrollReveal>
                     <ScrollReveal direction="up"><img loading="lazy" decoding="async" src={tishina4.url} alt="Design System" className="w-[120%] -ml-[20%] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[clamp(13px,1.56vw,41px)] transition-transform hover:scale-[1.02] duration-700" /></ScrollReveal>
                  </div>
              </div>
            </div>
          </div>
        </section>

        {/* ECOSYSTEM / INTEGRATIONS */}
        <section className="px-8 py-40 md:px-12 md:py-64 bg-white">
          <div className="w-full">
            <div className="flex flex-col gap-32">
              <div className="w-full md:w-[64%] mx-auto">
                <ScrollReveal direction="up">
                  <span className="block uppercase text-black/40" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>экосистема</span>
                  <h2 className="mt-8 mb-16" style={{ fontSize: "clamp(57px, 5vw, 85px)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.03em" }}>Интеграции</h2>
                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                    {[
                      { t: "Telegram Bot", d: "Мгновенные уведомления о новых сделках и управление доступом." },
                      { t: "AmoCRM", d: "Глубокая интеграция для контроля заявок и скоринга инвесторов." },
                      { t: "CloudPayments", d: "Безопасная оплата клубных взносов и инвестиционных траншей." },
                      { t: "Private API", d: "Собственные протоколы обмена данными для защиты конфиденциальности." }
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
                      <span className="block uppercase text-black/40" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>адаптив и бот</span>
                      <h3 className="mt-8 text-5xl font-medium tracking-tighter leading-tight">Мобильная версия и чат-бот для управления клубом.</h3>
                      <div className="mt-16 space-y-8 text-2xl text-black/60 leading-relaxed">
                        <p>Мы спроектировали адаптивный интерфейс и Telegram-бота, которые позволяют участникам и модераторам взаимодействовать с платформой с любого устройства.</p>
                        <div className="pt-8 grid grid-cols-2 gap-12 text-black font-medium">
                           <div className="space-y-6">
                              <p>— Mobile First UX</p>
                              <p>— Bot API</p>
                           </div>
                           <div className="space-y-6">
                              <p>— Push Notifications</p>
                              <p>— Quick Access</p>
                           </div>
                        </div>
                      </div>
                  </ScrollReveal>
                </div>
                
                <div className="md:col-span-8 flex flex-col gap-12 relative z-0">
                   <ScrollReveal direction="up" delay={0.2}>
                      <div className="overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] transition-transform hover:scale-[1.02] duration-700 w-full rounded-[clamp(41px,5.46vw,141px)]">
                         <img loading="lazy" decoding="async" src={tishina5.url} alt="Mobile Adaptation" className="w-full h-full object-cover rounded-[clamp(41px,5.46vw,141px)]" />
                      </div>
                   </ScrollReveal>
                </div>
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
                  { icon: Zap, label: "PHP 8.3 & Laravel 11", color: "bg-indigo-50 text-indigo-700" },
                  { icon: Layout, label: "Filament 3.2", color: "bg-amber-50 text-amber-700" },
                  { icon: Smartphone, label: "Tailwind CSS & Blade", color: "bg-cyan-50 text-cyan-700" },
                  { icon: Globe, label: "Nginx & Docker", color: "bg-emerald-50 text-emerald-700" },
                  { icon: Database, label: "PostgreSQL & Redis", color: "bg-blue-50 text-blue-700" },
                  { icon: Code, label: "GitHub Actions", color: "bg-neutral-900 text-white" }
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

        {/* RESULTS SECTION */}
        <section className="px-8 py-40 md:px-12 md:py-80">
          <div className="flex flex-col gap-40">
            <div className="max-w-4xl">
              <span className="block uppercase text-black/40 mb-8" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>итоги</span>
              <h2 style={{ fontSize: "clamp(57px, 5vw, 97px)", fontWeight: 500, lineHeight: 1, letterSpacing: "-0.04em" }}>Реализация</h2>
              <p className="mt-12 text-black/70 text-2xl leading-relaxed">
                В результате мы получили не просто сайт, а полноценную экосистему, которая живет и развивается вместе с клубом.
              </p>
            </div>

            <div className="relative pt-20 px-4 md:px-0">
               <ScrollReveal direction="up">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 items-center justify-items-center">
                     <div className="w-full translate-y-12 md:translate-y-20">
                        <img loading="lazy" decoding="async" src={tishina7.url} alt="Mobile View 1" className="w-full h-auto shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[clamp(13px,1.56vw,41px)]" />
                     </div>
                     <div className="w-full -translate-y-12 md:-translate-y-20">
                        <img loading="lazy" decoding="async" src={tishina8.url} alt="Mobile View 2" className="w-full h-auto shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[clamp(13px,1.56vw,41px)]" />
                     </div>
                     <div className="w-full translate-y-12 md:translate-y-20">
                        <img loading="lazy" decoding="async" src={tishina7.url} alt="Mobile View 3" className="w-full h-auto shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[clamp(13px,1.56vw,41px)]" />
                     </div>
                     <div className="w-full -translate-y-12 md:-translate-y-20">
                        <img loading="lazy" decoding="async" src={tishina8.url} alt="Mobile View 4" className="w-full h-auto shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-[clamp(13px,1.56vw,41px)]" />
                     </div>
                  </div>
               </ScrollReveal>
            </div>

            <div className="mt-40 space-y-[100px] px-4 md:px-20">
               {/* Last two screenshots removed per request */}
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

