import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import ceoPhoto from "@/assets/ceo-penkov.jpg.asset.json";
import faceImage from "@/assets/ai-assistant-face.webp";
import directorPortrait from "@/assets/director-portrait.webp";


export const Route = createFileRoute("/contacts")({
  head: () => ({
    meta: [
      { title: "Контакты — Т-студия: почта, мессенджеры, офис" },
      {
        name: "description",
        content:
          "Контакты Т-студии: почта mail@tdsgn.ru, Telegram и WhatsApp, схема проезда. Оставьте заявку — обсудим задачу и сроки.",
      },
      { property: "og:title", content: "Контакты — Т-студия: почта, мессенджеры, офис" },
      {
        property: "og:description",
        content: "Свяжитесь с Т-студией: mail@tdsgn.ru, Telegram, WhatsApp. Обсудим ваш проект.",
      },
      { property: "og:url", content: "/contacts" },
    ],
    links: [{ rel: "canonical", href: "/contacts" }],
  }),
  component: ContactsPage,
});

const LABEL_STYLE: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: 500,
  letterSpacing: "0.16em",
};

const HUGE_STYLE: React.CSSProperties = {
  fontWeight: 500,
  fontSize: "clamp(41px, 5.2vw, 85px)",
  lineHeight: 1,
  letterSpacing: "-0.03em",
};

function ContactsPage() {
  const [agreePersonal, setAgreePersonal] = useState(false);
  const [agreeMarketing, setAgreeMarketing] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [subEmail, setSubEmail] = useState("");
  const [subAgreePersonal, setSubAgreePersonal] = useState(false);
  const [subAgreeMarketing, setSubAgreeMarketing] = useState(false);
  const [subDone, setSubDone] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);


  const handleCopyEmail = async () => {
    const email = "mail@tdsgn.ru";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch {}
      document.body.removeChild(ta);
    }
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  // Скролл к форме заявки при переходе с якорем #zayavka
  useEffect(() => {
    if (typeof window === "undefined" || window.location.hash !== "#zayavka") return;
    let tries = 0;
    const jump = () => {
      const el = document.getElementById("zayavka");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (tries++ < 20) setTimeout(jump, 100);
    };
    const t = setTimeout(jump, 250);
    return () => clearTimeout(t);
  }, []);


  return (
    <>
      <Header />
      <main className="min-h-screen w-full bg-background text-foreground">
        <div className="h-[60px] lg:h-[90px]" />

        {/* Top: two giant phone/email columns */}
        <section className="w-full px-5 pt-[calc(67px+4vh)] md:px-10 md:pt-[calc(112px+6vh)]">
          <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-5">
              <p className="uppercase text-muted-foreground" style={LABEL_STYLE}>
                Написать нам
              </p>
              <div className="mt-6 flex items-center gap-4">
                <a
                  href="mailto:mail@tdsgn.ru"
                  className="block text-foreground transition-opacity hover:opacity-70"
                  style={HUGE_STYLE}
                >
                  mail@tdsgn.ru
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={emailCopied ? "Email скопирован" : "Скопировать email"}
                  title={emailCopied ? "Скопировано" : "Скопировать"}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-all hover:bg-foreground hover:text-background md:mb-2 md:h-14 md:w-14 md:translate-y-[4px]"
                >
                  {emailCopied ? <Check className="h-4 w-4 md:h-6 md:w-6" /> : <Copy className="h-4 w-4 md:h-6 md:w-6" />}
                </button>
              </div>


            </div>

            <div className="md:col-span-7">
              <p className="uppercase text-muted-foreground" style={LABEL_STYLE}>
                Почему мы
              </p>
              <p
                className="mt-6 text-foreground"
                style={{
                  fontSize: "clamp(29px, 3.75vw, 55px)",
                  fontWeight: 400,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                }}
              >
                Умеем делать сложные проекты со множеством интеграций, работать в сжатые сроки, объединяя данные, клиентский опыт и фокусируясь на результате
              </p>
            </div>
          </div>

          <hr className="mt-16 border-t border-border" />

          {/* Messengers & socials — tdsgn.ru style */}
          <div className="mt-[90px] grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
            {/* Онлайн в мессенджерах */}
            <div className="md:col-span-5">
              <p className="uppercase text-muted-foreground" style={LABEL_STYLE}>
                Онлайн в мессенджерах
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-12 gap-y-6">
                <a
                  href="https://t.me/a_tdsgn"
                  target="_blank"
                  rel="noreferrer"
                  className="group/msgr inline-flex items-center gap-4 text-foreground"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#29A9EB] transition-transform duration-300 ease-out group-hover/msgr:scale-125">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" aria-hidden="true">
                      <path d="M9.8 15.6l-.4 3.7c.5 0 .8-.2 1.1-.5l2.6-2.5 5.5 4c1 .6 1.7.3 2-.9l3.5-16.4c.3-1.5-.5-2.1-1.5-1.7L1.7 9.5C.2 10.1.3 10.9 1.5 11.3l5.2 1.6L18.6 5.4c.6-.4 1.1-.2.7.2L9.8 15.6z" />
                    </svg>
                  </span>
                  <FlipLink>Telegram</FlipLink>
                </a>
                <a
                  href="https://wa.me/79539154455"
                  target="_blank"
                  rel="noreferrer"
                  className="group/msgr inline-flex items-center gap-4 text-foreground"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] transition-transform duration-300 ease-out group-hover/msgr:scale-125">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" aria-hidden="true">
                      <path d="M17.5 14.4c-.3-.2-1.7-.9-2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0c-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.7-1.6-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.4.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3.1 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3C4 15 3.6 13.5 3.6 12 3.6 7.4 7.4 3.6 12 3.6s8.4 3.8 8.4 8.4-3.8 8.2-8.4 8.2z" />
                    </svg>
                  </span>
                  <FlipLink>WhatsApp</FlipLink>
                </a>

              </div>
            </div>

            {/* CEO channel */}
            <div className="md:col-span-7">
              {/* Featured CEO Telegram card */}
              <a
                href="https://t.me/vpenkoff"
                target="_blank"
                rel="noreferrer"
                className="ceo-channel-card group relative block w-full max-w-[528px] overflow-hidden rounded-2xl border border-foreground bg-foreground text-background hover:bg-background hover:text-foreground"
              >
                {/* Gradient glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-60 blur-3xl transition-opacity duration-700 group-hover:opacity-90"
                  style={{
                    background:
                      "radial-gradient(circle, #29A9EB 0%, rgba(41,169,235,0) 70%)",
                  }}
                />

                <div className="relative flex flex-col gap-6 p-6 md:p-7">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#29A9EB] opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#29A9EB]" />
                    </span>
                    <span className="uppercase opacity-70" style={LABEL_STYLE}>
                      Личный Tg-канал CEO · live
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#29A9EB]">
                      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white" aria-hidden="true">
                        <path d="M9.8 15.6l-.4 3.7c.5 0 .8-.2 1.1-.5l2.6-2.5 5.5 4c1 .6 1.7.3 2-.9l3.5-16.4c.3-1.5-.5-2.1-1.5-1.7L1.7 9.5C.2 10.1.3 10.9 1.5 11.3l5.2 1.6L18.6 5.4c.6-.4 1.1-.2.7.2L9.8 15.6z" />
                      </svg>
                    </span>
                    <div className="min-w-0 flex-1">
                      <span
                        className="relative block overflow-hidden"
                        style={{ fontSize: "22px", fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.1 }}
                      >
                        <span className="block truncate transition-transform duration-500 ease-out group-hover:-translate-y-full">
                          @vpenkoff
                        </span>
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 block translate-y-full truncate transition-transform duration-500 ease-out group-hover:translate-y-0"
                        >
                          @vpenkoff
                        </span>
                      </span>
                      <p
                        className="ceo-caption mt-1 opacity-60"
                        style={{ fontSize: "13px", letterSpacing: "0.02em" }}
                      >
                        Валерий Пеньков — из первых рук про бизнес и саморазвитие
                      </p>
                    </div>
                    <span className="ceo-arrow relative ml-4 flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-background text-foreground transition-colors duration-300 group-hover:bg-foreground group-hover:text-background">
                      <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform duration-500 ease-out group-hover:translate-x-[200%] group-hover:-translate-y-[200%]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                      </svg>
                      <svg viewBox="0 0 24 24" className="absolute h-5 w-5 -translate-x-[200%] translate-y-[200%] transition-transform duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    </span>
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* В социальных сетях */}
          <div className="mt-10 md:mt-[-12px]">
            <p className="uppercase text-muted-foreground" style={LABEL_STYLE}>
              В социальных сетях
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-12 gap-y-5">
              {[
                { label: "Instagram", href: "https://www.instagram.com/tdsgn/", note: true },
                { label: "Facebook", href: "https://www.facebook.com/tdsgnstudio/", note: true },
                { label: "Vkontakte", href: "http://vk.com/tdsgn" },
                { label: "Telegram", href: "https://t.me/tdsgn" },
                { label: "Behance", href: "https://www.behance.net/tdsgn" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-foreground"
                >
                  <FlipLink>
                    {s.label}
                    {s.note ? <sup className="ml-0.5">*</sup> : null}
                  </FlipLink>
                </a>
              ))}
            </div>
            <div className="h-8 md:h-[120px]" />
          </div>

          {/* Spacer before legal */}
          <div className="h-6 md:h-56" />

          {/* Legal fine print */}
          <p
            className="contacts-legal max-w-[520px] uppercase text-muted-foreground"
            style={{
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.14em",
              lineHeight: 1.6,
            }}
          >
            * — компания Meta запрещена на территории РФ.<br />
            ООО «Студия Т» ИНН 7000020610. Digital-студия полного цикла — брендинг,
            сайты, цифровые продукты.
          </p>

          <hr className="mt-8 border-t border-border" />
        </section>

        <DirectorQuoteSection />

        {/* Form section — 1:1 parametr */}
        <section id="zayavka" className="relative w-full scroll-mt-24 px-8 pb-16 pt-0 md:px-14 md:pb-24 md:pt-0">
          {/* Full-height vertical divider */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px bg-border md:block"
          />
          <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-0">
            {/* Left: title */}
            <div className="pt-[100px] md:pr-14 md:pt-[140px]">
              <h1
                className="text-foreground"
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(57px, 6.5vw, 113px)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.04em",
                }}
              >
                Оставить
                <br />
                заявку
              </h1>
            </div>

            {/* Right: form */}
            <div>
              {submitted ? (
                <div
                  className="uppercase text-foreground"
                  style={{
                    fontWeight: 500,
                    fontSize: "clamp(29px, 3vw, 45px)",
                    lineHeight: 1.15,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Спасибо!
                  <br />
                  <span className="text-muted-foreground">
                    Менеджер свяжется с вами
                    <br />в ближайшее время
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!agreePersonal || sending) return;
                    const form = e.currentTarget;
                    const fd = new FormData(form);
                    setSending(true);
                    setSendError(null);
                    try {
                      const res = await fetch("/api/send.php", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          form: "request",
                          name: fd.get("name"),
                          phone: fd.get("phone"),
                          email: fd.get("email"),
                          message: fd.get("message"),
                          company: fd.get("company"),
                          page: typeof window !== "undefined" ? window.location.href : "",
                        }),
                      });
                      const json = await res.json().catch(() => null);
                      if (!res.ok || !json?.ok) throw new Error(json?.error || "Ошибка отправки");
                      setSubmitted(true);
                    } catch (err) {
                      setSendError(
                        err instanceof Error ? err.message : "Не удалось отправить заявку",
                      );
                    } finally {
                      setSending(false);
                    }
                  }}
                >
                  {/* honeypot для ботов */}
                  <input
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="absolute left-[-9999px] h-0 w-0 opacity-0"
                  />

                  {/* Ваше имя */}
                  <div className="border-t border-b border-border">
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="ВАШЕ ИМЯ"
                      maxLength={50}
                      className="h-[111px] w-full bg-transparent uppercase text-foreground placeholder:text-foreground focus:placeholder:text-transparent focus:outline-none md:pl-14"
                      style={{ fontSize: "15px", fontWeight: 500, letterSpacing: "0.12em" }}
                    />
                  </div>

                  {/* Телефон */}
                  <div className="border-b border-border">
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="ТЕЛЕФОН"
                      maxLength={20}
                      className="h-[111px] w-full bg-transparent uppercase text-foreground placeholder:text-foreground focus:placeholder:text-transparent focus:outline-none md:pl-14"
                      style={{ fontSize: "15px", fontWeight: 500, letterSpacing: "0.12em" }}
                    />
                  </div>

                  {/* Электронная почта */}
                  <div className="border-b border-border">
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="ЭЛЕКТРОННАЯ ПОЧТА"
                      maxLength={50}
                      className="h-[111px] w-full bg-transparent uppercase text-foreground placeholder:text-foreground focus:placeholder:text-transparent focus:outline-none md:pl-14"
                      style={{ fontSize: "15px", fontWeight: 500, letterSpacing: "0.12em" }}
                    />
                  </div>

                  {/* Комментарий — textarea */}
                  <div className="border-b border-border">
                    <textarea
                      name="message"
                      maxLength={300}
                      placeholder="КОММЕНТАРИЙ (НЕОБЯЗАТЕЛЬНО)"
                      className="block min-h-[220px] w-full resize-none bg-transparent pt-6 uppercase text-foreground placeholder:text-foreground/40 focus:placeholder:text-transparent focus:outline-none md:pl-14"
                      style={{ fontSize: "15px", fontWeight: 500, letterSpacing: "0.12em", lineHeight: 1.5 }}
                    />
                  </div>

                  {/* Consent + submit row */}
                  <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:pl-14">
                    <div className="flex flex-col gap-6 sm:flex-row sm:gap-[50px]">
                      <ParametrCheckbox
                        checked={agreePersonal}
                        onToggle={() => setAgreePersonal((v) => !v)}
                      >
                        Я соглашаюсь на обработку
                        <br />
                        <a
                          href="/docs/soglasie-na-obrabotku-personalnyh-dannyh.pdf"
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="underline decoration-foreground/70 underline-offset-2 transition-colors duration-300 ease-out hover:text-foreground">
                          персональных данных
                        </a>
                      </ParametrCheckbox>
                    </div>

                    <button
                      type="submit"
                      disabled={!agreePersonal || sending}

                      className="contacts-cta group/submit relative inline-flex items-center gap-6 self-start overflow-hidden rounded-full border border-foreground bg-foreground py-4 pl-8 pr-3 text-background transition-colors hover:bg-background hover:text-foreground disabled:opacity-40 md:self-end md:py-5 md:pl-10 md:pr-4"
                    >
                      <span
                        className="relative block overflow-hidden"
                        style={{
                          fontWeight: 500,
                          fontSize: "clamp(19px, 1.35vw, 23px)",
                          lineHeight: 1.1,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        <span className="block transition-transform duration-500 group-hover/submit:-translate-y-full">
                          Отправить
                        </span>
                        <span className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover/submit:translate-y-0">
                          Отправить
                        </span>
                      </span>
                      <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-background text-foreground transition-colors group-hover/submit:bg-foreground group-hover/submit:text-background md:h-14 md:w-14">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-5 w-5 transition-transform duration-500 group-hover/submit:translate-x-[200%] group-hover/submit:-translate-y-[200%] md:h-6 md:w-6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                        </svg>
                        <svg
                          viewBox="0 0 24 24"
                          className="absolute h-5 w-5 -translate-x-[200%] translate-y-[200%] transition-transform duration-500 group-hover/submit:translate-x-0 group-hover/submit:translate-y-0 md:h-6 md:w-6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                        </svg>
                      </span>
                    </button>
                  </div>
                  {sendError && (
                    <p className="mt-6 text-[14px] text-red-600 md:pl-14">{sendError}</p>
                  )}
                </form>

              )}
            </div>
          </div>
        </section>

        {/* Subscription block — 1:1 parametr */}
        <section className="w-full bg-secondary px-8 py-14 md:px-14 md:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-start md:gap-8">
            <div>
              <h2
                className="text-foreground"
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(57px, 6.5vw, 113px)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.04em",
                }}
              >
                Подписка
                <br />
                на новости
              </h2>
            </div>
            <div>
              {subDone ? (
                <p
                  className="uppercase text-foreground"
                  style={{ fontSize: "20px", fontWeight: 500, letterSpacing: "0.04em" }}
                >
                  Спасибо! Будем держать вас в курсе.
                </p>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!subEmail) return;
                    try {
                      await fetch("/api/send.php", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          form: "subscribe",
                          email: subEmail,
                          page: typeof window !== "undefined" ? window.location.href : "",
                        }),
                      });
                    } catch {
                      /* письмо не ушло — пользователю показываем благодарность всё равно */
                    }
                    setSubDone(true);
                  }}
                >

                  <div className="flex items-center gap-4 border-b border-foreground/40 pb-3">
                    <input
                      type="email"
                      required
                      value={subEmail}
                      onChange={(e) => setSubEmail(e.target.value)}
                      placeholder="ВАШ EMAIL"
                      className="h-[52px] w-full bg-transparent uppercase text-foreground placeholder:text-foreground focus:placeholder:text-transparent focus:outline-none"
                      style={{
                        fontSize: "clamp(23px, 2vw, 33px)",
                        fontWeight: 600,
                        letterSpacing: "-0.01em",
                      }}
                    />
                    <button
                      type="submit"
                      disabled={!subEmail}
                      aria-label="Подписаться"
                      className="flex h-15 w-15 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-105 disabled:opacity-40"
                      style={{ height: 60, width: 60 }}
                    >
                      <svg width="18" height="18" viewBox="0 0 10 10" fill="none">
                        <path
                          d="M1 5h8m0 0L5 1m4 4L5 9"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>

                  <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:gap-[50px]">
                    <ParametrCheckbox
                      checked={subAgreeMarketing}
                      onToggle={() => setSubAgreeMarketing((v) => !v)}
                      small
                    >
                      Я соглашаюсь на получение
                      <br />
                      информационных материалов
                    </ParametrCheckbox>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>


        <Footer />
      </main>
    </>
  );
}

/* --------------------------------- Parametr-style checkbox --------------------------------- */

function ParametrCheckbox({
  checked,
  onToggle,
  small,
  children,
}: {
  checked: boolean;
  onToggle: () => void;
  small?: boolean;
  children: React.ReactNode;
}) {
  const size = small ? "h-[33px] w-[33px]" : "h-[39px] w-[39px]";
  return (
    <label className="flex cursor-pointer items-center gap-4">
      <span
        onClick={(e) => {
          e.preventDefault();
          onToggle();
        }}
        className={`flex shrink-0 items-center justify-center border transition-colors ${size} ${
          checked ? "border-foreground bg-foreground" : "border-foreground/70 bg-transparent"
        }`}
        aria-hidden
      >
        {checked && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--color-background)" strokeWidth="2">
            <path d="M2 6l3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={onToggle}
      />
      <span
        className="uppercase text-muted-foreground"
        style={{
          fontSize: "10px",
          fontWeight: 500,
          letterSpacing: "0.14em",
          lineHeight: 1.6,
        }}
      >
        {children}
      </span>
    </label>
  );
}

/* --------------------------------- FlipLink: nav-style text flip + tdsgn underline swipe --------------------------------- */

function FlipLink({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="nav-flip line-link"
      style={{
        fontSize: "22px",
        fontWeight: 400,
        letterSpacing: "-0.01em",
        lineHeight: 1.25,
        paddingBottom: "7px",
      }}
    >
      <span className="nav-flip__inner">
        <span className="nav-flip__text">{children}</span>
        <span className="nav-flip__text nav-flip__text--hover" aria-hidden="true">
          {children}
        </span>
      </span>
    </span>
  );
}


/* --------------------------------- Director quote --------------------------------- */

function DirectorQuoteSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[oklch(0.08_0_0)] px-8 py-24 text-[oklch(0.98_0_0)] md:px-14 md:py-32">
      {/* Subtle grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "96px 96px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />
      {/* Warm glow behind portrait */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/4 h-[520px] w-[520px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.72 0.14 60 / 0.35), transparent 70%)",
        }}
      />

      {/* Two columns: left ≤ 50%, right (portrait) aligned to its left edge, starting at the top */}
      <div className="relative grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-14 lg:gap-20">
        {/* Left — heading + quote + supporting text (≤ 50% width) */}
        <div className="relative">
          <h2
            className="text-white"
            style={{
              fontWeight: 500,
              fontSize: "clamp(57px, 6.5vw, 113px)",
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
            }}
          >
            Слово<br />основателя
          </h2>

          <div
            aria-hidden
            className="pointer-events-none absolute -left-2 -top-14 select-none text-white/[0.06] md:-left-6 md:-top-24"
            style={{
              fontSize: "clamp(181px, 20vw, 321px)",
              fontWeight: 500,
              lineHeight: 0.8,
              letterSpacing: "-0.05em",
              fontFamily: "Georgia, 'Times New Roman', serif",
            }}
          >
            “
          </div>

          <blockquote
            className="relative mt-16 text-white md:mt-24"
            style={{
              fontSize: "clamp(29px, 2.6vw, 49px)",
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            Мы не «делаем сайты». Мы упаковываем смысл, за который клиент готов
            платить, а его аудитория — оставаться. Каждый проект — это разговор
            о стратегии, честности и вкусе
          </blockquote>


          {/* Principles trio — editorial rows */}
          <div className="mt-12 flex flex-col md:mt-16">
            {[
              { k: "01", t: "Стратегия", d: "Начинаем с сути бизнеса, а не с мудборда." },
              { k: "02", t: "Честность", d: "Говорим, что сработает, а что — нет." },
              { k: "03", t: "Вкус", d: "Считаем детали важнее эффектов." },
            ].map((it, idx, arr) => (
              <div
                key={it.k}
                className={`group/principle grid grid-cols-[auto_1fr] items-baseline gap-x-8 gap-y-2 border-t border-white/30 py-6 transition-colors duration-300 hover:border-white/60 md:grid-cols-[auto_1fr_1.2fr] md:gap-x-12 md:py-8 ${
                  idx === arr.length - 1 ? "border-b border-white/30 group-hover/principle:border-white/60" : ""
                }`}
              >
                <div
                  className="text-white/55 transition-colors duration-300 group-hover/principle:text-white/80"
                  style={{ fontSize: "20px", fontWeight: 500, letterSpacing: "0.18em" }}
                >
                  {it.k}
                </div>
                <div
                  className="text-white"
                  style={{ fontSize: "clamp(25px, 2vw, 35px)", fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.05 }}
                >
                  {it.t}
                </div>

                <div
                  className="col-start-2 text-white/65 transition-colors duration-300 group-hover/principle:text-white/90 md:col-start-3"
                  style={{ fontSize: "19px", lineHeight: 1.45, letterSpacing: "-0.005em" }}
                >
                  {it.d}
                </div>

              </div>
            ))}
          </div>


          {/* CTA — inside the left column */}
          <div style={{ marginTop: "98px" }}>
            <a
              href="https://t.me/penkoffvaleriy"
              target="_blank"
              rel="noreferrer"
              className="contacts-cta group/writepersonal relative inline-flex items-center gap-6 overflow-hidden rounded-full border border-white/25 py-4 pl-8 pr-3 text-white transition-colors hover:border-white hover:bg-white hover:text-[oklch(0.08_0_0)] md:py-5 md:pl-10 md:pr-4"
            >
              <span
                className="relative block overflow-hidden"
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(19px, 1.35vw, 23px)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.01em",
                }}
              >
                <span className="block transition-transform duration-500 group-hover/writepersonal:-translate-y-full">
                  Написать лично
                </span>
                <span className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover/writepersonal:translate-y-0">
                  Написать лично
                </span>
              </span>
              <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-white text-[oklch(0.08_0_0)] transition-colors group-hover/writepersonal:bg-[oklch(0.08_0_0)] group-hover/writepersonal:text-white md:h-14 md:w-14">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 transition-transform duration-500 group-hover/writepersonal:translate-x-[200%] group-hover/writepersonal:-translate-y-[200%] md:h-6 md:w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                </svg>
                <svg
                  viewBox="0 0 24 24"
                  className="absolute h-5 w-5 -translate-x-[200%] translate-y-[200%] transition-transform duration-500 group-hover/writepersonal:translate-x-0 group-hover/writepersonal:translate-y-0 md:h-6 md:w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        {/* Right — portrait card, top-aligned with the heading */}
        <div className="relative -order-1 w-full md:order-none md:mr-auto md:w-[55%]">
          <div
            className="relative overflow-hidden rounded-[24px] border border-white/10"
            style={{
              boxShadow:
                "0 40px 100px -40px oklch(0 0 0 / 0.85), inset 0 1px 0 oklch(1 0 0 / 0.06)",
            }}
          >
            <img
              src={ceoPhoto.url}
              alt="Валерий Пеньков — основатель Студии Т"
              loading="lazy"
              width={1024}
              height={1280}
              className="block h-full w-full object-cover"
              style={{ aspectRatio: "4/5" }}
            />
            <div
              className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/40 px-3 py-1 uppercase text-white/85 backdrop-blur"
              style={{
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "0.22em",
              }}
            >
              с 2008
            </div>

          </div>


          {/* Signature / handle strip under card */}
          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
            <div>
              <div
                className="text-white"
                style={{ fontSize: "28px", fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.1 }}
              >
                Валерий Пеньков
              </div>
              <div
                className="founder-sign-sub mt-1 uppercase text-white/50"
                style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.22em" }}
              >
                Основатель · 17 лет в digital
              </div>
            </div>
            <a
              href="https://t.me/vpenkoff"
              target="_blank"
              rel="noreferrer"
              className="hidden text-white transition-opacity hover:opacity-70 md:block"
              style={{ fontSize: "14px", fontWeight: 500, letterSpacing: "-0.01em" }}
            >
              @vpenkoff →
            </a>
          </div>
        </div>
      </div>

    </section>

  );
}



