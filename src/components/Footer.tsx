import { useState } from "react";
import { Instagram, Facebook, Send, MessageCircle } from "lucide-react";

/**
 * Floating footer — mirrors silent-house.com/about:
 * page background is dark, the footer sits as a white card
 * with padding around it so it "floats" above the page.
 */

const discover = [
  { label: "О нас", href: "/about" },
  { label: "Кейсы", href: "/cases" },
  // { label: "Услуги", href: "/#services" }, // temporarily hidden until services pages are ready
  { label: "Награды", href: "/awards" },
  { label: "Медиа", href: "/blog" },
  { label: "Контакты", href: "/contacts" },
];

const servicesLinks = [
  { label: "Сайты и сервисы", href: "/#services" },
  { label: "Техническая поддержка", href: "/#services" },
  { label: "Мобильные приложения", href: "/#services" },
  { label: "Дизайн поддержка", href: "/#services" },
  { label: "Разработка на Tilda", href: "/#services" },
  { label: "Срочные проекты с ИИ", href: "/#services" },
];

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/tdsgn/", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/tdsgnstudio/", Icon: Facebook },
  { label: "Telegram", href: "https://t.me/tdsgn", Icon: Send },
  { label: "WhatsApp", href: "https://wa.me/79539154455", Icon: MessageCircle },
];

const contacts = [
  { label: "Telegram", value: "@tdsgn", href: "https://t.me/tdsgn", Icon: Send },
  { label: "WhatsApp", value: "+7 953 915-44-55", href: "https://wa.me/79539154455", Icon: MessageCircle },
];

const EMAIL = "mail@tdsgn.ru";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* no-op */
    }
  };

  return (
    // Outer wrapper — dark page background so the white footer card "floats"
    // Outer wrapper — colourful aurora gradient behind the floating white footer card
    <div className="relative w-full overflow-hidden">
      {/* Aurora blob background — soft yellow → orange → magenta → periwinkle */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 70% at 12% 18%, #f6e27a 0%, rgba(246,226,122,0) 60%)," +
            "radial-gradient(55% 65% at 48% 30%, #f6a03a 0%, rgba(246,160,58,0) 62%)," +
            "radial-gradient(45% 60% at 72% 42%, #ef4a55 0%, rgba(239,74,85,0) 65%)," +
            "radial-gradient(55% 70% at 96% 55%, #b7c4e8 0%, rgba(183,196,232,0) 70%)," +
            "linear-gradient(180deg, #f3ecd8 0%, #efe6d4 100%)",
          filter: "saturate(1.05)",
        }}
      />
      <div className="w-full px-[32px] pb-[32px] pt-[40vh] md:px-[40px] md:pb-[40px] md:pt-[40vh]">
        <footer className="relative w-full overflow-hidden bg-white text-[#0a0a0a]">


          <div className="mx-auto w-full px-8 pb-10 pt-16 md:px-14 md:pb-14 md:pt-24">
          {/* 1) Contacts on the left, CTA on the right */}
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <div className="flex flex-col items-start">
              {/* Big email */}
              <a
                href={`mailto:${EMAIL}`}
                className="underline decoration-[1.5px] underline-offset-[8px] transition-opacity hover:opacity-70"
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(37px, 4.4vw, 73px)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.04em",
                }}
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copy}
                className="mt-4 hidden items-center gap-2 text-black/50 transition-colors hover:text-[#0a0a0a] md:inline-flex"
                style={{
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {copied ? "Email скопирован" : "Скопировать email"}
              </button>

              {/* Messenger buttons — thinner + longer, nav-flip style (same label on hover) */}
              <div className="mt-10 flex flex-nowrap items-center gap-3 md:gap-4">
                {contacts.map(({ label, value, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${label} ${value}`}
                    className="lv-contact-pill group/more relative inline-flex items-center gap-8 overflow-hidden rounded-full border border-black/25 py-2 pl-10 pr-2 text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white md:py-2.5 md:pl-14 md:pr-2.5"
                  >
                    <span
                      className="relative block overflow-hidden"
                      style={{
                        fontWeight: 500,
                        fontSize: "clamp(17px, 1.1vw, 19px)",
                        lineHeight: 1.1,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      <span className="block transition-transform duration-500 group-hover/more:-translate-y-full">
                        {label}
                      </span>
                      <span className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover/more:translate-y-0">
                        {label}
                      </span>
                    </span>
                    <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0a0a0a] text-white transition-colors group-hover/more:bg-white group-hover/more:text-[#0a0a0a] md:h-10 md:w-10">
                      <Icon className="h-4 w-4 md:h-[18px] md:w-[18px]" strokeWidth={1.75} />
                    </span>
                  </a>
                ))}
              </div>
            </div>


            <p
              className="text-black/40 md:text-right"
              style={{
                fontWeight: 500,
                fontSize: "clamp(33px, 3.4vw, 61px)",
                lineHeight: 1.02,
                letterSpacing: "-0.035em",
              }}
            >
              Готовы обсудить
              <br />
              ваш проект?
            </p>
          </div>

          {/* 2) Vertical space */}
          <div className="h-16 md:h-56" />

          {/* 3) Big social icons on the left, link columns on the right */}
          <div className="grid gap-12 md:grid-cols-[1.1fr_1fr_1fr] md:gap-12">
            {/* Big social icons */}
            <div className="flex flex-col md:items-start">
              <p
                className="mb-4 text-black/40"
                style={{
                  fontSize: "14px",
                  fontWeight: 500,
                  letterSpacing: "-0.01em",
                }}
              >
                Соцсети
              </p>
              <ul className="flex flex-nowrap items-center gap-2.5 md:gap-3 md:justify-start">
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="grid h-12 w-12 place-items-center rounded-full border border-[#0a0a0a] bg-[#0a0a0a] text-white transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-105 hover:bg-transparent hover:text-[#0a0a0a] hover:shadow-[0_14px_34px_rgba(0,0,0,0.18)] md:h-20 md:w-20"
                    >
                      <Icon className="h-5 w-5 md:h-8 md:w-8" strokeWidth={1.5} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:text-right">
              <p
                className="mb-4 text-black/40"
                style={{
                  fontSize: "14px",
                  fontWeight: 500,
                  letterSpacing: "-0.01em",
                }}
              >
                Навигация
              </p>
              <ul className="space-y-2.5">
                {discover.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="nav-flip"
                      style={{
                        fontSize: "clamp(21px, 1.5vw, 25px)",
                        fontWeight: 500,
                        letterSpacing: "-0.015em",
                      }}
                    >
                      <span className="nav-flip__inner">
                        <span className="nav-flip__text">{l.label}</span>
                        <span className="nav-flip__text nav-flip__text--hover" aria-hidden="true">
                          {l.label}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hidden md:block md:text-right">
              <p
                className="mb-4 text-black/40"
                style={{
                  fontSize: "14px",
                  fontWeight: 500,
                  letterSpacing: "-0.01em",
                }}
              >
                Услуги
              </p>
              <ul className="space-y-2.5">
                {servicesLinks.map((l) => (
                  <li
                    key={l.label}
                    className="cursor-default"
                    style={{
                      fontSize: "clamp(21px, 1.5vw, 25px)",
                      fontWeight: 500,
                      letterSpacing: "-0.015em",
                    }}
                  >
                    {l.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Divider */}
          <hr className="mt-12 border-t border-black/15 md:mt-16" />

          {/* 4) Baseline */}
          <div
            className="lv-footer-baseline mt-6 flex flex-col gap-3 text-black/50 md:flex-row md:items-center md:justify-between"
            style={{
              fontSize: "13px",
              fontWeight: 500,
              letterSpacing: "-0.01em",
            }}
          >
            <p>2026 © ООО «Студия Т» &middot; ИНН: 7000020610</p>
            <div className="flex items-center gap-6">
              <a
                href="https://tdsgn.ru/presentation.pdf"
                target="_blank"
                rel="noreferrer"
                className="nav-flip"
              >
                <span className="nav-flip__inner">
                  <span className="nav-flip__text">Скачать презентацию</span>
                  <span className="nav-flip__text nav-flip__text--hover" aria-hidden="true">
                    Скачать презентацию
                  </span>
                </span>
              </a>
              <a
                href="https://tdsgn.ru/vacancy"
                target="_blank"
                rel="noreferrer"
                className="nav-flip"
              >
                <span className="nav-flip__inner">
                  <span className="nav-flip__text">Вакансии</span>
                  <span className="nav-flip__text nav-flip__text--hover" aria-hidden="true">
                    Вакансии
                  </span>
                </span>
              </a>
            </div>
          </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
