import { byName, captionRole } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight, CheckCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollAnimations";
import home from "@/assets/cases/realships/home.jpg.asset.json";
import about from "@/assets/cases/realships/about.jpg.asset.json";
import production from "@/assets/cases/realships/production.jpg.asset.json";
import model from "@/assets/cases/realships/model.jpg.asset.json";
import lineup from "@/assets/cases/realships/lineup.jpg.asset.json";
import interior from "@/assets/cases/realships/interior.jpg.asset.json";
import news from "@/assets/cases/realships/news.jpg.asset.json";
import teamPage from "@/assets/cases/realships/team.jpg.asset.json";
import contacts from "@/assets/cases/realships/contacts.jpg.asset.json";
import media from "@/assets/cases/realships/media.jpg.asset.json";
import uikit from "@/assets/cases/realships/uikit.png.asset.json";
import shipyard from "@/assets/cases/realships/shipyard.jpg.asset.json";
import kaliningrad from "@/assets/cases/realships/kaliningrad.jpg.asset.json";
import statsGender from "@/assets/cases/realships/stats-gender.jpg.asset.json";
import statsAge from "@/assets/cases/realships/stats-age.jpg.asset.json";
import ref1 from "@/assets/cases/realships/ref-1.jpg.asset.json";
import ref2 from "@/assets/cases/realships/ref-2.jpg.asset.json";
import ref3 from "@/assets/cases/realships/ref-3.jpg.asset.json";
import ref4 from "@/assets/cases/realships/ref-4.jpg.asset.json";
import ref5 from "@/assets/cases/realships/ref-5.jpg.asset.json";
import ref6 from "@/assets/cases/realships/ref-6.jpg.asset.json";

export const Route = createFileRoute("/cases/realships")({
  head: () => ({
    meta: [
      { title: "Real Ships — сайт судостроительного производства · Кейс Студии Т" },
      {
        name: "description",
        content:
          "«Настоящие корабли»: сайт «Ушаковских верфей» — аудит прошлого сайта, анализ конкурентов, стайлборд, журнальная вёрстка, UI-kit, фронтенд на Vue.js и бэкенд на Yii2. Серебро Tagline Awards 2022.",
      },
      { property: "og:title", content: "Real Ships — современное судостроительное производство" },
      {
        property: "og:description",
        content:
          "Кейс Студии Т: премиальный сайт производителя стальных водоизмещающих яхт. Крупная типографика, широкоформатные фото и видео, плавные анимации переходов.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cases/realships" },
    ],
    links: [{ rel: "canonical", href: "/cases/realships" }],
  }),
  component: RealShipsCase,
});

const TAGS = ["Аналитика", "Аудит", "Дизайн", "Разработка сайта", "Анимация", "Тестирование"];

const REQUIREMENTS = [
  "Собирать лиды «тёплых» и «органических» клиентов через форму обратной связи",
  "Информировать пользователя о продуктах компании и их специфике",
  "Удерживать посетителя благодаря хорошему дизайну и высокой скорости загрузки страниц",
  "Все заявки с сайта должны приходить в едином формате: продукт, со страницы которого пришёл клиент, плюс контакты клиента",
  "Показать, что российский рынок ничем не хуже европейского",
];

const AUDIT = [
  "Отсутствует фокус на том, что вся представленная продукция — яхты, приспособленные для длительного проживания. Отсутствие чёткого позиционирования негативно влияет на конверсию",
  "Форма обратной связи находится только внизу страницы, что также негативно влияет на конверсию",
  "Посадочные страницы отдельных яхт содержат мало описательной информации, не удовлетворяя интерес пользователя: присутствуют только сухие технические спецификации",
  "Отсутствует форма обратной связи на посадочных страницах отдельных яхт, что делает невозможным сбор и анализ статистики",
  "Мелкий размер шрифта в сочетании с большими текстовыми блоками затрудняет восприятие информации",
  "Отсутствует порционная подача информации — как следствие, снижается заинтересованность пользователя в продукте",
  "Отсутствует фокус на УТП компании — голландское качество по российским ценам",
  "Блок «почему мы» сфокусирован на компании, а не на клиенте: клиент не понимает, почему должен выбрать именно «Ушаковские верфи»",
];

const CONCLUSIONS = [
  "Главная страница нуждается в переосмыслении структуры блоков",
  "Отсутствуют CTA-блоки и формы обратной связи, посадочные страницы товаров неинформативны",
  "Нечёткое позиционирование: фокус с УТП смещён в основном на большое количество изображений",
];

const FEEDBACK = [
  { good: false, text: "Не нравится, потому что кажется, что это всё подходит именно молодёжи. Для мужчин среднего возраста должна быть классика и минимализм. Увеличить типографику и заполнить живыми картинками" },
  { good: true, text: "Нравится, потому что хорошее изображение. Монохромно, но при этом с акцентным оранжевым цветом. Красивый шрифт, смотрится лаконично" },
  { good: true, text: "Нравится шрифт у заголовков. Выглядит элегантно" },
  { good: false, text: "Не нравится, что слишком много пустого места" },
];

const STACK = [
  { title: "Frontend", value: "Vue.js, TWIG, Sass" },
  { title: "Backend", value: "Yii2, PHP" },
  { title: "Особенность", value: "Прелоадер с отрисовкой логотипа" },
  { title: "Награда", value: "Серебро Tagline Awards 2022" },
];

const RESULTS = [
  "Чёткое позиционирование: яхты, приспособленные для длительного проживания, и УТП «голландское качество по российским ценам»",
  "Формы обратной связи на посадочных страницах каждой модели — заявки приходят в едином формате с указанием продукта",
  "Порционная подача информации, крупная типографика и «журнальная вёрстка» придали сайту премиальный вид",
  "Широкоформатные фото- и видеоматериалы, плавные анимации переходов удерживают внимание пользователя",
  "Кейс представлен на конкурсе «Tagline Awards» в 2022 году и взял серебро в номинации «Лучший сайт об услугах»",
];

function RealShipsCase() {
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
        <div className="relative flex w-full items-center justify-between px-8 py-12 md:px-12 md:py-20">
          <div className="flex items-center gap-6">
            <span className="text-2xl md:text-3xl font-medium tracking-tight uppercase">Real Ships</span>
            <div className="h-12 w-px bg-black/10 hidden md:block" />
            <span className="hidden md:block text-black/40 uppercase" style={{ fontSize: "13px", letterSpacing: "0.2em" }}>
              Сайты и сервисы / Судостроение
            </span>
          </div>

          <div className="lv-case-team flex items-center gap-6 md:gap-12">
            <div className="flex items-start -space-x-8 md:-space-x-12">
              {["Валерий", "Дмитрий", "Мария", "Илья"].map((name, idx) => (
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
            <h1 className="text-black" style={{ fontWeight: 500, fontSize: "clamp(49px, 9vw, 181px)", lineHeight: 0.85, letterSpacing: "-0.06em" }}>
              Настоящие корабли,<br />сделано в Калининграде
            </h1>

            <div className="mt-20 grid grid-cols-1 gap-20 border-t border-black/10 pt-20 md:grid-cols-12 md:gap-32">
              <div className="md:col-span-4">
                <span className="block text-black/40 uppercase mb-4" style={{ fontSize: "16px", letterSpacing: "0.15em" }}>Услуги</span>
                <div className="flex flex-wrap gap-2">
                  {TAGS.map((t) => (
                    <span key={t} className="rounded-full border border-black/10 px-5 py-2 text-black/70 bg-neutral-50" style={{ fontSize: "18px", letterSpacing: "-0.01em" }}>
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href="https://real-ships.ru/"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative mt-10 inline-flex items-center gap-6 overflow-hidden rounded-full border border-black/25 py-5 pl-10 pr-4 text-white bg-black transition-colors hover:border-black hover:bg-white hover:text-black"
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

              <div className="md:col-span-8">
                <p className="text-black/80 font-normal" style={{ fontSize: "clamp(25px, 2.5vw, 43px)", lineHeight: 1.25, letterSpacing: "-0.03em" }}>
                  Предприятие оснащено самым современным оборудованием, на&nbsp;котором производятся стальные
                  водоизмещающие моторные яхты длиной до&nbsp;17&nbsp;метров. Персонал постоянно проходит обучения
                  и&nbsp;стажировки в&nbsp;Голландии у&nbsp;лучших яхтостроителей&nbsp;— этим обосновано качество
                  выпускаемых судов.
                </p>
                <div className="mt-24 grid grid-cols-2 gap-16 md:gap-24 border-t border-black/10 pt-20">
                  {[
                    { v: "17 м", l: "длина яхт" },
                    { v: "8", l: "проблем прошлого сайта" },
                    { v: "75%", l: "аудитории — мужчины" },
                    { v: "2022", l: "серебро Tagline Awards" },
                  ].map((s, i) => (
                    <div key={i} className="flex flex-col gap-3">
                      <div style={{ fontWeight: 500, fontSize: "clamp(41px, 5vw, 97px)", lineHeight: 1, letterSpacing: "-0.04em" }}>{s.v}</div>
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
                mp4={CASE_MEDIA.realships.mp4}
                webm={CASE_MEDIA.realships.webm}
                poster={CASE_MEDIA.realships.poster}
                className="h-full w-full object-contain"
              />
            </div>
          </ScrollReveal>
        </section>

        {/* ABOUT / GOALS */}
        <Stage num="1" title={"Входящие данные\nи цели"} bg>
          <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
            <p>
              Проектные и&nbsp;конструкторские компетенции предприятия способствуют не&nbsp;только строительству
              базовых моделей, но&nbsp;и&nbsp;подбору решений, адекватных потребностям клиентов. А&nbsp;локация
              в&nbsp;Свободной экономической зоне Калининграда позволяет делать предложения весьма привлекательными
              по&nbsp;стоимости.
            </p>
            <p>
              Сайт предназначается для демонстрации широкого спектра модельного ряда и&nbsp;необходим для
              информирования потенциального покупателя. Заказчик хочет показать, что компания находится
              в&nbsp;сегменте класса люкс, на&nbsp;неё можно положиться и&nbsp;получить максимум информации.
            </p>
            <p>
              Основная цель нового сайта&nbsp;— не&nbsp;только привлечь максимальное количество посетителей,
              но&nbsp;и&nbsp;улучшить показатели конверсии, а&nbsp;также повысить качество лидов по&nbsp;сравнению
              с&nbsp;прежними сайтами компании.
            </p>
          </div>
          <NumberedList label="Требования к новому сайту" items={REQUIREMENTS} />
          <img loading="lazy" decoding="async" src={kaliningrad.url} alt="Калининград — локация производства Real Ships" className="w-full" />
        </Stage>

        {/* AUDIENCE */}
        <Stage num="2" title="Целевая аудитория">
          <p className="text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
            Целевую аудиторию сайта составляют в&nbsp;основном состоятельные мужчины&nbsp;— их&nbsp;75%&nbsp;—
            или замужние пары. Согласно данным, интерес к&nbsp;покупке проявляют лица в&nbsp;возрасте
            от&nbsp;40&nbsp;до&nbsp;80&nbsp;лет: либо уже имевшие опыт с&nbsp;яхтами, либо задумывающиеся
            о&nbsp;приобретении своей первой яхты.
          </p>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <img loading="lazy" decoding="async" src={statsGender.url} alt="Статистика посетителей сайта по полу" className="w-full" />
            <img loading="lazy" decoding="async" src={statsAge.url} alt="Демографическая статистика сайта по возрасту" className="w-full" />
          </div>
        </Stage>

        {/* AUDIT */}
        <Stage num="3" title={"Аудит прошлого сайта\nи анализ конкурентов"} bg>
          <p className="text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
            Исходя из&nbsp;полученной информации, дизайнеры провели аудит прошлого сайта и&nbsp;анализ конкурентов.
            Во&nbsp;время аудита выявились следующие проблемы:
          </p>
          <NumberedList label="Проблемы прошлого сайта" items={AUDIT} />
          <NumberedList label="Выводы" items={CONCLUSIONS} />
        </Stage>

        {/* STYLEBOARD */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto space-y-24">
            <ScrollReveal direction="up">
              <h2 style={{ fontWeight: 500, fontSize: "clamp(41px, 3.6vw, 69px)", lineHeight: 1, letterSpacing: "-0.04em" }}>Стайлборд</h2>
              <p className="mt-10 text-black/70" style={{ fontSize: "clamp(20px, 1.4vw, 27px)", lineHeight: 1.45 }}>
                На&nbsp;основе проведённой аналитической работы собрали стайлборд с&nbsp;предлагаемыми направлениями
                стиля сайта и&nbsp;получили обратную связь от&nbsp;заказчика.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[ref1, ref2, ref3, ref4, ref5, ref6].map((r, i) => (
                  <img loading="lazy" decoding="async" key={i} src={r.url} alt={`Референс стайлборда ${i + 1} для сайта Real Ships`} className="w-full" />
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
                {FEEDBACK.map((f, i) => (
                  <div key={i} className="border-t border-black/10 pt-8">
                    <span
                      className={`mb-4 inline-block rounded-full px-4 py-1.5 uppercase ${f.good ? "bg-black text-white" : "bg-neutral-100 text-black/50"}`}
                      style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.16em" }}
                    >
                      {f.good ? "нравится" : "не нравится"}
                    </span>
                    <p className="text-black/80" style={{ fontSize: "clamp(19px, 1.3vw, 25px)", lineHeight: 1.4 }}>{f.text}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up">
              <p className="text-black/80 max-w-4xl" style={{ fontSize: "clamp(20px, 1.4vw, 27px)", lineHeight: 1.45 }}>
                Одним из&nbsp;важных требований к&nbsp;сайту от&nbsp;заказчика было предусмотреть прелоадер страницы,
                который бы&nbsp;выглядел как отрисовывающийся при загрузке логотип компании. При разработке главной
                страницы учли фидбэк и&nbsp;сразу реализовали моушн, чтобы показать заказчику анимацию страницы.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* CONCEPT */}
        <Stage num="4" title={"Главная страница\nи концепция"} bg>
          <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
            <p>
              На&nbsp;основе обсуждений и&nbsp;комментариев заказчика согласовали структуру и&nbsp;внешний вид главной
              страницы. В&nbsp;стайлборде были предложены шрифты с&nbsp;засечками, однако в&nbsp;дизайне приняли
              решение отдать предпочтение гротескам в&nbsp;пользу исключительной читабельности.
            </p>
            <p>
              Эти решения позволили сосредоточить внимание на&nbsp;содержании, а&nbsp;с&nbsp;помощью «журнальной
              вёрстки» мы&nbsp;расставили акценты и&nbsp;придали сайту премиальный вид.
            </p>
          </div>
          <Quote
            name="Валерий"
            text="Всю концепцию идеально дополняют плавные анимации переходов, которые, помимо того что выглядят современно и эстетично, позволяют удерживать внимание пользователя"
          />
          <img loading="lazy" decoding="async" src={home.url} alt="Главная страница сайта Real Ships" className="w-full" />
          <div className="grid grid-cols-1 gap-12">
            <img loading="lazy" decoding="async" src={about.url} alt="Страница «Современное яхтенное производство»" className="w-full" />
            <img loading="lazy" decoding="async" src={model.url} alt="Посадочная страница модели яхты Respect Fly" className="w-full" />
            <img loading="lazy" decoding="async" src={lineup.url} alt="Модельный ряд яхт Real Ships" className="w-full" />
          </div>
        </Stage>

        {/* UI-KIT */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto space-y-16">
            <ScrollReveal direction="up">
              <h2 style={{ fontWeight: 500, fontSize: "clamp(41px, 3.6vw, 69px)", lineHeight: 1, letterSpacing: "-0.04em" }}>UI-kit</h2>
              <p className="mt-10 max-w-4xl text-black/70" style={{ fontSize: "clamp(20px, 1.4vw, 27px)", lineHeight: 1.45 }}>
                В&nbsp;остальном остались верны изначальным предложениям: использовали крупную типографику,
                широкоформатные фото- и&nbsp;видеоматериалы, простые формы и&nbsp;линии элементов дизайна. Основные
                моменты по&nbsp;стилистике отобразили в&nbsp;UI-ките.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="up">
              <img loading="lazy" decoding="async" src={uikit.url} alt="UI-kit сайта Real Ships" className="w-full" />
            </ScrollReveal>
            <ScrollReveal direction="up">
              <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                <img loading="lazy" decoding="async" src={interior.url} alt="Страница с описанием интерьера яхты" className="w-full" />
                <img loading="lazy" decoding="async" src={production.url} alt="Страница «О нашем производстве»" className="w-full" />
                <img loading="lazy" decoding="async" src={news.url} alt="Страница новостей Real Ships" className="w-full" />
                <img loading="lazy" decoding="async" src={media.url} alt="Раздел «Медиа» на сайте Real Ships" className="w-full" />
                <img loading="lazy" decoding="async" src={teamPage.url} alt="Блок о команде производства" className="w-full" />
                <img loading="lazy" decoding="async" src={contacts.url} alt="Страница контактов с формой обратной связи" className="w-full" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* DEVELOPMENT */}
        <Stage num="5" title="Разработка" bg>
          <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
            <p>
              <strong className="font-medium">Фронтенд.</strong> При разработке сайта использовали стек, подходящий
              для проекта с&nbsp;базовым наполнением, но&nbsp;нетривиальной анимацией: Vue.js, TWIG и&nbsp;Sass.
            </p>
            <p>
              <strong className="font-medium">Бэкенд.</strong> Рассматривали реализацию с&nbsp;помощью фреймворков
              Laravel&nbsp;8 и&nbsp;Yii2. Решили реализовывать на&nbsp;Yii2&nbsp;— это сократило время разработки
              из-за уже готового модуля конструктора для страницы новостей.
            </p>
          </div>
          <img loading="lazy" decoding="async" src={shipyard.url} alt="Спуск судна на воду на «Ушаковских верфях»" className="w-full" />
        </Stage>

        {/* STACK */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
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
                    <div style={{ fontWeight: 500, fontSize: "clamp(23px, 2vw, 37px)", lineHeight: 1.1, letterSpacing: "-0.03em" }}>{s.value}</div>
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
                <span className="block uppercase text-white/40 mb-10" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.2em" }}>итоги</span>
                <h2 style={{ fontSize: "clamp(49px, 4.5vw, 89px)", fontWeight: 500, lineHeight: 1, letterSpacing: "-0.04em" }}>Результаты</h2>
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
                  Делаем премиальные сайты, которые продают сложные и дорогие продукты.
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

function Stage({ num, title, bg, children }: { num: string; title: string; bg?: boolean; children: React.ReactNode }) {
  return (
    <section className={`px-8 py-40 md:px-12 md:py-64 border-t border-black/10 ${bg ? "bg-neutral-50" : ""}`}>
      <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
        <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
          <ScrollReveal direction="up">
            <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
              этап {num}
            </span>
            <h2 className="mt-8 whitespace-pre-line" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
              {title}
            </h2>
          </ScrollReveal>
        </div>
        <div className="md:col-span-8 md:pt-[36px] space-y-16">
          {Array.isArray(children)
            ? children.map((c, i) => (
                <ScrollReveal key={i} direction="up">
                  {c}
                </ScrollReveal>
              ))
            : <ScrollReveal direction="up">{children}</ScrollReveal>}
        </div>
      </div>
    </section>
  );
}

function NumberedList({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <span className="block uppercase text-black/40 mb-10" style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.2em" }}>
        {label}
      </span>
      <div className="space-y-8">
        {items.map((t, i) => (
          <div key={i} className="flex gap-8 border-t border-black/10 pt-8">
            <span className="text-black/30 tabular-nums" style={{ fontSize: "18px", fontWeight: 500, letterSpacing: "0.05em" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="text-black/80" style={{ fontSize: "clamp(19px, 1.3vw, 25px)", lineHeight: 1.4, letterSpacing: "-0.01em" }}>{t}</p>
          </div>
        ))}
      </div>
    </div>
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
