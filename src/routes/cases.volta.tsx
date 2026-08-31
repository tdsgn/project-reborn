import { byName, captionRole } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight, CheckCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollAnimations";
import shot1 from "@/assets/cases/volta/shot-1.png.asset.json";
import shot2 from "@/assets/cases/volta/shot-2.png.asset.json";
import shot3 from "@/assets/cases/volta/shot-3.png.asset.json";
import shot4 from "@/assets/cases/volta/shot-4.png.asset.json";
import shot7 from "@/assets/cases/volta/shot-7.png.asset.json";
import shot8 from "@/assets/cases/volta/shot-8.png.asset.json";
import shot9 from "@/assets/cases/volta/shot-9.png.asset.json";
import shot10 from "@/assets/cases/volta/shot-10.png.asset.json";
import shot12 from "@/assets/cases/volta/shot-12.png.asset.json";
import shot13 from "@/assets/cases/volta/shot-13.png.asset.json";
import shot14 from "@/assets/cases/volta/shot-14.png.asset.json";
import shot15 from "@/assets/cases/volta/shot-15.png.asset.json";
import shot30 from "@/assets/cases/volta/shot-30.png.asset.json";

export const Route = createFileRoute("/cases/volta")({
  head: () => ({
    meta: [
      { title: "Volta Yachts — сайт производителя электрояхт · Кейс Студии Т" },
      {
        name: "description",
        content:
          "Как продать яхту за 5 000 000 € с помощью сайта: mobile first, прототипирование, дизайн-концепция «свет и лёгкость», разработка MVP, мультиязычность на Google API Translate.",
      },
      { property: "og:title", content: "Volta Yachts — сайт производителя электрояхт" },
      {
        property: "og:description",
        content:
          "Кейс Студии Т для первой в Европе морской компании, специализирующейся на гибридных, электрических и солнечных лодках.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cases/volta" },
    ],
    links: [{ rel: "canonical", href: "/cases/volta" }],
  }),
  component: VoltaCase,
});

const TAGS = ["Аналитика", "Прототипирование", "Дизайн-проектирование", "Разработка MVP", "Анимация", "Тестирование"];

const DECOMPOSITION = [
  "Удерживать пользователя на сайте за счёт дизайна и высокой скорости загрузки",
  "Лучше квалифицировать пользователей: отсечь ненужные обращения к менеджерам и продвинуть потенциальных клиентов по воронке продаж",
  "Усилить позиции сайта по SEO",
  "Сделать продуманную мультиязычность",
  "С помощью сайта расширить сеть партнёров",
  "Привлекать производителей сопутствующих товаров «электрического для моря» и новых региональных партнёров",
  "Расширять линейку новых производителей",
];

const MOBILE_FIRST = [
  "Повышение позиции в результатах поиска Google",
  "Быстрая загрузка страниц при низкой скорости подключения",
  "Удобный интерфейс для навигации в мобильном экране",
];

const FRONTEND = [
  "Начали с мобильной версии, которую сделали достаточно быстро",
  "Затем адаптировали для больших экранов",
  "Когда свёрстали весь сайт, начали встречаться с дизайнерами, сверять видение, вносить корректировки в вёрстку",
  "Дизайнеры подбирали референсы анимаций очень тщательно, чтобы украсить всю идею",
  "Разработчики делали анимацию, снова встречались, отсматривали, корректировали",
];

const RESULTS = [
  "Современный сайт с продуманной навигацией и анимацией, который удерживает пользователя и работает быстро даже на медленном европейском интернете",
  "Mobile first: макеты и вёрстка начинались с мобильной версии, что усилило позиции в поиске Google",
  "Административная система на Metronic, переведённая на нужные языки, — контентом управляют администраторы из разных стран",
  "Автоматическая мультиязычность на Google API Translate: сайт заговорил на языке испанской аудитории",
  "Корректная работа во всех браузерах и на всех актуальных устройствах Apple после длительного цикла тестирования",
];

function VoltaCase() {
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
            <span className="text-2xl md:text-3xl font-medium tracking-tight uppercase">Volta</span>
            <div className="h-12 w-px bg-black/10 hidden md:block" />
            <span className="hidden md:block text-black/40 uppercase" style={{ fontSize: "13px", letterSpacing: "0.2em" }}>
              Сайты и сервисы / Электрояхты
            </span>
          </div>

          <div className="lv-case-team flex items-center gap-6 md:gap-12">
            <div className="flex items-start -space-x-8 md:-space-x-12">
              {["Валерий", "Евгения", "Ольга", "Александр"].map((name, idx) => (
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
            <h1 className="text-black" style={{ fontWeight: 500, fontSize: "clamp(45px, 8vw, 169px)", lineHeight: 0.88, letterSpacing: "-0.06em" }}>
              Как продать яхту<br />за 5 000 000 €<br />с помощью сайта?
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
                  href="https://voltayachts.com/"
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
                  Этот вопрос мы&nbsp;часто обсуждали с&nbsp;командой на&nbsp;этапе аналитики и&nbsp;дизайна.
                  Потом переводили стоимость в&nbsp;рубли и&nbsp;задавали этот вопрос ещё раз. Volta&nbsp;— первая
                  морская компания в&nbsp;Европе, специализирующаяся на&nbsp;гибридных, электрических и&nbsp;солнечных
                  лодках. Цель компании&nbsp;— сделать катание на&nbsp;лодках чище и&nbsp;экологичнее.
                </p>
                <div className="mt-24 grid grid-cols-2 gap-16 md:gap-24 border-t border-black/10 pt-20">
                  {[
                    { v: "25", l: "моделей лодок" },
                    { v: "3", l: "офиса в Испании и Португалии" },
                    { v: "5 000 000 €", l: "стоимость флагманской яхты" },
                    { v: "Mobile", l: "first — подход к разработке" },
                  ].map((s, i) => (
                    <div key={i} className="flex flex-col gap-3">
                      <div style={{ fontWeight: 500, fontSize: "clamp(35px, 4.4vw, 85px)", lineHeight: 1, letterSpacing: "-0.04em" }}>{s.v}</div>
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
                mp4={CASE_MEDIA.volta.mp4}
                webm={CASE_MEDIA.volta.webm}
                poster={CASE_MEDIA.volta.poster}
                className="h-full w-full object-contain"
              />
            </div>
          </ScrollReveal>
        </section>

        {/* STAGE 1 */}
        <Stage num="1" title={"Входящие данные\nи аналитика"} bg>
          <Quote
            name="Евгения"
            text="Первое, что мы увидели — фотографии от клиента. Посмотрели их с командой и поймали волну вдохновения: красивые лодки, шикарные виды, всё сочно, стильно и со вкусом. Сразу захотелось сделать красиво, очень"
          />
          <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
            <p>
              <strong className="font-medium">Цель проекта.</strong> Заменить старый сайт на&nbsp;новый. Нужен больший
              контроль над сайтом и&nbsp;его управлением, более современный интерфейс и&nbsp;рост лояльности
              за&nbsp;счёт дизайна.
            </p>
            <p>
              <strong className="font-medium">Декомпозиция.</strong> Провели несколько интервью и&nbsp;брифингов
              с&nbsp;заказчиком. Итоговую задачу разделили на&nbsp;несколько фундаментальных составляющих.
            </p>
          </div>
          <NumberedList label="Составляющие задачи" items={DECOMPOSITION} />
          <div className="space-y-10">
            <p className="text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
              Собрали данные с&nbsp;Google Analytics текущих сайтов, проанализировали ЦА, с&nbsp;каких устройств
              и&nbsp;какое количество пользователей заходит, и&nbsp;пришли к&nbsp;решению разрабатывать сайт
              по&nbsp;<strong className="font-medium">mobile first</strong>.
            </p>
            <NumberedList label="Преимущества mobile first" items={MOBILE_FIRST} />
          </div>
          <Quote
            name="Мария"
            text="Технически система не сложная, но большой акцент нужно было сделать на анимации, продумать навигацию, доступность и поработать с интерфейсом административной системы, чтобы администраторы могли легко редактировать контент"
          />
        </Stage>

        {/* STAGE 2 */}
        <Stage num="2" title="Прототипирование">
          <p className="text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
            На&nbsp;этапе прототипирования определяли расположение контента на&nbsp;страницах, необходимые акценты
            и&nbsp;наполнение. В&nbsp;процессе работы периодически созванивались с&nbsp;заказчиком, обсуждали
            прототипы, вносили изменения, опирались на&nbsp;аналитику и&nbsp;user experience. В&nbsp;итоге пришли
            к&nbsp;единому видению всех страниц.
          </p>
          <img loading="lazy" decoding="async" src={shot4.url} alt="Мобильные прототипы сайта Volta" className="w-full" />
          <ClientQuote
            name="Анатолий Балашов"
            role="Заказчик"
            text="Да, в целом концептуально всё ок. Если понимать, что это функциональный, не детальный макет, то всё хорошо. Можем двигаться дальше"
          />
        </Stage>

        {/* STAGE 3 */}
        <Stage num="3" title={"Дизайн-проектирование"} bg>
          <p className="text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
            Этап дизайна начали с&nbsp;анализа конкурентов и&nbsp;сайтов, на&nbsp;которые ориентируется наш клиент
            в&nbsp;плане дизайна. Составили style-board и&nbsp;определили дизайн-концепцию сайта.
          </p>
          <Quote
            name="Ольга"
            text="Основа концепции — свет, лёгкость и красочные фото. Предполагается использовать сдержанную цветовую палитру, нестандартное расположение тематических блоков, стильные декоративные элементы — графику, навигацию, контрастные шрифтовые сочетания"
          />
          <img loading="lazy" decoding="async" src={shot10.url} alt="Стайлборд и дизайн-концепция сайта Volta" className="w-full" />
          <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
            <p>
              <strong className="font-medium">Mobile first.</strong> Так как работали по&nbsp;mobile first, вначале
              разрабатывали макеты для мобильной версии. Пробовали разные решения, концепции, шрифты, обсуждали
              макеты с&nbsp;заказчиком.
            </p>
            <p>
              <strong className="font-medium">Адаптивная версия.</strong> Адаптивные макеты начали разрабатывать
              с&nbsp;разрешения 1920×1080. Целью было сфокусировать пользователя на&nbsp;товаре, но&nbsp;на&nbsp;более
              больших разрешениях. Остановились на&nbsp;простом и&nbsp;быстром отображении всех моделей лодок
              в&nbsp;рамках одной карточки.
            </p>
          </div>
          <img loading="lazy" decoding="async" src={shot7.url} alt="Мобильные макеты сайта Volta" className="w-full" />
          <p className="text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
            Собираем последний фидбэк, выбираем итоговый вариант и&nbsp;доделываем мелочи. Транслируем идею
            на&nbsp;фирменный стиль, собираем всё в&nbsp;гайдлайн.
          </p>
          <img loading="lazy" decoding="async" src={shot8.url} alt="Каталог лодок в десктопной версии сайта Volta" className="w-full" />
          <p className="text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
            Простые слайдеры мобильной версии превратились в&nbsp;слайдеры с&nbsp;двумя фото, описанием,
            переключением по&nbsp;табам и&nbsp;плавным переключением. Десктопная версия стала воздушной, просторной
            и&nbsp;лёгкой&nbsp;— старались передать морской вайб: свобода, лёгкость, приятный ветерок.
          </p>
          <img loading="lazy" decoding="async" src={shot9.url} alt="Слайдеры интерьеров в десктопной версии сайта Volta" className="w-full" />
        </Stage>

        {/* STAGE 4 */}
        <Stage num="4" title={"Разработка\nминимальной версии"}>
          <NumberedList label="Frontend" items={FRONTEND} />
          <img loading="lazy" decoding="async" src={shot30.url} alt="Мобильные экраны сайта Volta" className="w-full" />
          <p className="text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
            <strong className="font-medium">Backend.</strong> Сделали админ-систему на&nbsp;Metronic. Пришлось
            перевести все компоненты и&nbsp;всю систему на&nbsp;другие языки, чтобы все администраторы могли
            управлять сайтом. При начале интеграции с&nbsp;фронтом запутались в&nbsp;данных, пришлось корректировать
            этап фронтенда. Спустя 100500 правок получили красивую dev-версию.
          </p>
          <img loading="lazy" decoding="async" src={shot12.url} alt="Формы обратной связи и карточки лодок Volta" className="w-full" />
          <img loading="lazy" decoding="async" src={shot13.url} alt="Стек проекта Volta: PHP 7, PostgreSQL, Yii framework" className="w-full" />
        </Stage>

        {/* STAGE 5 */}
        <Stage num="5" title="Тестирование" bg>
          <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
            <p>
              На&nbsp;этапе фронтенда тестирование делали по&nbsp;pixel perfect. Особое внимание&nbsp;— обтравленные
              лодки: проверяли как можно больше ситуаций, в&nbsp;которых можно получить некорректное отображение
              изображения. Для слайдеров качество отображения было на&nbsp;первом месте: анимация, работа
              на&nbsp;десктопе и&nbsp;на&nbsp;мобильном.
            </p>
            <p>
              Учитывали особенность европейского интернета с&nbsp;небольшой скоростью: оптимизировали вес
              изображений, сделали максимально быструю загрузку и&nbsp;прогрузку страницы, чтобы с&nbsp;любого
              устройства эта красота открывалась корректно.
            </p>
            <p>
              На&nbsp;разных браузерах и&nbsp;версиях из-за большого количества анимации начали ловить много багов,
              исправлять, снова ловить&nbsp;— и&nbsp;так по&nbsp;кругу. Итог: длительное тестирование,
              но&nbsp;корректная работа в&nbsp;каждом браузере.
            </p>
            <p>
              <strong className="font-medium">Кроссплатформенность.</strong> Исходя из&nbsp;метрики и&nbsp;аналитики
              ЦА&nbsp;— большой акцент на&nbsp;устройствах Apple. Проводили тестирование на&nbsp;всех последних
              версиях. Перед релизом сайта вышло обновление iOS, с&nbsp;которым тоже пришлось поработать.
            </p>
          </div>
          <img loading="lazy" decoding="async" src={shot1.url} alt="Главная страница сайта Volta" className="w-full" />
          <img loading="lazy" decoding="async" src={shot2.url} alt="Каталог моделей Greenline на сайте Volta" className="w-full" />
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <img loading="lazy" decoding="async" src={shot3.url} alt="Фотография яхты Volta с высоты" className="w-full" />
            <img loading="lazy" decoding="async" src={shot15.url} alt="Яхта Volta в открытом море" className="w-full" />
          </div>
          <img loading="lazy" decoding="async" src={shot14.url} alt="Страница «Why Volta» с ключевыми цифрами компании" className="w-full" />
        </Stage>

        {/* MULTILANG */}
        <Stage num="6" title="Мультиязычность">
          <Quote
            name="Александр"
            text="Запустились, сайт в продакшне. А как же испанская аудитория? Сайт доступен только на английском языке. Решаем сделать акцент на мультиязычности и по готовности сразу выкатить в продакшн. Большое количество контента долго переводить вручную, поэтому остановились на Google API Translate"
          />
          <p className="text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45 }}>
            Подключились к&nbsp;API, настроили автоматический перевод, израсходовали все бесплатные символы
            для&nbsp;тестирования. Взяли пакет на&nbsp;несколько месяцев вперёд, тщательно протестировали
            на&nbsp;разных языках и&nbsp;поехали в&nbsp;продакшн.
          </p>
        </Stage>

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
                  Делаем международные сайты с продуманной мультиязычностью и аккуратной анимацией.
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

function ClientQuote({ name, role, text }: { name: string; role: string; text: string }) {
  return (
    <div className="w-full max-w-[720px] lg:max-w-[1000px] bg-neutral-50 p-12 rounded-[40px] border border-black/5">
      <p className="text-xl md:text-2xl font-light italic text-black/80 leading-snug">«{text}»</p>
      <div className="mt-6 flex flex-col">
        <span className="font-bold text-lg uppercase tracking-wider">{name}</span>
        <span className="text-black/40 text-sm uppercase tracking-widest">{role}</span>
      </div>
    </div>
  );
}
