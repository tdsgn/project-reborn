import { TEAM, byName } from "@/data/team";
import ceoPhoto from "@/assets/ceo-penkov.jpg.asset.json";
import anastasiaPhoto from "@/assets/anastasia-penkova.jpg.asset.json";
import media1 from "@/assets/media/media-1.png.asset.json";
import media2 from "@/assets/media/media-2.png.asset.json";
import media3 from "@/assets/media/media-3.png.asset.json";
import media4 from "@/assets/media/media-4.png.asset.json";
import media5 from "@/assets/media/media-5.png.asset.json";
import media6 from "@/assets/media/media-6.png.asset.json";
import media7 from "@/assets/media/media-7.png.asset.json";
import media8 from "@/assets/media/media-8.png.asset.json";
import media9 from "@/assets/media/media-9.png.asset.json";
import media10 from "@/assets/media/media-10.png.asset.json";
import media11 from "@/assets/media/media-11.png.asset.json";
import media12 from "@/assets/media/media-12.png.asset.json";
import media13 from "@/assets/media/media-13.png.asset.json";
import media14 from "@/assets/media/media-14.png.asset.json";
import media15 from "@/assets/media/media-15.png.asset.json";
import media16 from "@/assets/media/media-16.png.asset.json";
import media17 from "@/assets/media/media-17.png.asset.json";
import media18 from "@/assets/media/media-18.png.asset.json";
import media19 from "@/assets/media/media-19.png.asset.json";

export type Author = { name: string; role: string; avatar: string };

export const AUTHORS: Author[] = TEAM.slice(0, 7).map((m) => ({
  name: m.name,
  role: m.role,
  avatar: m.photo,
}));

const A_VALERIY: Author = { name: "Валерий", role: "Основатель", avatar: ceoPhoto.url };
const A_ANASTASIA: Author = {
  name: "Анастасия",
  role: "Директор Студии",
  avatar: anastasiaPhoto.url,
};
const fromTeam = (name: string): Author => {
  const m = byName(name);
  return { name: m.name, role: m.role, avatar: m.photo };
};
const A_ALINA: Author = fromTeam("Алина");
const A_DMITRY: Author = fromTeam("Дмитрий");
const A_KARINA: Author = fromTeam("Карина");

export const EXTRA_AUTHORS_COUNT = 23 - AUTHORS.length;

export const CATEGORIES = [
  "Все",
  "Клиентам",
  "Заметки",
  "Упоминания в СМИ",
  "Наш опыт",
  "Жизнь Студии",
  "Соцсети",
  "Разработка",
  "Дизайн",
  "Одной ногой в диджитал",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Post = {
  title: string;
  excerpt: string;
  image: string;
  tags: Category[];
  date: string;
  author: Author;
  href: string;
  /** When set, the article lives on this site at /blog/<slug>. */
  slug?: string;
};

export const POSTS: Post[] = [
  {
    title: "Провалили продукт, но улучшили заказную разработку",
    excerpt:
      "Четыре года назад решили сделать свой таск-трекер. Собрали хотелки, проанализировали конкурентов и получили Крафтборд — бесплатную систему управления.",
    image: media1.url,
    tags: ["Клиентам", "Наш опыт", "Разработка"],
    date: "4 октября 2022",
    author: AUTHORS[4],
    href: "https://tdsgn.ru/blog/uluchshili-zakaznuyu-razrabotku-provaliv-product",
    slug: "uluchshili-zakaznuyu-razrabotku-provaliv-product",
  },
  {
    title: "Дима Чеклов — интервью с основателем programmatic-платформы Hybrid",
    excerpt:
      "Обсудили, что такое программатик, что такое Гибрид сегодня, комфортно ли вести бизнес в России и их зарубежные офисы, рентабельность, m&a сделки и планы.",
    image: media2.url,
    tags: ["Одной ногой в диджитал"],
    date: "13 мая 2022",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/programmatic-platform-hybrid-tambov",
    slug: "programmatic-platform-hybrid-tambov",
  },
  {
    title: "В гостях у видеопродакшна Digital Lab",
    excerpt:
      "Ребята начинали с видеопродакшна, а сейчас Digital Lab объединяет веб- и мобильную разработку, видеопродакшн, CGI и рекламное агентство.",
    image: media3.url,
    tags: ["Одной ногой в диджитал"],
    date: "26 апреля 2022",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/digital-lab-interview-videoproduction",
    slug: "digital-lab-interview-videoproduction",
  },
  {
    title: "Налоговые льготы 2022 и меры поддержки ИТ-компаний",
    excerpt:
      "Наше руководство участвует во встречах с Минцифры по мерам поддержки отрасли. Делимся результатами, мерами и обсуждениями министерства.",
    image: media4.url,
    tags: ["Наш опыт", "Заметки", "Клиентам"],
    date: "18 марта 2022",
    author: A_ALINA,
    href: "https://tdsgn.ru/blog/nalogovie-lgoti-i-it-podderzhka",
    slug: "nalogovie-lgoti-i-it-podderzhka",
  },
  {
    title: "Наше digital-агентство вошло в топ-20 SMM-компаний страны",
    excerpt:
      "Рейтинг учитывает клиентов SMM-агентства, количество крупнейших клиентов страны, выручку по услугам соцсетей и среднее время работы с одним заказчиком.",
    image: media5.url,
    tags: ["Упоминания в СМИ", "Клиентам"],
    date: "26 января 2022",
    author: A_ANASTASIA,
    href: "https://tdsgn.ru/blog/studia-t-v-top20-smm-agentstv-rossii",
    slug: "studia-t-v-top20-smm-agentstv-rossii",
  },
  {
    title: "В гостях у Студии Олега Чулакова",
    excerpt:
      "Взяли интервью у основателя Студии. Обсудили страхи предпринимательства, удачные и неудачные решения, путь от фриланса до компании, спорт и увлечения.",
    image: media6.url,
    tags: ["Одной ногой в диджитал"],
    date: "2 января 2022",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/studia-olega-chulakova-interview",
    slug: "studia-olega-chulakova-interview",
  },
  {
    title: "Заглянули в гости к Skillbox — интервью с Сергеем Попковым",
    excerpt:
      "Сооснователь Skillbox и творческий руководитель AIC. За два часа обсудили историю, фриланс, страхи первого дела, первые большие деньги и Porsche.",
    image: media7.url,
    tags: ["Одной ногой в диджитал"],
    date: "12 декабря 2021",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/skillbox-aic-dizainer-1-v-rossii-sergey-popkov",
    slug: "skillbox-aic-dizainer-1-v-rossii-sergey-popkov",
  },
  {
    title:
      "Шагнули одной ногой в гости к разработчикам цифровых экосистем — Heads and Hands",
    excerpt: "",
    image: media8.url,
    tags: ["Одной ногой в диджитал"],
    date: "2021",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/mobilnie-razrabotchiki-heads-and-hands-interview/",
    slug: "mobilnie-razrabotchiki-heads-and-hands-interview",
  },
  {
    title: "В чём разница между UX и UI",
    excerpt: "",
    image: media9.url,
    tags: ["Заметки", "Дизайн"],
    date: "2021",
    author: A_DMITRY,
    href: "https://tdsgn.ru/blog/v-chem-raznitsa-mezhdu-ux-i-ui/",
    slug: "v-chem-raznitsa-mezhdu-ux-i-ui",
  },
  {
    title: "Что такое performance-маркетинг. Наша статья в журнале «theMOCT»",
    excerpt: "",
    image: media10.url,
    tags: ["Упоминания в СМИ", "Клиентам"],
    date: "2021",
    author: AUTHORS[1],
    href: "https://tdsgn.ru/blog/neskolko-keysov-po-kontekstnoy-reklame/",
    slug: "neskolko-keysov-po-kontekstnoy-reklame",
  },
  {
    title: "Одной ногой в гостях у агентства цифровых коммуникаций Molinos",
    excerpt: "",
    image: media11.url,
    tags: ["Одной ногой в диджитал"],
    date: "2021",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/v-gostyah-u-agentstva-cifrovyh-kommunikacij-molinos/",
    slug: "v-gostyah-u-agentstva-cifrovyh-kommunikacij-molinos",
  },
  {
    title:
      "Рассказываем зачем брендам работать с блогерами и про наш видеопродакшн",
    excerpt: "",
    image: media12.url,
    tags: ["Клиентам", "Соцсети"],
    date: "2021",
    author: A_ANASTASIA,
    href: "https://tdsgn.ru/blog/rasskazyvaem-zachem-brendam-rabotat-s-blogerami-i-pro-nash-videoprodakshn/",
    slug: "rasskazyvaem-zachem-brendam-rabotat-s-blogerami-i-pro-nash-videoprodakshn",
  },
  {
    title: "Какую профессию выбрать разработчику: backend или frontend?",
    excerpt: "",
    image: media13.url,
    tags: ["Заметки", "Разработка"],
    date: "2021",
    author: A_KARINA,
    href: "https://tdsgn.ru/blog/kakuyu-professiyu-vybrat-razrabotchiku-backend-ili-frontend/",
    slug: "kakuyu-professiyu-vybrat-razrabotchiku-backend-ili-frontend",
  },
  {
    title: "Честность — важнее навыков! Интервью нашего директора для журнала",
    excerpt: "",
    image: media14.url,
    tags: ["Упоминания в СМИ"],
    date: "2021",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/intervyu-nashego-direktora-dlya-zhurnala/",
    slug: "intervyu-nashego-direktora-dlya-zhurnala",
  },
  {
    title: "Зачем команде проджект-менеджер и какими качествами должен обладать?",
    excerpt: "",
    image: media15.url,
    tags: ["Заметки"],
    date: "2 сентября 2021",
    author: A_ANASTASIA,
    href: "https://tdsgn.ru/blog/zachem-komande-prodzhekt-menedzher-i-kakimi-kachestvami-dolzhen-obladat/",
    slug: "zachem-komande-prodzhekt-menedzher-i-kakimi-kachestvami-dolzhen-obladat",
  },
  {
    title: "Одной ногой в гостях у мобильных разработчиков Лайвтайпинг",
    excerpt: "",
    image: media16.url,
    tags: ["Одной ногой в диджитал"],
    date: "2021",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/v-gostyah-u-mobilnyh-razrabotchikov-livetyping/",
    slug: "v-gostyah-u-mobilnyh-razrabotchikov-livetyping",
  },
  {
    title: "«ВКонтакте»: как оформить сообщество и увеличить число подписчиков",
    excerpt: "",
    image: media17.url,
    tags: ["Соцсети", "Клиентам"],
    date: "2021",
    author: A_DMITRY,
    href: "https://tdsgn.ru/blog/vkontakte-kak-oformit-soobshchestvo-i-uvelichit-chislo-podpischikov/",
    slug: "vkontakte-kak-oformit-soobshchestvo-i-uvelichit-chislo-podpischikov",
  },
  {
    title: "Ютуб-блог, как один из способов PR digital-агентства",
    excerpt: "",
    image: media18.url,
    tags: ["Наш опыт", "Жизнь Студии"],
    date: "2021",
    author: AUTHORS[4],
    href: "https://tdsgn.ru/blog/youtube-blog-kak-odin-iz-sposobov-pr-digital-agentstva/",
    slug: "youtube-blog-kak-odin-iz-sposobov-pr-digital-agentstva",
  },
  {
    title: "Никита Михеенков, Nimax: стратегия, PR и аналитика",
    excerpt: "",
    image: media19.url,
    tags: ["Одной ногой в диджитал"],
    date: "2021",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/nikita-miheenkov-nimax-strategiya-pr-i-analitika/",
    slug: "nikita-miheenkov-nimax-strategiya-pr-i-analitika",
  },
  {
    title: "Почему важна визуальная составляющая вашего аккаунта в соцсетях?",
    excerpt: "",
    image: "",
    tags: ["Соцсети", "Клиентам"],
    date: "4 июня 2021",
    author: A_ANASTASIA,
    href: "https://tdsgn.ru/blog/pochemu-vazhna_vizualnaya-sostavlyayushchaya-vashego-akkaunta-v-socsetyah",
    slug: "pochemu-vazhna_vizualnaya-sostavlyayushchaya-vashego-akkaunta-v-socsetyah",
  },
  {
    title: "В гостях у Московского агентства iBrush. Интервью с директором",
    excerpt: "",
    image: "",
    tags: ["Одной ногой в диджитал"],
    date: "21 мая 2021",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/v-gostyah-u-moskovskogo-agentstva-ibrush",
    slug: "v-gostyah-u-moskovskogo-agentstva-ibrush",
  },
  {
    title: "Реклама на интернет-площадках и её особенности",
    excerpt: "",
    image: "",
    tags: ["Клиентам", "Наш опыт"],
    date: "5 мая 2021",
    author: A_ANASTASIA,
    href: "https://tdsgn.ru/blog/reklama-na-internet-ploshchadkah-i-eyo-osobennosti",
    slug: "reklama-na-internet-ploshchadkah-i-eyo-osobennosti",
  },
  {
    title: "SMM: инструкция по применению соцсетей",
    excerpt: "",
    image: "",
    tags: ["Соцсети", "Клиентам"],
    date: "16 апреля 2021",
    author: A_ANASTASIA,
    href: "https://tdsgn.ru/blog/smm-instrukciya-po-primeneniyu-socsetej",
    slug: "smm-instrukciya-po-primeneniyu-socsetej",
  },
  {
    title: "Самое награждаемое агентство России Red Collar",
    excerpt: "",
    image: "",
    tags: ["Одной ногой в диджитал"],
    date: "14 декабря 2020",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/samoe-nagrazhdaemoe-agentstvo-rossii-red-collar",
    slug: "samoe-nagrazhdaemoe-agentstvo-rossii-red-collar",
  },
  {
    title: "Новый выпуск одной ногой в диджитал: scrum-студия Сибирикс",
    excerpt: "",
    image: "",
    tags: ["Одной ногой в диджитал"],
    date: "21 сентября 2020",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/odnoj-nogoj-v-didzhital-scrum-studiya-sibirix",
    slug: "odnoj-nogoj-v-didzhital-scrum-studiya-sibirix",
  },
  {
    title: "Одной ногой в студии дизайна Чипса и на конференции Чипец",
    excerpt: "",
    image: "",
    tags: ["Одной ногой в диджитал"],
    date: "24 апреля 2020",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/odnoj-nogoj-v-studii-dizajna-chipsa-i-na-konferencii-chipec",
    slug: "odnoj-nogoj-v-studii-dizajna-chipsa-i-na-konferencii-chipec",
  },
  {
    title: "Впервые в SMM-агентстве. Тренды в соцсетях в 2020 году",
    excerpt: "",
    image: "",
    tags: ["Одной ногой в диджитал"],
    date: "20 января 2020",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/vpervye-v-smm-agentstve-trendy-v-socsetyah-v-2020-godu",
    slug: "vpervye-v-smm-agentstve-trendy-v-socsetyah-v-2020-godu",
  },
  {
    title: "Wow — агентство digital-маркетинга из Новосибирска",
    excerpt: "",
    image: "",
    tags: ["Одной ногой в диджитал"],
    date: "7 ноября 2019",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/wow-agentstvo-digital-marketinga-iz-novosibirska",
    slug: "wow-agentstvo-digital-marketinga-iz-novosibirska",
  },
  {
    title: "Новый выпуск: одной ногой у мобильных разработчиков Finch",
    excerpt: "",
    image: "",
    tags: ["Одной ногой в диджитал"],
    date: "9 сентября 2019",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/novyj-vypusk-odnoj-nogoj-u-mobilnyh-razrabotchikov-finch",
    slug: "novyj-vypusk-odnoj-nogoj-u-mobilnyh-razrabotchikov-finch",
  },
  {
    title: "Один из крупнейших продакшнов — AGIMA. Интервью с ребятами",
    excerpt: "",
    image: "",
    tags: ["Одной ногой в диджитал"],
    date: "27 июля 2019",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/odin-iz-krupnejshih-prodakshnov-agima-intervyu-s-rebyatami",
    slug: "odin-iz-krupnejshih-prodakshnov-agima-intervyu-s-rebyatami",
  },
  {
    title: "Первый выпуск «Одной ногой в диджитал»: CreativePeople",
    excerpt: "",
    image: "",
    tags: ["Одной ногой в диджитал"],
    date: "17 июня 2019",
    author: A_VALERIY,
    href: "https://tdsgn.ru/blog/pervyj-vypusk-odnoj-nogoj-v-didzhital-creativepeople",
    slug: "pervyj-vypusk-odnoj-nogoj-v-didzhital-creativepeople",
  },
  {
    title: "Инструмент: InVision как альтернатива Adobe XD, Sketch и Figma",
    excerpt: "",
    image: "",
    tags: ["Дизайн", "Наш опыт"],
    date: "20 июня 2018",
    author: A_DMITRY,
    href: "https://tdsgn.ru/blog/instrument-invision-kak-alternativa-adobe-xd-sketch-i-figma",
    slug: "instrument-invision-kak-alternativa-adobe-xd-sketch-i-figma",
  },
  {
    title: "17 полезных библиотек и инструментов для фронтенда в 2018 году",
    excerpt: "",
    image: "",
    tags: ["Разработка", "Наш опыт"],
    date: "19 апреля 2018",
    author: A_KARINA,
    href: "https://tdsgn.ru/blog/17-poleznyh-bibliotek-i-instrumentov-dlya-frontenda-v-2018-godu",
    slug: "17-poleznyh-bibliotek-i-instrumentov-dlya-frontenda-v-2018-godu",
  },
  {
    title: "Взаимодействие UI-дизайнера и Frontend-разработчика",
    excerpt: "",
    image: "",
    tags: ["Дизайн", "Разработка"],
    date: "9 апреля 2018",
    author: A_DMITRY,
    href: "https://tdsgn.ru/blog/vzaimodejstvie-ui-dizajnera-i-frontend-razrabotchika",
    slug: "vzaimodejstvie-ui-dizajnera-i-frontend-razrabotchika",
  },
];

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);
