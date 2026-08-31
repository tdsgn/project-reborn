import { byName } from "@/data/team";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollAnimations";
import { CoverVideo } from "@/components/CoverVideo";
import { CASE_MEDIA } from "@/data/caseMedia";

import s7SpreadAsset from "@/assets/cases/s7/s7-spread.asset.json";
import s7TinkoffAsset from "@/assets/cases/s7/s7-tinkoff.asset.json";
import s7BaliAsset from "@/assets/cases/s7/s7-bali.asset.json";
import s7MountainAsset from "@/assets/cases/s7/s7-mountain.asset.json";
import s7FranceAsset from "@/assets/cases/s7/s7-france.asset.json";
import s7SaleAsset from "@/assets/cases/s7/s7-sale.asset.json";
import s7TicketAsset from "@/assets/cases/s7/s7-ticket.asset.json";
import s7LondonAsset from "@/assets/cases/s7/s7-london.asset.json";
import s7AltaiAsset from "@/assets/cases/s7/s7-altai.asset.json";
import s7ChinaDragonAsset from "@/assets/cases/s7/s7-china-dragon.asset.json";
import s7SamovarAsset from "@/assets/cases/s7/s7-samovar.asset.json";
import s7BoatAsset from "@/assets/cases/s7/s7-boat.asset.json";
import s7VideoAsset from "@/assets/cases/s7/s7-video.asset.json";
import s7LogoNewAsset from "@/assets/cases/s7/s7-logo-new.asset.json";

export const Route = createFileRoute("/cases/s7")({
  head: () => ({
    meta: [
      { title: "S7 Airlines Social Media — Кейс Студии Т" },
      {
        name: "description",
        content: "Как мы выстроили визуальную стратегию S7 Airlines для социальных сетей: аналитика, контент-стратегия и 3D-графика.",
      },
      { property: "og:title", content: "S7 Airlines Social Media" },
      { property: "og:description", content: "Кейс digital-студии Т: визуальная экосистема S7 Airlines." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cases/s7" },
    ],
    links: [{ rel: "canonical", href: "/cases/s7" }],
  }),
  component: S7Case,
});

const TAGS = ["Стратегия", "SMM", "Дизайн", "3D-графика", "Контекстная реклама", "Таргетированная реклама", "Видео продакшн", "Креатив"];

function S7Case() {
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
            <img loading="lazy" decoding="async" 
              src={s7LogoNewAsset.url} 
              alt="S7 Airlines" 
              className="h-12 md:h-16 w-auto object-contain"
            />
          </div>
          
          <div className="lv-case-team flex items-center gap-6 md:gap-12">
            <div className="flex items-start -space-x-8 md:-space-x-12">
              {["Ольга", "Мария", "Полина"].map((name, idx) => (
                <div key={name} className="relative h-24 w-24 md:h-[156px] md:w-[156px] overflow-hidden rounded-full border-[8px] border-white ring-1 ring-black/5 bg-white" style={{ zIndex: 10 - idx }}>
                  <img loading="lazy" decoding="async" src={byName(name).photo} alt={name} title={name} className="h-full w-full object-cover object-[center_20%]" />
                </div>
              ))}
              <div className="relative h-24 w-24 md:h-[156px] md:w-[156px] flex items-center justify-center rounded-full border-[8px] border-white bg-neutral-100 ring-1 ring-black/5 text-black/40 font-medium md:text-4xl" style={{ zIndex: 5 }}>
                +3
              </div>
            </div>
            <div className="text-xs md:text-sm font-medium text-black/40 uppercase tracking-[0.2em] leading-tight max-w-[100px] md:max-w-none pt-4">Команда проекта</div>
          </div>
        </div>

        {/* INTRO */}
        <section className="px-8 pt-12 pb-24 md:px-12 md:pt-20 md:pb-40">
          <h1 className="text-black mb-20" style={{ fontWeight: 500, fontSize: "clamp(65px, 11vw, 221px)", lineHeight: 0.8, letterSpacing: "-0.06em" }}>
            S7 Airlines<br />Social Media
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-20 border-t border-black/10 pt-20">
            <div className="md:col-span-4 space-y-12">
              <div>
                <span className="block text-black/40 uppercase mb-4" style={{ fontSize: "16px", letterSpacing: "0.15em" }}>Услуги</span>
                <div className="flex flex-wrap gap-2">
                  {TAGS.map((t) => (
                    <span key={t} className="rounded-full border border-black/10 px-5 py-2 text-black/70 bg-neutral-50" style={{ fontSize: "18px" }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="md:col-span-8">
                <p className="text-black/80 font-normal" style={{ fontSize: "clamp(25px, 2.5vw, 43px)", lineHeight: 1.25, letterSpacing: "-0.03em" }}>
                  S7 Airlines — больше, чем просто авиакомпания. Путешествие для них — больше, чем просто перелет из одного города в другой. Это настоящее чудо, и с него начинаются поиски еще большего чуда, которое S7 Airlines называет счастьем.
                </p>
            </div>
          </div>
        </section>

        {/* HERO IMAGE/VIDEO */}
        <section className="pb-40">
           <ScrollReveal direction="up">
              <div className="relative aspect-video w-full overflow-hidden bg-[#C4D600]">
                <CoverVideo 
                  mp4={CASE_MEDIA.s7.mp4} 
                  webm={CASE_MEDIA.s7.webm} 
                  poster={CASE_MEDIA.s7.poster} 
                  className="h-full w-full object-cover" 
                />
              </div>
           </ScrollReveal>
        </section>

        {/* CHALLENGE & ANALYSIS */}
        <section className="px-8 py-40 md:px-12 md:py-64">
          <div className="w-full md:w-[80%] grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>входящие данные</span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>Аналитика</h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8">
              <ScrollReveal direction="up">
                <p className="mb-20 text-black/90" style={{ fontSize: "clamp(21px, 1.8vw, 33px)", lineHeight: 1.35, letterSpacing: "-0.02em" }}>
                  Нашей задачей было предложить обновленный визуальный концепт, отвечающий современным Digital и Travel-трендам. Мы выявили, что в текущем контенте отсутствовала единая визуальная связь.
                </p>
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                  {[
                    { n: "01", title: "Отсутствие концепции", text: "Контент выглядел как набор качественных, но разрозненных изображений от разных авторов." },
                    { n: "02", title: "Проблема идентификации", text: "Без логотипа ленту сложно было отнести к конкретной авиакомпании." },
                    { n: "03", title: "Тренды Digital 2019", text: "Необходимость адаптации под новые требования социальных сетей." },
                    { n: "04", title: "Travel-специфика", text: "Важность передачи атмосферы чуда и приключения через визуальный ряд." }
                  ].map((item) => (
                    <div key={item.n} className="group border-t border-black/10 pt-8 transition-colors hover:border-black/30">
                      <div className="text-black/30 mb-6" style={{ fontSize: "14px", fontWeight: 500 }}>{item.n}</div>
                      <h3 className="mb-4" style={{ fontSize: "28px", fontWeight: 500, letterSpacing: "-0.02em" }}>{item.title}</h3>
                      <p className="text-black/60 text-lg leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="w-full">
                    <img loading="lazy" decoding="async" src={s7SpreadAsset.url} alt="S7 Analysis Spread" className="w-full h-auto block" />
                  </div>
                  <div className="w-full">
                    <img loading="lazy" decoding="async" src={s7TinkoffAsset.url} alt="S7 Tinkoff Cards" className="w-full h-auto block" />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* CONCEPT SECTION */}
        <section className="bg-neutral-50 px-8 py-40 md:px-12 md:py-80">
          <div className="w-full relative overflow-visible">
            <div className="flex flex-col gap-48 w-full">
              <div>
                <ScrollReveal direction="up">
                  <span className="block uppercase text-black/40" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>визуальный язык</span>
                  <h2 className="mt-8 md:w-[80%]" style={{ fontSize: "clamp(65px, 6vw, 121px)", fontWeight: 500, lineHeight: 1, letterSpacing: "-0.04em" }}>Концепция</h2>
                  
                  <div className="mt-32 space-y-80 md:space-y-0">
                    {/* Concept 1 */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-20 items-start py-40">
                      <div className="md:col-span-5 sticky top-[120px] self-start z-[20]">
                        <span className="text-[#C4D600] text-7xl font-bold mb-8 block">01</span>
                        <h3 className="text-5xl md:text-6xl font-medium mb-8">Много зелени и любви к жизни</h3>
                        <p className="text-xl text-black/60 leading-relaxed max-w-md">
                          Узнаваемость и унификация через преобладание фирменного оттенка. Большие авторские фото, крупные заголовки и свободная компоновка.
                        </p>
                      </div>
                      <div className="md:col-span-7">
                        <div className="flex flex-col gap-12 w-full">
                           <img loading="lazy" decoding="async" src={s7BaliAsset.url} alt="Много зелени 1" className="w-full h-auto block" />
                           <img loading="lazy" decoding="async" src={s7SaleAsset.url} alt="Много зелени 2" className="w-full h-auto block" />
                        </div>
                      </div>
                    </div>

                    {/* Concept 2 */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-20 items-start py-40 border-t border-black/5">
                      <div className="md:col-span-5 sticky top-[120px] self-start z-[20]">
                        <span className="text-[#C4D600] text-7xl font-bold mb-8 block">02</span>
                        <h3 className="text-5xl md:text-6xl font-medium mb-8">Больше людей и их историй</h3>
                        <p className="text-xl text-black/60 leading-relaxed max-w-md">
                          Фокус на пользовательский контент как главный показатель вовлеченности. Яркие истории, транслируемые подписчиками, рассказывают о бренде эффективнее любого источника.
                        </p>
                      </div>
                      <div className="md:col-span-7">
                        <div className="flex flex-col gap-12 w-full">
                           <img loading="lazy" decoding="async" src={s7MountainAsset.url} alt="Больше людей 1" className="w-full h-auto block" />
                           <img loading="lazy" decoding="async" src={s7LondonAsset.url} alt="Больше людей 2" className="w-full h-auto block" />
                        </div>
                      </div>
                    </div>

                    {/* Concept 3 */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-20 items-start py-40 border-t border-black/5">
                      <div className="md:col-span-5 sticky top-[120px] self-start z-[20]">
                        <span className="text-[#C4D600] text-7xl font-bold mb-8 block">03</span>
                        <h3 className="text-5xl md:text-6xl font-medium mb-8">Новые грани привычных вещей</h3>
                        <p className="text-xl text-black/60 leading-relaxed max-w-md">
                          Сочетание любви к путешествиям и охоты за приключениями. Сказочные travel-фотографии с сюрреалистичными элементами, которые хочется изучать.
                        </p>
                      </div>
                      <div className="md:col-span-7">
                        <div className="flex flex-col gap-12 w-full">
                           <img loading="lazy" decoding="async" src={s7FranceAsset.url} alt="Новые грани 1" className="w-full h-auto block" />
                           <img loading="lazy" decoding="async" src={s7TicketAsset.url} alt="Новые грани 2" className="w-full h-auto block" />
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
        
        {/* NEW VIDEO SECTION */}
        <section className="pb-40 w-full">
          <ScrollReveal direction="up">
            <div className="relative aspect-video w-full overflow-hidden bg-neutral-100">
              <CoverVideo 
                mp4={s7VideoAsset.url} 
                className="h-full w-full object-cover" 
              />
            </div>
          </ScrollReveal>
        </section>

        {/* RESULTS / CASE STUDIES */}
        <section className="px-8 py-40 md:px-12 md:py-80">
          <div className="flex flex-col gap-40">
            <div className="max-w-4xl">
              <span className="block uppercase text-black/40 mb-8" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>итоги</span>
              <h2 style={{ fontSize: "clamp(57px, 5vw, 97px)", fontWeight: 500, lineHeight: 1, letterSpacing: "-0.04em" }}>Реализация</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                { title: "Россия и чаепития", image: s7SamovarAsset.url },
                { title: "Горный Алтай", image: s7AltaiAsset.url },
                { title: "Китай и величие", image: s7ChinaDragonAsset.url },
                { title: "Лондон, Великобритания", image: s7LondonAsset.url },
                { title: "Северная Осетия", image: s7BoatAsset.url }
              ].map((item, idx) => (
                <ScrollReveal key={idx} direction="up" delay={idx * 0.1}>
                  <div className="w-full">
                    <img loading="lazy" decoding="async" src={item.image} alt={item.title} className="w-full h-auto block" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION - Inverted */}
        <section className="bg-black text-white px-8 py-40 md:px-12 md:py-64 text-center">
            <ScrollReveal direction="up">
              <h2 className="mb-20" style={{ fontWeight: 500, fontSize: "clamp(49px, 5vw, 97px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                Хотите такой же<br />результат?
              </h2>
              <Link
                to="/contacts"
              hash="zayavka"
                className="group relative inline-flex items-center gap-6 overflow-hidden rounded-full border border-white/25 py-8 pl-12 pr-6 text-black bg-white transition-colors hover:bg-black hover:text-white hover:border-white"
              >
                <span style={{ fontSize: "clamp(21px, 1.5vw, 25px)", fontWeight: 500 }}>Обсудить проект</span>
                <span className="relative grid h-14 w-14 shrink-0 overflow-hidden place-items-center rounded-full bg-black text-white transition-colors group-hover:bg-white group-hover:text-black">
                  <ArrowUpRight className="h-8 w-8 transition-transform duration-500 group-hover:translate-x-[200%] group-hover:-translate-y-[200%]" />
                  <ArrowUpRight className="absolute h-8 w-8 -translate-x-[200%] translate-y-[200%] transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
                </span>
              </Link>
            </ScrollReveal>
        </section>

        <Footer />
      </main>
    </>
  );
}

