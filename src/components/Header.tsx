import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Instagram, Facebook, Send, MessageCircle } from "lucide-react";
import { markHydrated } from "@/lib/hydration";
import { Logo } from "./Logo";


const OVERLAY_SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/tdsgn/", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/tdsgnstudio/", Icon: Facebook },
  { label: "Telegram", href: "https://t.me/tdsgn", Icon: Send },
  { label: "WhatsApp", href: "https://wa.me/79539154455", Icon: MessageCircle },
];

// Header layout matches user's screenshot & parametr.space:
// [logo]        [center nav]        [Контакты]   [burger]
const NAV = [
  { label: "О нас", href: "/about" },
  { label: "Кейсы", href: "/cases" },
  // { label: "Услуги", href: "#services" }, // temporarily hidden until services pages are ready
  { label: "Награды", href: "/awards" },
  { label: "Медиа", href: "/blog" },
];

const SERVICES_SUBNAV = [
  { label: "Сайты и сервисы", href: "#services" },
  { label: "Техническая поддержка", href: "#services" },
  { label: "Мобильные приложения", href: "#services" },
  { label: "Дизайн поддержка", href: "#services" },
  { label: "Разработка на Tilda", href: "#services" },
  { label: "Срочные проекты с ИИ", href: "#services" },
];

// Overlay nav — parametr-style, only Услуги is expandable
type OverlayItem = {
  label: string;
  href: string;
  subnav?: { items: { label: string; href: string }[]; allLabel: string; allHref: string };
};
const OVERLAY_NAV: OverlayItem[] = [
  { label: "О нас", href: "/about" },
  { label: "Кейсы", href: "/cases" },
  // Temporarily hidden — restore when services pages exist
  // {
  //   label: "Услуги",
  //   href: "#services",
  //   subnav: { items: SERVICES_SUBNAV, allLabel: "Все услуги", allHref: "#services" },
  // },
  { label: "Награды", href: "/awards" },
  { label: "Медиа", href: "/blog" },

  { label: "Контакты", href: "/contacts" },
];

// Map header labels to their canonical routes for active-state detection
const ROUTE_BY_LABEL: Record<string, string> = {
  Контакты: "/contacts",
  Кейсы: "/cases",
  Награды: "/awards",
  "О нас": "/about",
  "Медиа": "/blog",
};

export function Header() {
  const [open, setOpen] = useState(false);
  const [openSubnav, setOpenSubnav] = useState<string | null>(null);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const servicesTriggerRef = useRef<HTMLDivElement>(null);
  const [servicesLeft, setServicesLeft] = useState<number | null>(null);

  useEffect(() => {
    const update = () => {
      const el = servicesTriggerRef.current;
      if (!el) return;
      setServicesLeft(el.getBoundingClientRect().left);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const desktopNavTextStyle = {
    fontSize: "22px",
    fontWeight: 400,
    letterSpacing: "-0.02em",
  } as const;

  useEffect(() => {
    if (!open) setOpenSubnav(null);
  }, [open]);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const transparentMode = false;

  const isActive = (label: string) => {
    const route = ROUTE_BY_LABEL[label];
    return route ? pathname === route : false;
  };

  const linkColor = (label: string) =>
    isActive(label) ? "text-[#9ca8ae]" : transparentMode ? "text-white" : "text-foreground";


  // Header lives inside every page subtree, so its mount effect is a reliable
  // "this route has finished hydrating" signal for root-level DOM effects.
  useEffect(() => {
    markHydrated();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        data-transparent={transparentMode ? "true" : "false"}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          transparentMode
            ? "text-white"
            : "border-b border-border bg-background/95 backdrop-blur"
        }`}
      >
        {/* Mobile / tablet layout */}
        <div className="flex h-[60px] items-center justify-between gap-6 px-5 lg:hidden">
          <a href="/" aria-label="Студия Т — на главную" className="group/logo inline-block w-fit shrink-0">
            <Logo className="h-8 w-auto" />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Меню"
            aria-expanded={open}
            className="parametr-burger"
            data-open={open}
          >
            <span className="parametr-burger__icon" aria-hidden="true">
              <span className="parametr-burger__stack parametr-burger__stack--primary" />
              <span className="parametr-burger__stack parametr-burger__stack--hover" />
            </span>
          </button>
        </div>

        {/* Desktop layout — mirrors the hero 12-col grid so nav aligns with the headline column */}
        <div className="relative hidden h-[90px] items-center px-10 lg:block">
          <div className="grid h-full grid-cols-12 items-center gap-16">
            <div className="col-span-5 flex items-center">
              <a href="/" aria-label="Студия Т — на главную" className="group/logo inline-block w-fit">
                <Logo className="h-10 w-auto" />
              </a>
            </div>
            <nav className="col-span-7 flex items-center gap-8 xl:gap-10">
              {NAV.map((item) => {
                if (item.label === "Услуги") {
                  return (
                    <div
                      key={item.href}
                      ref={servicesTriggerRef}
                      className="relative flex h-[90px] items-center"
                      onMouseEnter={() => setDesktopServicesOpen(true)}
                    >


                      <a
                        href={item.href}
                        className={`parametr-header-trigger ${desktopServicesOpen ? "is-selected" : ""} ${linkColor(item.label)}`}
                        style={desktopNavTextStyle}
                      >
                        <span className="parametr-clone">
                          <span className="parametr-clone__content">
                            <span className="parametr-clone__text">{item.label}</span>
                            <span className="parametr-clone__text parametr-clone__text--hover" aria-hidden="true">
                              {item.label}
                            </span>
                            <span
                              aria-hidden="true"
                              className="parametr-clone__icon"
                              style={{ transform: desktopServicesOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                            >
                              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M1 1.5l5 5 5-5" />
                              </svg>
                            </span>
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-0 right-0 h-px bg-foreground"
                          style={{
                            bottom: "-31px",
                            opacity: desktopServicesOpen ? 1 : 0,
                            transition: "opacity 400ms cubic-bezier(0.55,0,0.1,1)",
                          }}
                        />
                      </a>
                    </div>
                  );
                }


                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setDesktopServicesOpen(false)}
                    className={`nav-flip ${linkColor(item.label)}`}
                    style={desktopNavTextStyle}
                  >
                    <span className="nav-flip__inner">
                      <span className="nav-flip__text">{item.label}</span>
                      <span className="nav-flip__text nav-flip__text--hover" aria-hidden="true">
                        {item.label}
                      </span>
                    </span>
                  </a>
                );
              })}
            </nav>

          </div>

          {/* Absolute right cluster — Контакты + бургер */}
          <div className="absolute right-10 top-1/2 flex -translate-y-1/2 items-center gap-8">
            <a
              href="/contacts"
              onMouseEnter={() => setDesktopServicesOpen(false)}
              className={`nav-flip ${linkColor("Контакты")}`}
              style={{ ...desktopNavTextStyle, marginTop: "-1px" }}

            >
              <span className="nav-flip__inner">
                <span className="nav-flip__text">Контакты</span>
                <span className="nav-flip__text nav-flip__text--hover" aria-hidden="true">
                  Контакты
                </span>
              </span>
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Меню"
              aria-expanded={open}
              className="parametr-burger"
              data-open={open}
            >
              <span className="parametr-burger__icon" aria-hidden="true">
                <span className="parametr-burger__stack parametr-burger__stack--primary" />
                <span className="parametr-burger__stack parametr-burger__stack--hover" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Desktop services mega-dropdown — parametr-style full-width panel with dark backdrop */}
      <div
        className="fixed inset-0 z-30 hidden lg:block overflow-hidden"
        style={{
          pointerEvents: desktopServicesOpen ? "auto" : "none",
        }}
        onMouseLeave={() => setDesktopServicesOpen(false)}
      >
        <div
          aria-hidden="true"
          className="parametr-dropdown-backdrop absolute inset-0"
          style={{
            opacity: desktopServicesOpen ? 1 : 0,
            transition: "opacity 750ms cubic-bezier(0.55,0,0.1,1)",
          }}
          onMouseEnter={() => setDesktopServicesOpen(false)}
        />
        <div
          className="absolute inset-x-0 top-0 overflow-hidden"
          style={{
            transform: desktopServicesOpen ? "translateY(0)" : "translateY(-101%)",
            transition: "transform 750ms cubic-bezier(0.55,0,0.1,1)",
          }}
        >
          <div
            className="bg-background"
            style={{
              transform: desktopServicesOpen ? "translateY(0)" : "translateY(101%)",
              transition: "transform 750ms cubic-bezier(0.55,0,0.1,1)",
            }}
          >
            <div
              className="parametr-dropdown-content"
              style={{
                opacity: desktopServicesOpen ? 1 : 0,
                transition: "opacity 750ms cubic-bezier(0.55,0,0.1,1)",
                transitionDelay: desktopServicesOpen ? "150ms" : "0ms",
              }}
            >
              <div
                className="parametr-dropdown-column"
                style={servicesLeft != null ? { marginLeft: `${servicesLeft}px`, width: "auto" } : undefined}
              >

                <ul className="parametr-dropdown-list">
                {SERVICES_SUBNAV.map((sub, si) => (
                  <li key={sub.label} className="parametr-dropdown-item">
                    <a
                      href={sub.href}
                      onClick={() => setDesktopServicesOpen(false)}
                      className="parametr-dropdown-link parametr-clone"
                    >
                      <span className="parametr-clone__content">

                        <span className="parametr-clone__text">{sub.label}</span>
                        <span className="parametr-clone__text parametr-clone__text--hover" aria-hidden="true">
                          {sub.label}
                        </span>
                      </span>
                    </a>

                  </li>
                ))}

                </ul>


              </div>
            </div>
          </div>
        </div>
      </div>





      {/* Backdrop — darkens the whole viewport including the header */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden={!open}
        className={`fixed inset-0 z-50 bg-neutral-900/85 ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        style={{ transition: "opacity 400ms ease", opacity: open ? 1 : 0 }}
      />

      {/* Right-side sliding panel — parametr-style */}
      <aside
        role="dialog"
        aria-label="Навигация"
        aria-hidden={!open}
        className={`lv-overlay fixed inset-y-0 right-0 z-[60] flex w-full max-w-[460px] flex-col bg-background ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        style={{
          transition: "transform 650ms cubic-bezier(0.22,1,0.36,1)",
          transform: open ? "translateX(0)" : "translateX(100%)",
        }}
      >
        {/* Close (X) circle — sits on the left edge, half outside the panel */}
        <span
          aria-hidden="true"
          className="absolute left-0 top-[26px] z-10 hidden lg:block"
          style={{
            transform: "translateX(calc(-100% - 24px))",
            opacity: open ? 1 : 0,
            transition: "opacity 400ms ease",
            transitionDelay: open ? "300ms" : "0ms",
          }}
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Закрыть"
            className="group/close flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors duration-300 ease-out hover:border-foreground hover:bg-foreground hover:text-background"
            style={{
              transition: "background-color 250ms ease, color 250ms ease, border-color 250ms ease, transform 300ms cubic-bezier(0.22,1,0.36,1)",
              transformOrigin: "center",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.25)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <path d="M1 1l12 12M13 1L1 13" />
            </svg>
          </button>
        </span>

        {/* Top-right: close button (mobile) / "Связаться" pill (desktop) */}
        <div className="flex items-center justify-end px-5 pt-[18px] lg:px-10 lg:pt-[34px]">
          <span
            style={{
              opacity: open ? 1 : 0,
              transition: "opacity 400ms ease",
              transitionDelay: open ? "300ms" : "0ms",
            }}
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Закрыть"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors duration-300 ease-out hover:border-foreground hover:bg-foreground hover:text-background lg:hidden"
            >
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <path d="M1 1l12 12M13 1L1 13" />
              </svg>
            </button>
            <a
              href="/contacts"
              onClick={() => setOpen(false)}
              className="group/contact hidden cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-foreground bg-foreground px-5 py-2.5 uppercase text-background transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-transparent hover:text-foreground hover:shadow-[0_10px_26px_rgba(0,0,0,0.18)] lg:inline-flex"
              style={{
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.08em",
              }}
            >
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-500 ease-out group-hover/contact:-translate-y-full">
                  Связаться с нами
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-out group-hover/contact:translate-y-0"
                >
                  Связаться с нами
                </span>
              </span>
              <svg
                width="14"
                height="10"
                viewBox="0 0 14 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-300 group-hover/contact:translate-x-1"
              >
                <path d="M1 5h12M9 1l4 4-4 4" />
              </svg>
            </a>
          </span>

        </div>

        <nav className="flex flex-1 flex-col px-10 pt-14">
          {OVERLAY_NAV.map((item, i) => {
            const rowAnim = {
              transition:
                "opacity 500ms cubic-bezier(0.22,1,0.36,1), transform 500ms cubic-bezier(0.22,1,0.36,1)",
              transitionDelay: open ? `${220 + i * 55}ms` : "0ms",
              transform: open ? "translateX(0)" : "translateX(24px)",
              opacity: open ? 1 : 0,
            } as const;

            const labelStyle = {
              fontSize: "26px",
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "0.02em",
            } as const;

            const isOpenSub = openSubnav === item.label;

            if (item.subnav) {
              const sub = item.subnav;
              return (
                <div key={item.label} className="border-b border-border" style={rowAnim}>
                  <button
                    type="button"
                    aria-expanded={isOpenSub}
                    onClick={() => setOpenSubnav((v) => (v === item.label ? null : item.label))}
                    className="group flex w-full items-center justify-between gap-4 py-[10px] uppercase text-foreground"
                    style={{ ...labelStyle, minHeight: "58px" }}
                  >
                    <span className="nav-flip">
                      <span className="nav-flip__inner">
                        <span className="nav-flip__text">{item.label}</span>
                        <span className="nav-flip__text nav-flip__text--hover" aria-hidden="true">
                          {item.label}
                        </span>
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-border text-foreground"
                      style={{
                        transition: "transform 450ms cubic-bezier(0.22,1,0.36,1), background-color 200ms ease",
                        transform: isOpenSub ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    >
                      <svg width="9" height="6" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 1.5l5 5 5-5" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className="overflow-hidden"
                    style={{
                      maxHeight: isOpenSub ? `${sub.items.length * 40 + 32}px` : "0px",
                      transition: "max-height 550ms cubic-bezier(0.22,1,0.36,1)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-6 pb-6 pt-1">
                      <ul className="flex-1">
                        {sub.items.map((s, si) => (
                          <li key={s.label}>
                            <a
                              href={s.href}
                              onClick={() => setOpen(false)}
                              className="nav-flip block uppercase text-foreground"
                              style={{
                                fontSize: "16px",
                                fontWeight: 500,
                                letterSpacing: "0.06em",
                                padding: "6px 0",
                                opacity: isOpenSub ? 1 : 0,
                                transform: isOpenSub ? "translateY(0)" : "translateY(-4px)",
                                transition:
                                  "opacity 350ms cubic-bezier(0.22,1,0.36,1), transform 350ms cubic-bezier(0.22,1,0.36,1)",
                                transitionDelay: isOpenSub ? `${si * 40}ms` : "0ms",
                              }}
                            >
                              <span className="nav-flip__inner">
                                <span className="nav-flip__text">{s.label}</span>
                                <span className="nav-flip__text nav-flip__text--hover" aria-hidden="true">
                                  {s.label}
                                </span>
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="nav-flip flex items-center border-b border-border py-[10px] uppercase text-foreground"
                aria-current={isActive(item.label) ? "page" : undefined}
                style={{ ...labelStyle, ...rowAnim, minHeight: "58px", opacity: (rowAnim.opacity as number) * (isActive(item.label) ? 0.4 : 1), cursor: isActive(item.label) ? "default" : undefined }}
              >
                <span className="nav-flip__inner">
                  <span className="nav-flip__text">{item.label}</span>
                  <span className="nav-flip__text nav-flip__text--hover" aria-hidden="true">
                    {item.label}
                  </span>
                </span>
              </a>
            );
          })}
        </nav>


        {/* Footer — phones, email, socials (parametr-style) */}
        <div
          className="space-y-6 border-t border-border px-10 pb-8 pt-8"
          style={{
            transition: "opacity 500ms ease, transform 500ms ease",
            transitionDelay: open ? `${220 + (OVERLAY_NAV.length + 1) * 55}ms` : "0ms",
            opacity: open ? 1 : 0,
            transform: open ? "translateY(0)" : "translateY(14px)",
          }}
        >
          <div>
            <p
              className="text-muted-foreground"
              style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}
            >
              Почта
            </p>
            <a
              href="mailto:mail@tdsgn.ru"
              className="mt-1 block text-foreground"
              style={{ fontSize: "16px", fontWeight: 500, letterSpacing: "-0.01em" }}
            >
              mail@tdsgn.ru
            </a>
          </div>


          <ul className="flex flex-wrap items-center gap-3">
            {OVERLAY_SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-foreground bg-foreground text-background transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-110 hover:bg-transparent hover:text-foreground hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>


    </>
  );
}
