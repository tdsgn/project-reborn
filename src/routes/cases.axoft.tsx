import { byName, captionRole } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import { CoverVideo } from "@/components/CoverVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowUpRight, CheckCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollAnimations";
import home from "@/assets/cases/axoft/home.png.asset.json";
import homeOld from "@/assets/cases/axoft/home-old.png.asset.json";
import mobile from "@/assets/cases/axoft/mobile.png.asset.json";
import about from "@/assets/cases/axoft/about.png.asset.json";
import vendor from "@/assets/cases/axoft/vendor.png.asset.json";
import press from "@/assets/cases/axoft/press.png.asset.json";
import protoMain from "@/assets/cases/axoft/proto-main.png.asset.json";
import protoCases from "@/assets/cases/axoft/proto-cases.png.asset.json";
import protoMedia from "@/assets/cases/axoft/proto-media.png.asset.json";
import protoContacts from "@/assets/cases/axoft/proto-contacts.png.asset.json";

export const Route = createFileRoute("/cases/axoft")({
  head: () => ({
    meta: [
      { title: "Axoft Global — сайт, контент-платформа и личный кабинет с SSO · Кейс Студии Т" },
      {
        name: "description",
        content:
          "Новый сайт IT-дистрибутора Axoft: контент-платформа, конструктор страниц, личные кабинеты партнёров и вендоров, единая точка входа SSO, интеграции с CRM, 1С, Microsoft Dynamics и DaData. Laravel, Docker.",
      },
      { property: "og:title", content: "Axoft Global — платформа для партнёров, вендоров и клиентов" },
      {
        property: "og:description",
        content:
          "Кейс Студии Т: сайт и личный кабинет IT-дистрибутора с автоматизацией работы четырёх аудиторий, SSO, календарём мероприятий и интеграциями с CRM и 1С.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cases/axoft" },
    ],
    links: [{ rel: "canonical", href: "/cases/axoft" }],
  }),
  component: AxoftCase,
});

const TAGS = [
  "SSO",
  "Интеграция с CRM",
  "Личные кабинеты",
  "Календарь",
  "Docker",
  "Laravel",
  "Интеграция с DaData",
  "Конструктор страниц",
  "ИБ",
  "Интеграция с 1С",
  "Экспорт",
  "Интеграция с Microsoft Dynamics",
];

const AUDIENCES = [
  {
    t: "Партнёры",
    d: "Реселлеры и интеграторы: заявки на проекты, регистрация сделок, доступ к прайсам, маркетинговым материалам и обучающим программам вендоров",
  },
  {
    t: "Вендоры",
    d: "Производители ПО: страницы решений, пресс-релизы, акции и мероприятия, которые публикуются без участия разработчиков",
  },
  {
    t: "Клиенты",
    d: "Заказчики, которые ищут решение под задачу: подбор по практикам и отраслям, кейсы внедрений, заявка на консультацию",
  },
  {
    t: "Сотрудники",
    d: "Внутренние регламенты, документы на подпись, календарь событий и единая авторизация во все сервисы компании",
  },
];

const TASKS = [
  "Собрать разрозненные сайты, лендинги и внутренние сервисы в единую платформу под одним брендом",
  "Дать маркетингу возможность собирать страницы и лендинги самостоятельно, без релизов",
  "Автоматизировать регистрацию сделок и заявок партнёров вместо переписки в почте",
  "Оцифровать подачу и подписание документов между Axoft, вендорами и партнёрами",
  "Сделать календарь мероприятий с записью, напоминаниями и выгрузкой участников",
  "Свести авторизацию всех сервисов к единой точке входа — SSO",
  "Подтянуть данные компаний по ИНН автоматически, без ручного ввода реквизитов",
  "Обеспечить требования ИБ: роли, права, журналирование действий, защищённый контур",
];

const PLATFORM = [
  {
    t: "Конструктор страниц",
    d: "Блочный редактор: контент-менеджер собирает страницу вендора, практики или акции из готовых секций и публикует за минуты",
  },
  {
    t: "Медиацентр и пресс-центр",
    d: "Новости, пресс-релизы, СМИ о нас, блог и кейсы — с фильтрами по категориям, отраслям и типу клиента",
  },
  {
    t: "Каталог решений",
    d: "Более 1500 производителей в портфеле: карточки вендоров, решения, практики, сервисы, связанные между собой",
  },
  {
    t: "Календарь мероприятий",
    d: "Список и календарная сетка, архив, запись на онлайн-семинары, синхронизация с внутренним календарём компании",
  },
];

const LK = [
  "Регистрация сделок и заявок с прозрачным статусом обработки",
  "Документы на подпись: загрузка, согласование, история версий",
  "Личные данные компании подтягиваются из DaData по ИНН",
  "Роли и права: партнёр, вендор, сотрудник видят разные разделы одного кабинета",
  "Экспорт заявок, участников мероприятий и отчётов в XLSX",
  "Уведомления по e-mail и в кабинете о каждом шаге сделки",
];

const INTEGRATIONS = [
  { t: "CRM", d: "Двусторонний обмен: заявки и регистрации сделок падают в CRM, статусы возвращаются в кабинет" },
  { t: "Microsoft Dynamics", d: "Синхронизация контрагентов, сделок и активностей менеджеров" },
  { t: "1С", d: "Реквизиты, договоры и документооборот по контрагентам" },
  { t: "DaData", d: "Автозаполнение реквизитов компании по ИНН и подсказки адресов" },
  { t: "Внутренний портал", d: "Регламенты, документы и события компании доступны сотрудникам через тот же аккаунт" },
  { t: "Календари", d: "Мероприятия и записи участников синхронизируются с рабочими календарями" },
];

const STACK = [
  { title: "Backend", value: "Laravel, PHP, PostgreSQL" },
  { title: "Frontend", value: "Vue.js, TWIG, Sass" },
  { title: "Инфраструктура", value: "Docker-контейнеры, автодеплой" },
  { title: "Безопасность", value: "SSO, ролевая модель, журналирование" },
];

const RESULTS = [
  "Единая платформа вместо набора несвязанных сайтов и сервисов — один бренд, одна логика, один аккаунт",
  "SSO: пользователь заходит один раз и попадает во все сервисы Axoft со своими правами",
  "Маркетинг публикует страницы, акции и мероприятия сам — без задач на разработку",
  "Регистрация сделок, подписание документов и запись на события работают в кабинете, а не в почте",
  "Данные не дублируются: CRM, Microsoft Dynamics, 1С и DaData связаны с платформой",
  "Релизы в Docker-контейнерах: обновления без простоя и предсказуемые окружения",
];

function AxoftCase() {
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
            <span className="text-2xl md:text-3xl font-medium tracking-tight uppercase">Axoft Global</span>
            <div className="h-12 w-px bg-black/10 hidden md:block" />
            <span className="hidden md:block text-black/40 uppercase" style={{ fontSize: "13px", letterSpacing: "0.2em" }}>
              Сайты и сервисы / IT-дистрибуция
            </span>
          </div>

          <div className="lv-case-team flex items-center gap-6 md:gap-12">
            <div className="flex items-start -space-x-8 md:-space-x-12">
              {["Евгения", "Ольга", "Дмитрий", "Илья"].map((name, idx) => (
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
              style={{ fontWeight: 500, fontSize: "clamp(57px, 10vw, 201px)", lineHeight: 0.85, letterSpacing: "-0.06em" }}
            >
              Одна платформа<br />на четыре аудитории
            </h1>

            <div className="mt-20 grid grid-cols-1 gap-20 border-t border-black/10 pt-20 md:grid-cols-12 md:gap-32">
              <div className="md:col-span-4">
                <span className="block text-black/40 uppercase mb-4" style={{ fontSize: "16px", letterSpacing: "0.15em" }}>
                  Технологии и услуги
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
                <a
                  href="https://axoftglobal.ru/"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative mt-10 inline-flex items-center gap-6 overflow-hidden rounded-full border border-black/25 py-5 pl-10 pr-4 text-white bg-black transition-colors hover:border-black hover:bg-white hover:text-black"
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
                    <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:translate-x-[200%] group-hover:-translate-y-[200%]" strokeWidth={1.75} />
                    <ArrowUpRight className="absolute h-6 w-6 -translate-x-[200%] translate-y-[200%] transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" strokeWidth={1.75} />
                  </span>
                </a>
              </div>

              <div className="md:col-span-8">
                <p
                  className="text-black/80 font-normal"
                  style={{ fontSize: "clamp(25px, 2.5vw, 43px)", lineHeight: 1.25, letterSpacing: "-0.03em" }}
                >
                  Axoft&nbsp;— глобальный сервисный IT-дистрибутор на&nbsp;территории России и&nbsp;ВЕЦА.
                  Мы&nbsp;сделали новый сайт компании, контент-платформу и&nbsp;личный кабинет с&nbsp;автоматизацией
                  взаимодействия сразу нескольких аудиторий&nbsp;— партнёров, вендоров, клиентов и&nbsp;сотрудников.
                  Упростили работу с&nbsp;вендорами и&nbsp;партнёрами, оцифровали подачу и&nbsp;подпись документов,
                  запись на&nbsp;мероприятия и&nbsp;внутренние регламенты.
                </p>
                <div className="mt-24 grid grid-cols-2 gap-16 md:gap-24 border-t border-black/10 pt-20">
                  {[
                    { v: "4", l: "целевые аудитории в одном кабинете" },
                    { v: "6", l: "внешних систем в интеграциях" },
                    { v: "1500+", l: "производителей в каталоге" },
                    { v: "1", l: "точка входа — SSO" },
                  ].map((s, i) => (
                    <div key={i} className="flex flex-col gap-3">
                      <div style={{ fontWeight: 500, fontSize: "clamp(49px, 5.5vw, 111px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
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
                mp4={CASE_MEDIA.axoft.mp4}
                webm={CASE_MEDIA.axoft.webm}
                poster={CASE_MEDIA.axoft.poster}
                className="h-full w-full object-contain"
              />
            </div>
          </ScrollReveal>
        </section>

        {/* TASKS */}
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
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    Дистрибутор живёт на&nbsp;стыке интересов: вендору нужна витрина и&nbsp;поток заявок, партнёру&nbsp;—
                    быстрые ответы и&nbsp;прозрачные условия, клиенту&nbsp;— понятное решение под задачу, сотруднику&nbsp;—
                    регламенты и&nbsp;документы под рукой. Всё это раньше жило в&nbsp;почте, файлах и&nbsp;нескольких
                    несвязанных сайтах.
                  </p>
                  <p>
                    Нам нужно было собрать это в&nbsp;один продукт: публичную часть, которой управляет маркетинг,
                    и&nbsp;закрытый контур с&nbsp;личными кабинетами и&nbsp;единой авторизацией.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up">
                <div>
                  <span className="block uppercase text-black/40 mb-10" style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.2em" }}>
                    Поставленные задачи
                  </span>
                  <div className="space-y-8">
                    {TASKS.map((t, i) => (
                      <div key={i} className="flex gap-8 border-t border-black/10 pt-8">
                        <span className="text-black/30 tabular-nums" style={{ fontSize: "18px", fontWeight: 500, letterSpacing: "0.05em" }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="text-black/80" style={{ fontSize: "clamp(19px, 1.3vw, 25px)", lineHeight: 1.4, letterSpacing: "-0.01em" }}>
                          {t}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up">
                <Quote
                  name="Евгения"
                  text="Первое, что мы сделали — развели четыре аудитории по сценариям. Дальше стало понятно, что это не сайт с личным кабинетом, а платформа с публичной витриной"
                />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* AUDIENCES */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 2
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Четыре аудитории
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px]">
              <ScrollReveal direction="up">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                  {AUDIENCES.map((a, i) => (
                    <div key={i} className="border-t border-black/10 pt-8">
                      <div style={{ fontWeight: 500, fontSize: "clamp(25px, 2vw, 37px)", lineHeight: 1.1, letterSpacing: "-0.03em" }}>
                        {a.t}
                      </div>
                      <p className="mt-5 text-black/70" style={{ fontSize: "clamp(19px, 1.3vw, 23px)", lineHeight: 1.5 }}>
                        {a.d}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* PROTOTYPES */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 3
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Структура<br />и прототипы
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <p className="text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  Прототипировали каждый тип страницы отдельно: главная с&nbsp;баннерами вендоров и&nbsp;акциями, кейсы
                  с&nbsp;фильтрами по&nbsp;категориям, отраслям и&nbsp;типу клиента, медиацентр, контакты
                  с&nbsp;региональными офисами. Уже на&nbsp;прототипах закладывали блочную логику&nbsp;— чтобы каждую
                  страницу потом можно было собрать в&nbsp;конструкторе.
                </p>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <img loading="lazy" decoding="async" src={protoMain.url} alt="Прототип главной страницы Axoft" className="w-full" />
                  <img loading="lazy" decoding="async" src={protoCases.url} alt="Прототип раздела кейсов с фильтрами" className="w-full" />
                  <img loading="lazy" decoding="async" src={protoMedia.url} alt="Прототип раздела СМИ о нас" className="w-full" />
                  <img loading="lazy" decoding="async" src={protoContacts.url} alt="Прототип страницы контактов" className="w-full" />
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <Quote
                  name="Дмитрий"
                  text="Прототип для такого проекта — это не схема экрана, а описание правил: какие блоки существуют, как они сочетаются и что произойдёт, если контент-менеджер соберёт их в другом порядке"
                />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* DESIGN */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 4
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Дизайн<br />и интерфейс
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <p className="text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  Спокойная светлая система, фирменный акцентный цвет и&nbsp;плотная сетка карточек: на&nbsp;главной
                  одновременно живут промо вендора, акции, мероприятия и&nbsp;быстрый доступ к&nbsp;практикам&nbsp;—
                  ИБ, DevOps, импортозамещение, оптимизация IT. Левое вертикальное меню практик держит навигацию
                  на&nbsp;виду и&nbsp;не&nbsp;конкурирует с&nbsp;контентом.
                </p>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <img loading="lazy" decoding="async" src={homeOld.url} alt="Главная страница Axoft — первая версия дизайна" className="w-full" />
              </ScrollReveal>
              <ScrollReveal direction="up">
                <img loading="lazy" decoding="async" src={home.url} alt="Главная страница Axoft — итоговый дизайн" className="w-full" />
              </ScrollReveal>
              <ScrollReveal direction="up">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_2fr] items-start">
                  <img loading="lazy" decoding="async" src={mobile.url} alt="Адаптивная версия сайта Axoft" className="w-full" />
                  <img loading="lazy" decoding="async" src={vendor.url} alt="Страница вендора SolarWinds на сайте Axoft" className="w-full" />
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <Quote
                  name="Ольга"
                  text="У дистрибутора на одной странице встречаются логотипы десятков брендов. Задача дизайна была не перекричать их, а собрать в аккуратную сетку, где каждый вендор выглядит уместно"
                />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* CONTENT PLATFORM */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 5
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Контент-платформа
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                  {PLATFORM.map((p, i) => (
                    <div key={i} className="border-t border-black/10 pt-8">
                      <span className="block text-black/30 tabular-nums mb-4" style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "0.05em" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div style={{ fontWeight: 500, fontSize: "clamp(23px, 1.8vw, 33px)", lineHeight: 1.1, letterSpacing: "-0.03em" }}>
                        {p.t}
                      </div>
                      <p className="mt-4 text-black/70" style={{ fontSize: "clamp(19px, 1.3vw, 23px)", lineHeight: 1.5 }}>
                        {p.d}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <img loading="lazy" decoding="async" src={press.url} alt="Пресс-центр Axoft: пресс-релизы и маркетинговые материалы" className="w-full" />
              </ScrollReveal>
              <ScrollReveal direction="up">
                <img loading="lazy" decoding="async" src={about.url} alt="Страница о компании Axoft: команда, география и корпоративная жизнь" className="w-full" />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* LK & SSO */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 6
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Личный кабинет<br />и SSO
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px] space-y-16">
              <ScrollReveal direction="up">
                <div className="space-y-12 text-black/80" style={{ fontSize: "clamp(21px, 1.6vw, 29px)", lineHeight: 1.45, letterSpacing: "-0.01em" }}>
                  <p>
                    В&nbsp;основе закрытого контура&nbsp;— собственная система хранения пользователей с&nbsp;единой точкой
                    входа для всех сервисов клиента. Один аккаунт открывает сайт, кабинет, B2B-платформу
                    и&nbsp;внутренний портал: права определяются ролью, а&nbsp;не&nbsp;тем, на&nbsp;каком домене
                    находится пользователь.
                  </p>
                  <p>
                    Отдельно проработали требования ИБ: разграничение доступа, журналирование действий, контроль сессий
                    и&nbsp;политики паролей.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <div className="space-y-8">
                  {LK.map((t, i) => (
                    <div key={i} className="flex gap-8 border-t border-black/10 pt-8">
                      <span className="text-black/30 tabular-nums" style={{ fontSize: "18px", fontWeight: 500, letterSpacing: "0.05em" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-black/80" style={{ fontSize: "clamp(19px, 1.3vw, 25px)", lineHeight: 1.4, letterSpacing: "-0.01em" }}>
                        {t}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up">
                <Quote
                  name="Илья"
                  text="SSO снял главную боль: раньше у партнёра было три логина в три сервиса и ни один не знал о другом. Теперь это один пользователь с одной ролевой моделью"
                />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* INTEGRATIONS */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10">
          <div className="w-full md:w-[80%] mx-auto grid grid-cols-1 gap-24 md:grid-cols-12 items-start">
            <div className="md:col-span-4 sticky top-[120px] self-start z-[20]">
              <ScrollReveal direction="up">
                <span className="block uppercase text-black/40" style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.2em" }}>
                  этап 7
                </span>
                <h2 className="mt-8" style={{ fontWeight: 500, fontSize: "clamp(45px, 4vw, 73px)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Интеграции
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-8 md:pt-[36px]">
              <ScrollReveal direction="up">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                  {INTEGRATIONS.map((s, i) => (
                    <div key={i} className="border-t border-black/10 pt-8">
                      <div style={{ fontWeight: 500, fontSize: "clamp(23px, 1.8vw, 33px)", lineHeight: 1.1, letterSpacing: "-0.03em" }}>
                        {s.t}
                      </div>
                      <p className="mt-4 text-black/70" style={{ fontSize: "clamp(19px, 1.3vw, 23px)", lineHeight: 1.5 }}>
                        {s.d}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* STACK */}
        <section className="px-8 py-40 md:px-12 md:py-64 border-t border-black/10 bg-neutral-50">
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
                    <div style={{ fontWeight: 500, fontSize: "clamp(23px, 2vw, 37px)", lineHeight: 1.1, letterSpacing: "-0.03em" }}>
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
                  Результаты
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
                  Делаем платформы, в которых сходятся публичный сайт, личные кабинеты и внутренние системы компании.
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

function Quote({ name, text }: { name: string; role?: string; text: string }) {
  const role = captionRole(byName(name).role);
  return (
    <div className="flex w-full max-w-[720px] lg:max-w-[1000px] flex-col md:flex-row gap-12 items-start bg-white p-12 rounded-[40px] border border-black/5">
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
