import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollAnimations";
import { TEAM } from "@/data/team";
import cover from "@/assets/media/media-1.png.asset.json";

export const Route = createFileRoute(
  "/blog/uluchshili-zakaznuyu-razrabotku-provaliv-product",
)({
  head: () => ({
    meta: [
      { title: "Провалили продукт, но улучшили заказную разработку — Медиа Студии Т" },
      {
        name: "description",
        content:
          "Как продуктовые инструменты — CustDev, unit-экономика, MVP и работа спринтами — изменили нашу заказную разработку после провала собственного таск-трекера.",
      },
      {
        property: "og:title",
        content: "Провалили продукт, но улучшили заказную разработку",
      },
      {
        property: "og:description",
        content:
          "История Крафтборда, акселератора ФРИИ и того, как продуктовое мышление сделало клиентские проекты рентабельнее.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/blog/uluchshili-zakaznuyu-razrabotku-provaliv-product" },
    ],
    links: [{ rel: "canonical", href: "/blog/uluchshili-zakaznuyu-razrabotku-provaliv-product" }],
  }),
  component: ArticlePage,
});

const AUTHOR = TEAM[4] ?? TEAM[0];
const TAGS = ["Клиентам", "Наш опыт", "Разработка"];

const IMG = (n: number) => `/blog-assets/product/p${n}.webp`;

// ————————————————————————————————————————————————————————————
// Layout primitives — same rhythm as the case pages
// ————————————————————————————————————————————————————————————

function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`w-full px-5 md:px-10 ${className}`}>
      <div className="mx-auto w-full max-w-[1650px]">
        <div className="grid w-full grid-cols-1 gap-x-16 md:grid-cols-12">
          {children}
        </div>
      </div>
    </section>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <ScrollReveal className="md:col-span-4 md:col-start-1">
      <h2
        className="text-[#0a0a0a] md:sticky md:top-[120px]"
        style={{
          fontWeight: 500,
          fontSize: "clamp(29px, 2.6vw, 45px)",
          lineHeight: 1.04,
          letterSpacing: "-0.035em",
        }}
      >
        {children}
      </h2>
    </ScrollReveal>
  );
}

function Body({ children }: { children: React.ReactNode }) {
  return (
    <ScrollReveal className="mt-8 md:col-span-8 md:col-start-5 md:mt-0">
      <div
        className="flex flex-col gap-6 text-[#1a1a1a]"
        style={{
          fontWeight: 400,
          fontSize: "clamp(18px, 1.25vw, 23px)",
          lineHeight: 1.5,
          letterSpacing: "-0.015em",
        }}
      >
        {children}
      </div>
    </ScrollReveal>
  );
}

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((t, i) => (
        <li key={i} className="flex gap-4">
          <span className="mt-[0.7em] h-[6px] w-[6px] shrink-0 rounded-full bg-[#0a0a0a]" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function Figure({ n, alt }: { n: number; alt: string }) {
  return (
    <ScrollReveal className="w-full">
      <div className="overflow-hidden rounded-[22px] bg-[#f1f3f5] md:rounded-[28px]">
        <img
          src={IMG(n)}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    </ScrollReveal>
  );
}

function Quote({ children }: { children: React.ReactNode }) {
  return (
    <ScrollReveal className="w-full">
      <figure className="rounded-[26px] bg-[#f1f3f5] p-8 md:rounded-[36px] md:p-14">
        <blockquote
          className="text-[#0a0a0a]"
          style={{
            fontWeight: 450,
            fontSize: "clamp(21px, 1.8vw, 33px)",
            lineHeight: 1.25,
            letterSpacing: "-0.03em",
          }}
        >
          {children}
        </blockquote>
        <figcaption className="mt-8 flex items-center gap-4">
          <span className="block h-14 w-14 shrink-0 overflow-hidden rounded-full ring-1 ring-black/10">
            <img
              src={AUTHOR.photo}
              alt={AUTHOR.name}
              loading="lazy"
              className="h-full w-full object-cover object-[center_18%]"
            />
          </span>
          <span className="flex flex-col leading-tight text-[#0a0a0a]">
            <span style={{ fontSize: "17px", fontWeight: 500, letterSpacing: "-0.01em" }}>
              {AUTHOR.name}
            </span>
            <span
              className="mt-1 uppercase text-black/55"
              style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.16em" }}
            >
              {AUTHOR.role}
            </span>
          </span>
        </figcaption>
      </figure>
    </ScrollReveal>
  );
}

// ————————————————————————————————————————————————————————————

function ArticlePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen w-full bg-background text-foreground">
        <div className="h-[60px] lg:h-[90px]" />

        {/* Hero */}
        <section className="w-full border-t border-foreground/15 px-5 pt-[70px] pb-[60px] md:px-10 md:pt-[110px] md:pb-[80px]">
          <div className="mx-auto w-full max-w-[1650px]">
            <ul className="mb-10 flex flex-wrap gap-3">
              {TAGS.map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-[#f1f3f5] px-5 py-2.5 text-[#0a0a0a]"
                  style={{ fontSize: "15px", fontWeight: 500, letterSpacing: "-0.01em" }}
                >
                  {t}
                </li>
              ))}
            </ul>

            <h1
              className="max-w-[22ch] text-[#0a0a0a]"
              style={{
                fontWeight: 500,
                fontSize: "clamp(39px, 5.4vw, 97px)",
                lineHeight: 0.98,
                letterSpacing: "-0.045em",
              }}
            >
              Провалили продукт, но улучшили заказную разработку
            </h1>

            <p
              className="mt-10 max-w-[52ch] text-[#1a1a1a]"
              style={{
                fontWeight: 400,
                fontSize: "clamp(19px, 1.5vw, 27px)",
                lineHeight: 1.35,
                letterSpacing: "-0.02em",
              }}
            >
              Четыре года назад, когда нам было неудобно и дорого работать
              в разных таск-трекерах — решили сделать свой собственный. Собрали
              хотелки, потребности, проанализировали конкурентов и за пару
              месяцев получили собственную бесплатную систему управления
              проектами — Крафтборд
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <span className="block h-20 w-20 shrink-0 overflow-hidden rounded-full ring-1 ring-black/10 md:h-24 md:w-24">
                <img loading="lazy" decoding="async"
                  src={AUTHOR.photo}
                  alt={AUTHOR.name}
                  className="h-full w-full object-cover object-[center_18%]"
                />
              </span>
              <span className="flex flex-col leading-tight text-[#0a0a0a]">
                <span
                  style={{ fontSize: "clamp(18px, 1.2vw, 21px)", fontWeight: 500, letterSpacing: "-0.01em" }}
                >
                  {AUTHOR.name}
                </span>
                <span
                  className="mt-1 uppercase text-black/55"
                  style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.16em" }}
                >
                  {AUTHOR.role}
                </span>
              </span>
            </div>

            <div className="mt-14 overflow-hidden rounded-[26px] bg-neutral-200 md:mt-20 md:rounded-[36px]">
              <img loading="lazy" decoding="async"
                src={cover.url}
                alt="Провалили продукт, но улучшили заказную разработку"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Intro */}
        <Section className="pb-[80px] md:pb-[120px]">
          <div className="md:col-span-7 md:col-start-6">
            <Body>
              <p>
                Четыре года назад, когда нам было неудобно и дорого работать
                в разных таск-трекерах (а перепробовали мы их много — Битрикс,
                Asana, Active Collab, Jira, Trello и т. д.), решили сделать свой
                собственный. Собрали хотелки, потребности ребят,
                проанализировали конкурентов и за пару месяцев получили
                собственную, бесплатную систему управления проектами —{" "}
                <a
                  href="https://xn--80acjvwjdnr.xn--p1ai/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-black"
                >
                  Крафтборд
                </a>
                .
              </p>
              <p>
                Постепенно наращивали функционал, прокачивали Крафтборд,
                а в начале года увидели старт Акселератора «Спринт» от ФРИИ
                и Минцифры, направленный на ускоренное развитие и продажу
                продукта. Подали заявку, прошли отбор и начали осваивать
                продуктовые инструменты.
              </p>
              <p>
                Но! Неожиданно наступило 24 февраля и всю нашу аналитику можно
                было выкинуть, потому что главные конкуренты начали уходить,
                а мы резко стали очень востребованным, импортозамещающим
                продуктом.
              </p>
              <p>
                Вернувшись на этап аналитики, при расчёте unit-экономики
                насчитали прибыли целых 175 миллионов рублей за год. Цифры
                просто ВАУ! Закончили акселератор, подали заявки на грант,
                походили по инвесторам и всё. Остановились.
              </p>
              <p>
                Ещё в рамках акселератора провели множество демо-презентаций
                продукта, собрали базу потенциальных клиентов, которые после
                обозначенной даты релиза начали просить доступ. Но технически
                система не была готова работать именно «как продукт» —
                автоматическая генерация аккаунтов, развёртывание систем в одном
                пространстве, разные базы, домены, поддомены, оплаты
                пользователей, подписки и т. д.
              </p>
              <p>
                Нужно было решить множество задач, прежде чем начать продажи.
                Ресурсов на это не было — приоритеты отдавались клиентским
                проектам. Поэтому мы просто продолжили разработку «для себя»
                и вся наша продуктовая история успешно закончилась. Но 175
                миллионов за год звучало круто, согласитесь?
              </p>
            </Body>
          </div>
        </Section>

        <Section className="pb-[80px] md:pb-[120px]">
          <div className="md:col-span-12">
            <Quote>
              Акселератор дал нам компетенции и мышление для работы
              со стартапами, продуктами. Дополнительные курсы, книги, статьи,
              эксперты, шесть месяцев работы — и я продукт-менеджер. После
              акселератора, на одном из собраний по новому большому проекту
              (агрегатор услуг), мне пришла идея — а что если… провести CustDev?
              И понеслось…
            </Quote>
          </div>
        </Section>

        <Section className="pb-[100px] md:pb-[150px]">
          <H2>Статья будет полезна, если вы</H2>
          <Body>
            <Bullets
              items={[
                "digital-агентство или IT-компания заказной разработки",
                "те, кто работает по time & material или fix price",
                "директор, руководитель, аккаунт-менеджер, sale-менеджер, ньюбиз",
                "просто любопытствуете, как провал в продукте улучшил наш бизнес",
              ]}
            />
          </Body>
        </Section>

        <Section className="pb-[100px] md:pb-[150px]">
          <H2>Какими могут стать ваши отношения?</H2>
          <Body>
            <p>
              После внедрения продуктовых инструментов мы начали замечать
              сильную разницу во взаимодействии и отношениях с клиентом.
            </p>
            <p>
              До внедрения инструментов мы работали с регулярными созвонами,
              формализованным общением и чаще всего старались «угодить»
              заказчику, ведь он же заказчик.
            </p>
            <p>
              После внедрения начали больше взаимодействовать, опрашивать,
              выяснять проблемы, обсуждать результаты, проводить ретроспективы,
              влиять на работу друг друга и работать на общий результат. Стали
              понимать, зачем клиенту те или иные решения и как они повлияют
              на бизнес.
            </p>
            <p>
              Наши отношения стали более крепкими и прочными, а вероятность
              того, что заказчик будет с нами ещё долго, — сильно повысилась.
              Получается, одним из инструментов укрепления отношений с клиентом
              является наличие продуктовых инструментов у компании и продукта
              у самого клиента.
            </p>
            <Figure n={1} alt="Отношения с клиентом до и после продуктовых инструментов" />
          </Body>
        </Section>

        <Section className="pb-[100px] md:pb-[150px]">
          <H2>Но как найти продукт в большом море лидов?</H2>
          <Body>
            <p>
              Мы проанализировали всю нашу базу входящих запросов и определили
              примерно следующие критерии продукта. У клиента, как правило, есть
              идея, как улучшить свой старый проект (или сделать новый)
              и увеличить прибыль с помощью монетизации.
            </p>
            <p className="font-medium">Чаще всего это:</p>
            <Bullets items={["сервис", "агрегатор", "интернет-магазин", "соцсеть"]} />
            <p>
              Такие серьёзные и большие проекты требуют достаточного ресурса
              у подрядчика, внимания и компетенций команды. Поэтому если
              вы думаете «О, изи, сейчас возьмём продукт и разбогатеем»,
              то скорее всего вы не на том пути. Прежде чем брать продукт,
              оцените свои силы и возможности.
            </p>
            <Figure n={2} alt="Критерии продуктового лида" />
          </Body>
        </Section>

        <Section className="pb-[100px] md:pb-[150px]">
          <div className="md:col-span-12">
            <Quote>
              Такого рода клиенты принимают решение о разработке немного дольше,
              чем остальные, много смотрят и анализируют подрядчика — это тоже
              важно учитывать. Мы проанализировали у себя: средний цикл сделки
              с такими заказчиками — 74 дня.
            </Quote>
          </div>
        </Section>

        <Section className="pb-[100px] md:pb-[150px]">
          <H2>Алгоритм работы с продуктовыми компаниями</H2>
          <Body>
            <p>Вы нашли подходящего клиента? Поздравляем! Теперь выбор за вами:</p>
            <Bullets
              items={[
                <>
                  <strong className="font-medium">Делать строго по ТЗ</strong> —
                  как заказчик хочет, и в итоге получать по договору.
                </>,
                <>
                  <strong className="font-medium">Делать для рынка</strong> —
                  понимать, какую проблему решаете, и «заморочиться» во многом.
                  При таком подходе вы будете получать не только по изначальному
                  договору, но и по большому количеству дополнительных
                  соглашений (или просто в рамках t&amp;m).
                </>,
              ]}
            />
            <p>
              Особенности этих подходов разные и отражаются в работе — всё
              зависит от структуры вашей компании.
            </p>
            <Figure n={3} alt="Алгоритм работы с продуктовыми компаниями" />
          </Body>
        </Section>

        <Section className="pb-[100px] md:pb-[150px]">
          <H2>Когда делаем строго по ТЗ</H2>
          <Body>
            <Bullets
              items={[
                "Чаще всего требования диктует заказчик, и его сложно переубедить в обратном",
                "Команда постепенно становится «руками» и всё чаще сталкивается с «давайте сделаем так, потому что так согласуют»",
                "Менеджеры стараются как можно быстрее закрыть этап или проект, чтобы быстрее получить деньги, и часто теряют в качестве",
                "Компетенции сотрудников остаются на обычном уровне, они просто расширяют портфолио",
              ]}
            />
            <Figure n={4} alt="Работа строго по ТЗ" />
          </Body>
        </Section>

        <Section className="pb-[100px] md:pb-[150px]">
          <H2>Когда делаем для рынка, ситуация другая</H2>
          <Body>
            <Bullets
              items={[
                "В начале образовываем заказчика и отстраняем от его «хотелок» — лучше донести, что сейчас он создаёт именно продукт, а не просто сайтик или агрегатор",
                "Команда понимает ценность продукта, потребности рынка и горит идеей «делаем полезное»",
                "Систему оплаты обсуждаем на этапе договора и создаём себе модель с регулярными и стабильными выплатами, что позволяет лучше управлять финпланированием",
                "Компетенции команды расширяются и растут, потому что невозможно предугадать, что хочет рынок. Сильно прокачиваем аналитику и дизайн",
              ]}
            />
            <Figure n={5} alt="Работа на рынок" />
          </Body>
        </Section>

        <Section className="pb-[100px] md:pb-[150px]">
          <H2>Квалификация лидов</H2>
          <Body>
            <p>
              Когда вы понимаете, какого типа клиенты вам подходят,
              и определились с подходом, можно начинать брать в работу лиды.
              Когда вам приходит лид, оцените его по критериям.
            </p>
            <Bullets
              items={[
                <>
                  <strong className="font-medium">Сфера продукта.</strong>{" "}
                  Оцениваем, в какой области хотят продукт. Измеряем объём
                  и потенциал рынка, оцениваем спрос.
                </>,
                <>
                  <strong className="font-medium">Ёмкость заказчика.</strong>{" "}
                  Чем занимается клиент, откуда у него деньги или инвестиции
                  на продукт, какой максимальный бюджет может позволить,
                  насколько он финансово стабилен.
                </>,
                <>
                  <strong className="font-medium">
                    Почему возникла идея создания продукта?
                  </strong>{" "}
                  Если клиент приходит с позицией «да я думаю, стрельнет» — вам
                  будет сложно найти проблему и создать ценность. А когда клиент
                  приходит с минимальной аналитикой — это уже выглядит более
                  перспективно, и где-то в этой области реально есть проблема,
                  остаётся её извлечь.
                </>,
                <>
                  <strong className="font-medium">Ёмкость рынка.</strong>{" "}
                  Достаточно первично погуглить аналогичные сервисы в вашей
                  стране и посмотреть, что выдают запросы. Если понимаем,
                  что создаём очередное приложение для доставки еды, — это
                  выглядит как слабая окупаемость и сильная конкуренция.
                </>,
              ]}
            />
            <p>
              Можно сделать простую сегментацию с помощью ABCD или цифровых
              значений и определить критерии, после которых лид берётся
              в работу.
            </p>
            <Figure n={6} alt="Квалификация лидов" />
          </Body>
        </Section>

        <Section className="pb-[100px] md:pb-[150px]">
          <H2>Что дальше?</H2>
          <Body>
            <p>
              Оценили лида, провели все свои операции по продажам и уже подписали
              договор. Теперь начинают работать менеджеры (проджект и продукт)
              и аналитики.
            </p>
            <p>
              Главная цель в начале — открыть клиенту взгляд на продукт стороны
              пользователя. Дать понимание, что такое ценность и зачем она нужна.
              Ну и донести мысль, что продажа без ценности = впаривание.
            </p>
            <p>
              Сейчас, на этом этапе, есть хорошая возможность сделать аналитику,
              выявить и извлечь проблему, создать ценность и УТП. А потом меньше
              вкладываться в рекламу и больше продавать продукт.
            </p>
          </Body>
        </Section>

        <Section className="pb-[100px] md:pb-[150px]">
          <H2>Продуктовая аналитика</H2>
          <Body>
            <p>
              Первым делом сделайте анализ и разбор ценностей конкурентов. Это
              даст вам понять, что есть на рынке, какие боли перекрывают
              конкуренты, какие ниши заняты, а в каких остались ещё проблемы.
            </p>
            <p>
              Вторым шагом начните практиковать CustDev. Возможно, для многих
              CustDev ассоциируется просто с опросом, но это целая методология
              изучения потребностей клиента за счёт глубинных интервью:
            </p>
            <Bullets
              items={[
                "проблемное интервью",
                "решенческое интервью",
                "A/B-тесты",
                "количественные интервью",
                "HADI-циклы",
              ]}
            />
            <p>
              Общего совета нет: для каждого продукта потребуется разный набор
              инструментов, исходя из входящих данных.
            </p>
            <Figure n={7} alt="Продуктовая аналитика" />
            <p>
              После того как мы определили нишу и проверили, есть потребность
              в продукте или нет, наш результат может говорить о следующем:
            </p>
            <Bullets
              items={[
                "проблемы нет, продукт не нужен — можно останавливать работу либо начинать аналитику в другой нише",
                "мы понимаем боль рынка, знаем, как её решить, и можем начинать разрабатывать продукт",
              ]}
            />
            <Figure n={8} alt="Результаты продуктовой аналитики" />
            <p>
              При подготовке к разработке не стоит впихивать весь функционал
              в первоначальную версию продукта, иначе разработка затянется
              надолго. Работайте циклично, спринтами, выделяя MVP. Чтобы
              определить функционал MVP наиболее точно, можно использовать метод
              Кано и сделать акцент на ключевом функционале, который решит
              основную проблему пользователей.
            </p>
            <p>
              После того как вы разработали MVP и посмотрели реакцию
              пользователей, запускаются следующие итерации аналитики
              и разработки. Цикл повторяется. Это всё сработает при одном
              условии — если вы реально делаете хорошо, здорово менеджерите,
              создаёте, разрабатываете, при этом не затягиваете сроки
              и стремитесь вместе с клиентом к общему результату.
            </p>
            <Figure n={9} alt="Цикл разработки продукта" />
          </Body>
        </Section>

        <Section className="pb-[100px] md:pb-[150px]">
          <H2>Что мы с вами получаем в итоге?</H2>
          <Body>
            <Bullets
              items={[
                "Клиента-партнёра, с которым вместе работаете на результат и становитесь больше партнёрами-друзьями",
                "Большой кейс, который усилит ваш имидж, команду и поможет в продвижении",
                "Перспективный бюджет, где вы можете влиять на пул работ и распределять их так, как вам удобнее",
                "Научитесь формировать команды под проект",
                "Освоите работу по спринтам",
                "Прокачку компании — компетенции специалистов вырастут, штат скорее всего вырастет в количестве, а финобороты будут гореть зелёным чаще",
              ]}
            />
            <Figure n={10} alt="Результаты внедрения продуктовых инструментов" />
          </Body>
        </Section>

        <Section className="pb-[120px] md:pb-[180px]">
          <H2>Если коротко, цикл внедрения продуктовых инструментов такой</H2>
          <Body>
            <p>
              После того как мы зафакапили продукт, начали улучшать процессы
              заказной разработки. Постепенно мы пришли к такой модели. Сейчас
              мы делаем около пяти проектов по такой модели, и по всем аспектам
              они намного успешнее, рентабельнее и привлекательнее, чем 40
              прошлых.
            </p>
            <p>
              Такой вот опыт получился у нас. Поэтому не стоит грустить по 175
              не заработанным миллионам с продукта — возможно, вы их сможете
              найти в чём-то другом.
            </p>
          </Body>
        </Section>

        {/* Back */}
        <section className="w-full border-t border-foreground/15 px-5 py-[80px] md:px-10 md:py-[120px]">
          <div className="mx-auto flex w-full max-w-[1500px] justify-start">
            <Link
              to="/blog"
              className="group inline-flex items-center gap-5 rounded-full border border-black/25 py-4 pl-8 pr-4 text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white md:py-5 md:pl-10 md:pr-5"
            >
              <span
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(19px, 1.35vw, 23px)",
                  letterSpacing: "-0.01em",
                }}
              >
                Все статьи
              </span>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#0a0a0a] text-white transition-colors group-hover:bg-white group-hover:text-[#0a0a0a] md:h-14 md:w-14">
                <ArrowLeft className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.75} />
              </span>
            </Link>
          </div>
        </section>
      </main>

      {/* Close */}
      <div className="lv-media-close fixed right-6 top-[100px] z-[40] md:right-12 md:top-[120px]">
        <Link
          to="/blog"
          aria-label="Закрыть статью"
          className="group relative grid h-16 w-16 place-items-center rounded-full border border-black/10 bg-black text-white shadow-lg transition-all hover:scale-105 md:h-20 md:w-20"
        >
          <div className="absolute inset-0 scale-0 rounded-full bg-white transition-transform duration-300 group-hover:scale-100" />
          <X className="relative z-10 h-8 w-8 transition-colors duration-300 group-hover:text-black" strokeWidth={1.5} />
        </Link>
      </div>

      <Footer />
    </>
  );
}
