import { byName } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight, CheckCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollAnimations";
import logo from "@/assets/cases/vtb/vtb-logo.png.asset.json";
import i01 from "@/assets/cases/vtb/vtb-01.jpg.asset.json";
import i02 from "@/assets/cases/vtb/vtb-02.jpg.asset.json";
import i03 from "@/assets/cases/vtb/vtb-03.jpg.asset.json";
import i04 from "@/assets/cases/vtb/vtb-04.jpg.asset.json";
import i05 from "@/assets/cases/vtb/vtb-05.jpg.asset.json";
import i06 from "@/assets/cases/vtb/vtb-06.jpg.asset.json";
import i07 from "@/assets/cases/vtb/vtb-07.jpg.asset.json";
import i08 from "@/assets/cases/vtb/vtb-08.jpg.asset.json";
import i09 from "@/assets/cases/vtb/vtb-09.jpg.asset.json";
import i10 from "@/assets/cases/vtb/vtb-10.jpg.asset.json";
import i11 from "@/assets/cases/vtb/vtb-11.jpg.asset.json";
import i12 from "@/assets/cases/vtb/vtb-12.jpg.asset.json";
import i13 from "@/assets/cases/vtb/vtb-13.jpg.asset.json";
import i14 from "@/assets/cases/vtb/vtb-14.jpg.asset.json";

export const Route = createFileRoute("/cases/vtb")({
  head: () => ({
    meta: [
      { title: "ВТБ Капитал — концепции дизайна публикаций для соцсетей · Студия Т" },
      {
        name: "description",
        content:
          "Кейс Студии Т для «ВТБ Капитал. Управление инвестициями»: две концепции оформления публикаций для ВК и Instagram — рубрики, инфографика, сторис.",
      },
      { property: "og:title", content: "ВТБ Капитал — дизайн публикаций для соцсетей" },
      {
        property: "og:description",
        content:
          "Две концепции визуального оформления соцсетей «ВТБ Капитал»: эстетика минимализма и строгая фирменная стилистика. Рубрики, инфографика, адаптации под сторис.",
      },
      { property: "og:type", content: "article" },
    ],
  }),
  component: VtbCase,
});

const TAGS = ["Дизайн-концепция", "Соцсети", "SMM-дизайн", "Инфографика", "Шаблоны", "Адаптации"];

const TASKS = [
  "Разработали две концепции оформления публикаций для соцсетей",
  "Оформили шесть рубрик: событие дня, торговая идея, обзор книги, цифра дня, инфографика",
  "Показали каждый макет в контексте реального поста ВКонтакте",
  "Сделали адаптации макетов под вертикальный формат Instagram Stories",
  "Собрали альтернативную «тёмную» концепцию на базе брендбука банка",
];

function Stage({ num, title, text }: { num: string; title: string; text?: string }) {
  return (
    <ScrollReveal direction="up">
      <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
        {num}
      </span>
      <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(44px, 4vw, 72px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
        {title}
      </h2>
      {text ? (
        <p
          className="mt-12 max-w-3xl text-black/70"
          style={{ fontSize: "clamp(20px, 1.6vw, 28px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}
        >
          {text}
        </p>
      ) : null}
    </ScrollReveal>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-8 mb-10 text-black/40 uppercase" style={{ fontSize: "14px", fontWeight: 500, letterSpacing: "0.2em" }}>
      {children}
    </p>
  );
}

function VtbCase() {
  return (
    <>
      <Header />
      <div className="fixed right-6 top-[100px] z-[40] md:right-12 md:top-[120px]">
        <Link
          to="/cases"
          aria-label="Закрыть кейс"
          className="group relative grid h-16 w-16 place-items-center rounded-full border border-black/10 bg-black text-white shadow-lg transition-all hover:scale-105 md:h-20 md:w-20"
        >
          <div className="absolute inset-0 scale-0 rounded-full bg-white transition-transform duration-300 group-hover:scale-100" />
          <X className="relative z-10 h-8 w-8 transition-colors duration-300 group-hover:text-black" strokeWidth={1.5} />
        </Link>
      </div>

      <main className="relative w-full bg-white text-[#0a0a0a] pt-[80px]">
        {/* TOP PROJECT NAV BAR */}
        <div className="relative flex w-full items-center justify-between px-8 py-12 md:px-12 md:py-20">
          <div className="flex items-center gap-6">
            <img src={logo.url} alt="ВТБ Капитал. Управление инвестициями" className="h-8 w-auto md:h-11" />
            <div className="h-12 w-px bg-black/10 hidden md:block" />
            <span className="hidden md:block text-black/40 uppercase" style={{ fontSize: "13px", letterSpacing: "0.2em" }}>
              Дизайн-концепция / Соцсети
            </span>
          </div>

          <div className="flex items-center gap-6 md:gap-12">
            <div className="flex items-start -space-x-8 md:-space-x-12">
              {["Дмитрий", "Мария", "Ольга", "Полина"].map((name, idx) => (
                <div
                  key={name}
                  className="relative h-24 w-24 md:h-[156px] md:w-[156px] overflow-hidden rounded-full border-[8px] border-white ring-1 ring-black/5 bg-white"
                  style={{ zIndex: 10 - idx }}
                >
                  <img src={byName(name).photo} alt={name} title={name} className="h-full w-full object-cover object-top scale-110" />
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
              style={{ fontWeight: 500, fontSize: "clamp(64px, 11vw, 220px)", lineHeight: 0.8, letterSpacing: "-0.06em" }}
            >
              Инвестиции<br />на языке ленты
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
                  style={{ fontSize: "clamp(24px, 2.5vw, 42px)", lineHeight: 1.25, letterSpacing: "-0.03em" }}
                >
                  Разработали концепции дизайна публикаций для&nbsp;соцсетей «ВТБ Капитал. Управление инвестициями»&nbsp;— систему рубрик,
                  которая одинаково точно работает в&nbsp;ленте ВКонтакте и&nbsp;в&nbsp;вертикальных сторис.
                </p>
                <div className="mt-24 grid grid-cols-2 gap-16 md:gap-24 border-t border-black/10 pt-20">
                  {[
                    { v: "2", l: "концепции визуального оформления" },
                    { v: "6", l: "рубрик публикаций" },
                    { v: "20+", l: "готовых макетов и вариантов" },
                    { v: "1:1 / 9:16", l: "форматы ленты и сторис" },
                  ].map((s, i) => (
                    <div key={i} className="flex flex-col gap-3">
                      <div style={{ fontWeight: 500, fontSize: "clamp(48px, 5vw, 104px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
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
                mp4={CASE_MEDIA.vtb.mp4}
                webm={CASE_MEDIA.vtb.webm}
                poster={CASE_MEDIA.vtb.poster}
                className="h-full w-full object-contain"
              />
            </div>
          </ScrollReveal>
        </section>

        {/* CLIENT & TASK */}
        <section className="px-8 py-40 md:px-12 md:py-64">
          <div className="w-full md:w-[80%] grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <Stage num="этап 1" title="Клиент и задача" />
            </div>
            <div className="md:col-span-8">
              <ScrollReveal direction="up">
                <div
                  className="space-y-12 text-black/80"
                  style={{ fontSize: "clamp(20px, 1.6vw, 28px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}
                >
                  <p>
                    «ВТБ Капитал. Управление инвестициями»&nbsp;— инвестиционное подразделение группы ВТБ. Аудитория соцсетей&nbsp;—
                    действующие и&nbsp;потенциальные инвесторы, которым нужны быстрые и&nbsp;точные финансовые поводы.
                  </p>
                  <p>
                    Задача&nbsp;— придумать систему оформления публикаций: чтобы новости рынка, торговые идеи, цифры и&nbsp;инфографика
                    считывались за&nbsp;секунду, выделялись в&nbsp;ленте и&nbsp;при этом оставались в&nbsp;рамках корпоративного стиля банка.
                  </p>
                  <p>
                    Мы&nbsp;подготовили две концепции: светлую&nbsp;— эстетика минимализма, и&nbsp;альтернативную&nbsp;— строгую,
                    построенную на&nbsp;фирменном синем цвете из&nbsp;брендбука.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* CONCEPT 1 */}
        <section className="border-t border-black/10 bg-neutral-50 py-40 md:py-64">
          <div className="px-8 md:px-12">
            <Stage
              num="1 концепция"
              title="Эстетика минимализма"
              text="Такое позиционирование делает контент максимально читабельным и узнаваемым. Его легко выделить в ленте новостей. Много акцента на логотипе, что делает бренд узнаваемым. А ещё много воздуха, аккуратизма и выверенности, эстетики и концептуальности. Всё со вкусом и сдержанностью, но при этом не чопорно и не скучно."
            />
          </div>
        </section>

        {/* RUBRIC 1 */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
            <Stage
              num="рубрика 1"
              title="Событие дня"
              text="Главная новость рынка: короткий заголовок, крупный акцент на цифре и предметная фотография на светлом фоне."
            />
            <ScrollReveal direction="up">
              <img src={i01.url} alt="Макеты рубрики «Событие дня» для ВТБ Капитал" className="mt-20 w-full" />
              <Caption>Пример постов ВК</Caption>
              <img src={i02.url} alt="Макеты «События дня» в контексте постов ВКонтакте" className="w-full" />
            </ScrollReveal>
          </div>
        </section>

        {/* QUOTE ART DIRECTOR */}
        <section className="px-8 py-32 md:px-12 md:py-48 border-t border-black/10">
          <ScrollReveal direction="up">
            <div className="mx-auto flex w-full max-w-[720px] flex-col md:flex-row gap-12 items-start bg-neutral-50 p-12 rounded-[40px] border border-black/5">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-black/5">
                <img src={byName("Дмитрий").photo} alt="Дмитрий" className="h-full w-full object-cover object-top scale-110" />
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">
                  «Банковский контент почти всегда перегружен. Мы&nbsp;убрали лишнее и&nbsp;оставили три вещи: логотип, цифру
                  и&nbsp;воздух. В&nbsp;ленте это работает сильнее любого баннера»
                </p>
                <div className="flex flex-col">
                  <span className="font-bold text-lg uppercase tracking-wider">Дмитрий</span>
                  <span className="text-black/40 text-sm uppercase tracking-widest">Арт-директор</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* RUBRIC 2 */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto">
            <Stage
              num="рубрика 2"
              title="Торговая идея"
              text="Аналитический формат: имидж с биржевым графиком, затемнение, белый заголовок по центру и кнопка «Читать» — визуальный намёк на переход к полному материалу."
            />
            <ScrollReveal direction="up">
              <img src={i03.url} alt="Имиджи рубрики «Торговая идея» для соцсетей ВТБ Капитал" className="mt-20 w-full" />
              <Caption>Пример непосредственно поста ВК</Caption>
              <img src={i04.url} alt="Пост ВКонтакте с макетом «Торговая идея»" className="w-full" />
            </ScrollReveal>
          </div>
        </section>

        {/* RUBRIC 3 */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
            <Stage
              num="рубрика 3"
              title="Обзор книги"
              text="Рубрика для лонгридов: обложка книги в объёме, аннотация в две-три строки и имя автора. Показали три варианта композиции — от акцентного фирменного пятна до полностью белой сцены."
            />
            <ScrollReveal direction="up">
              <img src={i05.url} alt="Варианты макетов рубрики «Обзор книги»" className="mt-20 w-full" />
              <img src={i06.url} alt="Вариант макета «Обзор книги» с книгой в перспективе" className="mt-8 md:mt-12 w-full" />
            </ScrollReveal>
          </div>
        </section>

        {/* RUBRIC 4 */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto">
            <Stage
              num="рубрика 4"
              title="Цифра дня"
              text="Один показатель — один макет. Крупная цифра держит всю композицию, а подпись объясняет контекст. Сюжетная фотография подключается по необходимости."
            />
            <ScrollReveal direction="up">
              <img src={i07.url} alt="Макеты рубрики «Цифра дня» для ВТБ Капитал" className="mt-20 w-full" />
              <img src={i08.url} alt="Вариант макета «Цифра дня» с фотографией здания" className="mt-8 md:mt-12 w-full" />
            </ScrollReveal>
          </div>
        </section>

        {/* STORIES */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
            <Stage
              num="адаптации"
              title="Instagram Stories"
              text="Каждую рубрику пересобрали под вертикаль 9:16: меняются сетка и порядок блоков, но узнаваемость макета сохраняется."
            />
            <ScrollReveal direction="up">
              <img src={i09.url} alt="Адаптация макетов ВТБ Капитал под Instagram Stories" className="mt-20 w-full" />
            </ScrollReveal>
          </div>
        </section>

        {/* RUBRIC 5 */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto">
            <Stage
              num="рубрика 5"
              title="Инфографика"
              text="Формат для сравнения показателей: строгая сетка, светлые пиктограммы и ряды значений. Проработали два стиля иконок — геометрический и с мягкими «каплями» подложек."
            />
            <ScrollReveal direction="up">
              <img src={i10.url} alt="Инфографика для соцсетей ВТБ Капитал" className="mt-20 w-full" />
              <img src={i11.url} alt="Второй вариант инфографики с мягкими подложками иконок" className="mt-8 md:mt-12 w-full" />
            </ScrollReveal>
          </div>
        </section>

        {/* CONCEPT 2 */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto">
            <Stage
              num="2 концепция (альтернатива)"
              title="Строгость, лаконичность, фирменный цвет"
              text="Были проанализированы макеты для печати из брендбука, где основу придаёт фирменный синий цвет, занимающий бОльшую площадь макета на тёмных вариантах. Также акцентно выделяется типографика, подчёркнутая линией 20°. Такие решения будут хорошо узнаваться устоявшимися клиентами банка и продолжать концептуальную идею фирменного стиля всей корпорации, не выбиваться из общего ряда."
            />
            <ScrollReveal direction="up">
              <Caption>Несколько вариантов реализации концепции на примере первого поста</Caption>
              <img src={i12.url} alt="Тёмные макеты второй концепции для ВТБ Капитал" className="w-full" />
              <img src={i13.url} alt="Ещё три варианта тёмных макетов второй концепции" className="mt-8 md:mt-12 w-full" />
              <Caption>Пример постов ВК данной стилистики</Caption>
              <img src={i14.url} alt="Посты ВКонтакте в тёмной стилистике второй концепции" className="w-full" />
            </ScrollReveal>
          </div>
        </section>

        {/* QUOTE DESIGNER */}
        <section className="px-8 py-32 md:px-12 md:py-48 border-t border-black/10 bg-neutral-50">
          <ScrollReveal direction="up">
            <div className="mx-auto flex w-full max-w-[720px] flex-col md:flex-row gap-12 items-start bg-white p-12 rounded-[40px] border border-black/5">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-black/5">
                <img src={byName("Мария").photo} alt="Мария" className="h-full w-full object-cover object-top scale-110" />
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">
                  «Мы&nbsp;показали клиенту две крайности одного бренда&nbsp;— светлую и&nbsp;тёмную. Обе собраны из&nbsp;одних
                  и&nbsp;тех&nbsp;же элементов брендбука, поэтому любую рубрику можно перевести из&nbsp;одной стилистики
                  в&nbsp;другую за&nbsp;пару минут»
                </p>
                <div className="flex flex-col">
                  <span className="font-bold text-lg uppercase tracking-wider">Мария</span>
                  <span className="text-black/40 text-sm uppercase tracking-widest">Старший дизайнер</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* TASKS DONE */}
        <section className="bg-neutral-900 text-white px-8 py-40 md:px-12 md:py-80 overflow-hidden border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-12 gap-24 items-start">
            <div className="md:col-span-5">
              <ScrollReveal direction="left">
                <span className="block uppercase text-white/40 mb-10" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  финал
                </span>
                <h2 style={{ fontSize: "clamp(48px, 4.5vw, 88px)", fontWeight: 500, lineHeight: 1, letterSpacing: "-0.04em" }}>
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
                <h2 style={{ fontSize: "clamp(48px, 4.5vw, 84px)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.04em" }}>
                  Готовы обсудить <br /> ваш проект?
                </h2>
                <p className="mt-12 text-black/50 text-2xl max-w-2xl leading-relaxed">
                  Соберём систему рубрик и&nbsp;шаблонов, по&nbsp;которой ваша команда сможет вести соцсети самостоятельно.
                </p>
              </ScrollReveal>
            </div>

            <Link
              to="/contacts"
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
