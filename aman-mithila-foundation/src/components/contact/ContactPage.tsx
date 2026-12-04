
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Building2,
  HeartHandshake,
  ShieldCheck,
  ExternalLink,
  Plus,
  Minus,
  Mail,
  Phone,
  Clock3,
  Send,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

/* -------------------------------------------------------------------------- */
/* Data                                                                       */
/* -------------------------------------------------------------------------- */

const address =
  "C-1, Kalkaji, Nehru Place, South Delhi, New Delhi, Delhi 110019";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=C-1%2C%20Kalkaji%2C%20Nehru%20Place%2C%20South%20Delhi%2C%20New%20Delhi%2C%20Delhi%20110019";

const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  address
)}&output=embed`;

const enquiryTypes = [
  "General enquiry",
  "Volunteer enquiry",
  "Partnership enquiry",
  "Programme information",
  "Donation information",
  "Other",
];

const channels: {
  number: string;
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  description: string;
  action: string;
  href: string;
  external?: boolean;
}[] = [
  {
    number: "01",
    icon: MapPin,
    eyebrow: "VISIT US",
    title: "Come say hello.",
    description: address,
    action: "Get directions",
    href: mapUrl,
    external: true,
  },
  {
    number: "02",
    icon: MessageCircle,
    eyebrow: "GET IN TOUCH",
    title: "Let's start a conversation.",
    description:
      "Have a question, an idea, or want to understand our work? We'd love to hear from you.",
    action: "Write to us",
    href: "#contact-form",
  },
  {
    number: "03",
    icon: Building2,
    eyebrow: "KNOW US",
    title: "Discover our purpose.",
    description:
      "Learn more about our vision, our approach, and the communities we work alongside.",
    action: "About the foundation",
    href: "/about",
  },
];

const faqs = [
  {
    question: "Where is Aman Mithila Seva Foundation registered?",
    answer: (
      <>
        The foundation's registered office is located at{" "}
        <strong>{address}</strong>.
      </>
    ),
    link: {
      label: "View location",
      href: mapUrl,
      external: true,
    },
  },
  {
    question: "What areas does the foundation focus on?",
    answer:
      "The foundation works across areas including healthcare, education, child welfare, women's welfare, and other social services, as set out in its Memorandum of Association.",
  },
  {
    question: "Can I explore volunteering opportunities?",
    answer:
      "Yes. If you are interested in contributing your time, skills, or experience, you can explore the volunteering section to learn more.",
    link: {
      label: "Explore volunteering",
      href: "/get-involved/volunteer",
    },
  },
  {
    question: "Can I make an online donation?",
    answer:
      "Online donations are not currently enabled on this website. Please visit the donation information page for updates and further details.",
    link: {
      label: "Donation information",
      href: "/get-involved/donate",
    },
  },
];

/* -------------------------------------------------------------------------- */
/* Shared styles                                                              */
/* -------------------------------------------------------------------------- */

const inputClass =
  "w-full rounded-xl border border-[#F4EDE1] bg-[#FCF6E9] px-4 py-3.5 text-sm text-[#321613] outline-none transition placeholder:text-[#735A53] focus:border-[#772523] focus:ring-2 focus:ring-[#772523]/10 disabled:cursor-not-allowed disabled:opacity-70";

const labelClass =
  "mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#735A53]";

const buttonDark =
  "inline-flex items-center justify-center gap-3 rounded-full bg-[#772523] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.13em] text-white transition duration-300 hover:bg-[#321613]";

/* -------------------------------------------------------------------------- */
/* Animation helpers                                                          */
/* -------------------------------------------------------------------------- */

function Reveal({
  children,
  className = "",
  delay = 0,
  y = 35,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              y,
            }
      }
      whileInView={
        reducedMotion
          ? undefined
          : {
              opacity: 1,
              y: 0,
            }
      }
      viewport={{
        once: false,
        amount: 0.18,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.8,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <div
      className={`flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] ${
        light ? "text-[#F5BE3F]" : "text-[#772523]"
      }`}
    >
      <span className="h-px w-8 bg-current" />
      {typeof children === "string" ? t(children) : children}
    </div>
  );
}

function FloatingIcon({
  icon: Icon,
  className,
  delay = 0,
}: {
  icon: LucideIcon;
  className: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={`absolute z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/70 bg-[#FCF6E9]/90 text-[#772523] shadow-[0_12px_35px_rgba(50,22,19,0.12)] backdrop-blur-md ${className}`}
      animate={
        reducedMotion
          ? undefined
          : {
              y: [0, -10, 0],
              rotate: [0, 3, 0],
            }
      }
      transition={{
        duration: 5,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <Icon size={19} strokeWidth={1.5} />
    </motion.div>
  );
}

function Postmark() {
  return (
    <div className="absolute -bottom-5 -left-5 z-20 flex h-[108px] w-[108px] rotate-[-12deg] items-center justify-center rounded-full border border-[#F5BE3F]/70 bg-[#FCF6E9] text-center text-[#772523] shadow-lg max-sm:h-[86px] max-sm:w-[86px]">
      <div className="flex h-[88%] w-[88%] flex-col items-center justify-center rounded-full border border-dashed border-[#F5BE3F]/80">
        <HeartHandshake size={21} strokeWidth={1.4} />
        <span className="mt-1 text-[8px] font-bold uppercase tracking-[0.16em]">
          Together
        </span>
        <span className="text-[8px] uppercase tracking-[0.12em]">
          We create hope
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function ContactPage() {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleEnquirySubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setSubmissionStatus(null);

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        interest: formData.get("interest"),
        subject: formData.get("subject"),
        message: formData.get("message"),
      }),
    }).catch(() => null);

    if (!response) {
      setSubmissionStatus({
        type: "error",
        message: "We couldn't connect. Please try again.",
      });
      setIsSubmitting(false);
      return;
    }

    const result = (await response.json().catch(() => null)) as {
      message?: string;
      error?: string;
    } | null;

    if (!response.ok) {
      setSubmissionStatus({
        type: "error",
        message:
          result?.error ??
          "We couldn't send your enquiry. Please try again later.",
      });
      setIsSubmitting(false);
      return;
    }

    if (!result?.message) {
      setSubmissionStatus({
        type: "error",
        message: "We received an unexpected response. Please try again.",
      });
      setIsSubmitting(false);
      return;
    }

    form.reset();
    setSubmissionStatus({ type: "success", message: result.message });
    setIsSubmitting(false);
  };

  const heroTransition = reducedMotion
    ? { duration: 0 }
    : {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1] as const,
      };

  return (
    <main className="overflow-hidden bg-[#FCF6E9] text-[#321613]">
      {/* ------------------------------------------------------------------ */}
      {/* HERO                                                               */}
      {/* ------------------------------------------------------------------ */}

      <section className="relative isolate overflow-hidden px-6 pb-24 pt-28 sm:px-10 lg:px-16 lg:pb-32 lg:pt-36">
        <div className="pointer-events-none absolute -right-32 top-0 h-[520px] w-[520px] rounded-full bg-[#F4EDE1]/50 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#E09175]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1320px] items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="relative z-10">
            <Reveal>
              <Eyebrow>WE WOULD LOVE TO HEAR FROM YOU</Eyebrow>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="mt-8 max-w-[720px] font-serif text-[clamp(3.5rem,7vw,6.8rem)] leading-[0.94] tracking-[-0.045em] text-[#321613]">
                {t("Every meaningful journey begins with a")}{" "}
                <span className="font-normal italic text-[#772523]">
                  {t("conversation.")}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-8 max-w-[490px] text-base leading-8 text-[#735A53] sm:text-lg">
                {t("Whether you want to learn about our work, explore ways to contribute, or simply say hello, we're always happy to connect.")}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Link href="#contact-form" className={buttonDark}>
                  {t("Start a conversation")}
                  <ArrowUpRight size={16} />
                </Link>

                <Link
                  href="#contact-information"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#772523] transition hover:gap-4"
                >
                  {t("Explore contact details")}
                  <ArrowDown size={15} />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Organic hero image */}
          <motion.div
            className="relative mx-auto w-full max-w-[540px] px-5 py-8 sm:px-10"
            initial={
              reducedMotion
                ? false
                : {
                    opacity: 0,
                    scale: 0.94,
                    y: 30,
                  }
            }
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              ...heroTransition,
              delay: 0.2,
            }}
          >
            <div className="absolute left-1/2 top-1/2 aspect-square w-[108%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F5BE3F]/30" />
            <div className="absolute left-1/2 top-1/2 aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#E09175]/30" />

            <motion.div
              className="relative aspect-[4/4.7] overflow-hidden rounded-[48%_48%_42%_42%/38%_38%_58%_58%] bg-[#F4EDE1]"
              animate={
                reducedMotion
                  ? undefined
                  : {
                      borderRadius: [
                        "48% 48% 42% 42% / 38% 38% 58% 58%",
                        "43% 53% 47% 43% / 45% 35% 55% 55%",
                        "48% 48% 42% 42% / 38% 38% 58% 58%",
                      ],
                    }
              }
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85"
                alt={t("Children smiling together")}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#321613]/35 via-transparent to-transparent" />
              <div className="absolute bottom-9 left-8 right-8 text-white">
                <p className="font-serif text-3xl italic leading-tight sm:text-4xl">
                  {t("A little conversation can create a big change.")}
                </p>
              </div>
            </motion.div>

            <FloatingIcon
              icon={HeartHandshake}
              className="-left-1 top-[18%]"
              delay={0.3}
            />
            <FloatingIcon
              icon={Sparkles}
              className="-right-2 top-[36%]"
              delay={1}
            />
            <FloatingIcon
              icon={MessageCircle}
              className = "bottom-10 right-2"
              delay={1.7}
            />
            <Postmark />
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* CONTACT PATHWAYS                                                   */}
      {/* ------------------------------------------------------------------ */}

      <section
        id="contact-information"
        className="relative bg-[#FCF6E9] px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div>
              <Reveal>
                <Eyebrow>CONNECT WITH US</Eyebrow>
              </Reveal>

              <Reveal delay={0.1}>
                <h2 className="mt-7 max-w-[430px] font-serif text-5xl leading-[1.05] tracking-[-0.035em] text-[#321613] sm:text-6xl">
                  {t("There are many ways to")}{" "}
                  <span className="italic text-[#772523]">{t("connect.")}</span>
                </h2>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-7 max-w-[390px] text-sm leading-7 text-[#735A53]">
                  {t("Every connection starts somewhere. Choose the way that works best for you and let's take the first step together.")}
                </p>
              </Reveal>
            </div>

            <div className="border-t border-[#F4EDE1]">
              {channels.map((channel, index) => {
                const Icon = channel.icon;

                return (
                  <Reveal key={channel.number} delay={index * 0.1}>
                    <div className="group grid gap-5 border-b border-[#F4EDE1] py-8 sm:grid-cols-[55px_1fr_auto] sm:items-center sm:gap-7">
                      <span className="font-serif text-xl text-[#244D26]">
                        {channel.number}
                      </span>

                      <div>
                        <div className="flex items-center gap-3">
                          <Icon
                            size={17}
                            strokeWidth={1.5}
                            className="text-[#772523]"
                          />
                          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#772523]">
                            {t(channel.eyebrow)}
                          </span>
                        </div>

                        <h3 className="mt-3 font-serif text-2xl text-[#321613] sm:text-3xl">
                          {t(channel.title)}
                        </h3>

                        <p className="mt-2 max-w-[470px] text-sm leading-6 text-[#735A53]">
                          {t(channel.description)}
                        </p>
                      </div>

                      <Link
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={
                          channel.external ? "noopener noreferrer" : undefined
                        }
                        className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#772523] transition-all group-hover:gap-4"
                      >
                        {t(channel.action)}
                        {channel.external ? (
                          <ExternalLink size={14} />
                        ) : (
                          <ArrowUpRight size={15} />
                        )}
                      </Link>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* ENQUIRY FORM                                                       */}
      {/* ------------------------------------------------------------------ */}

      <section
        id="contact-form"
        className="relative overflow-hidden bg-[#F4EDE1] px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
      >
        <div className="pointer-events-none absolute -right-40 top-10 h-[450px] w-[450px] rounded-full border border-[#F5BE3F]/20" />
        <div className="pointer-events-none absolute -right-20 top-32 h-[300px] w-[300px] rounded-full border border-[#F5BE3F]/20" />

        <div className="relative mx-auto grid max-w-[1320px] items-start gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          {/* Left content */}
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <Eyebrow>WRITE TO US</Eyebrow>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-7 max-w-[440px] font-serif text-5xl leading-[1.04] tracking-[-0.04em] text-[#321613] sm:text-6xl">
                {t("How can we")}{" "}
                <span className="italic text-[#772523]">{t("help you?")}</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-7 max-w-[400px] text-sm leading-7 text-[#735A53]">
                {t("We'd love to understand what brings you here. Whether it's a question, a volunteering idea, or a possible collaboration, this is a good place to begin.")}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 flex max-w-[390px] gap-4 rounded-2xl border border-[#E09175]/40 bg-[#F4EDE1]/70 p-5">
                <ShieldCheck
                  size={22}
                  className="mt-0.5 shrink-0 text-[#244D26]"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#321613]">
                    {t("Your trust matters")}
                  </h3>
                  <p className="mt-1 text-xs leading-6 text-[#735A53]">
                    {t("Your enquiry will be emailed to the foundation. Please avoid including sensitive personal information.")}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right form */}
          <Reveal
            delay={0.15}
            y={45}
            className="w-full max-w-[680px] lg:justify-self-end"
          >
            <div className="rounded-[28px] border border-[#F4EDE1] bg-[#FCF6E9] p-5 shadow-[0_25px_80px_rgba(50,22,19,0.07)] sm:p-7 lg:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4EDE1] pb-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#772523]">
                    {t("TO")}
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-[#321613] sm:text-2xl">
                    {t("Aman Mithila Seva Foundation")}
                  </h3>
                </div>

                <span className="rounded-full border border-[#F5BE3F]/50 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#772523]">
                  {t("Contact form")}
                </span>
              </div>

              <form className="mt-6" onSubmit={handleEnquirySubmit}>
                <fieldset disabled={isSubmitting} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className={labelClass}>
                        {t("Your name")}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        placeholder={t("Enter your name")}
                        autoComplete="name"
                        maxLength={120}
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className={labelClass}>
                        {t("Email address")}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        placeholder={t("you@example.com")}
                        autoComplete="email"
                        maxLength={254}
                        required
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className={labelClass}>
                      {t("Phone number (optional)")}
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder={t("Enter your phone number")}
                      autoComplete="tel"
                      maxLength={40}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <p className={labelClass}>{t("I am interested in")}</p>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {enquiryTypes.map((type) => (
                        <label
                          key={type}
                          className="flex items-center gap-3 rounded-xl border border-[#F4EDE1] bg-[#F4EDE1] px-4 py-2.5 text-xs text-[#735A53]"
                        >
                          <input
                            type="radio"
                            name="interest"
                            value={type}
                            required
                            className="accent-[#772523]"
                          />
                          {t(type)}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className={labelClass}>
                      {t("Subject")}
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder={t("What would you like to discuss?")}
                      maxLength={160}
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className={labelClass}>
                      {t("Your message")}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder={t("Tell us a little about your enquiry...")}
                      maxLength={5000}
                      required
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`${buttonDark} w-full disabled:cursor-not-allowed disabled:opacity-70`}
                  >
                    {isSubmitting ? t("Sending enquiry…") : t("Send enquiry")}
                    <Send size={15} aria-hidden="true" />
                  </button>
                </fieldset>
              </form>

              {submissionStatus && (
                <p
                  role={submissionStatus.type === "error" ? "alert" : "status"}
                  aria-live={
                    submissionStatus.type === "error" ? "assertive" : "polite"
                  }
                  className={`mt-4 text-center text-sm ${
                    submissionStatus.type === "error"
                      ? "text-[#772523]"
                      : "text-[#244D26]"
                  }`}
                >
                  {t(submissionStatus.message)}
                </p>
              )}

              <p className="mt-4 text-center text-[11px] leading-5 text-[#735A53]">
                {t("Your details will be used to respond to your enquiry. Please don't include sensitive personal information.")}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* LOCATION / MAP                                                     */}
      {/* ------------------------------------------------------------------ */}

      <section
        id="office"
        className="bg-[#FCF6E9] px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <Reveal>
                <Eyebrow>FIND OUR OFFICE</Eyebrow>
              </Reveal>

              <Reveal delay={0.1}>
                <h2 className="mt-7 font-serif text-5xl leading-[1.05] tracking-[-0.04em] text-[#321613] sm:text-6xl">
                  {t("A place to")}{" "}
                  <span className="italic text-[#772523]">{t("connect.")}</span>
                </h2>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <p className="max-w-[480px] text-sm leading-7 text-[#735A53] lg:ml-auto">
                {t("We welcome meaningful conversations and connections. Find our registered office location below.")}
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid overflow-hidden rounded-[28px] border border-[#F4EDE1] bg-[#FCF6E9] lg:grid-cols-[1fr_1.6fr]">
            <Reveal className="flex flex-col justify-between p-7 sm:p-10">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#321613] text-[#FCF6E9]">
                  <MapPin size={21} strokeWidth={1.5} />
                </div>

                <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#772523]">
                  {t("REGISTERED OFFICE")}
                </p>

                <h3 className="mt-4 font-serif text-3xl leading-tight text-[#321613]">
                  {t("Aman Mithila Seva Foundation")}
                </h3>

                <p className="mt-5 max-w-[340px] text-sm leading-7 text-[#735A53]">
                  {address}
                </p>
              </div>

              <Link
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonDark} mt-10 w-fit`}
              >
                {t("Get directions")}
                <ExternalLink size={15} />
              </Link>
            </Reveal>

            <Reveal delay={0.15} className="min-h-[350px] lg:min-h-[490px]">
              <iframe
                title={t("Aman Mithila Seva Foundation registered office location")}
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[350px] w-full border-0 grayscale-[0.35] transition duration-700 hover:grayscale-0 lg:min-h-[490px]"
                allowFullScreen
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* FAQ                                                                */}
      {/* ------------------------------------------------------------------ */}

      <section
        id="faqs"
        className="relative overflow-hidden bg-[#321613] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32"
      >
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-[300px] w-[300px] rounded-full border border-white/[0.07]" />

        <div className="relative mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          {/* FAQ heading */}
          <div>
            <Reveal>
              <Eyebrow light>GOOD TO KNOW</Eyebrow>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-7 max-w-[430px] font-serif text-5xl leading-[1.04] tracking-[-0.04em] sm:text-6xl">
                {t("Frequently asked")}{" "}
                <span className="italic text-[#E09175]">{t("questions.")}</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-7 max-w-[370px] text-sm leading-7 text-white/60">
                {t("A few helpful answers to questions you may have about the foundation and how you can connect with us.")}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 flex items-center gap-3 text-sm text-[#F5BE3F]">
                <MessageCircle size={18} strokeWidth={1.5} />
                <span>{t("Still have a question?")}</span>
                <Link
                  href="#contact-form"
                  className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 transition hover:text-white"
                >
                  {t("Get in touch")}
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* FAQ accordion */}
          <div className="border-t border-white/20">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <Reveal key={faq.question} delay={index * 0.1} y={25}>
                  <div className="border-b border-white/20">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveFaq(isOpen ? null : index)
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-7 text-left"
                    >
                      <span className="flex items-start gap-5">
                        <span className="mt-1 font-serif text-lg text-[#F5BE3F]">
                          0{index + 1}
                        </span>
                        <span className="font-serif text-xl leading-snug text-white sm:text-2xl">
                          {t(faq.question)}
                        </span>
                      </span>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-[#F5BE3F] transition duration-300">
                        {isOpen ? (
                          <Minus size={16} />
                        ) : (
                          <Plus size={16} />
                        )}
                      </span>
                    </button>

                    <motion.div
                      initial={false}
                      animate={{
                        height: isOpen ? "auto" : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{
                        duration: reducedMotion ? 0 : 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-11 pr-10">
                        <p className="max-w-[620px] text-sm leading-7 text-white/65">
                          {index === 0 ? (
                            <>
                              {t("The foundation's registered office is located at")}{" "}
                              <strong>{address}</strong>.
                            </>
                          ) : typeof faq.answer === "string" ? (
                            t(faq.answer)
                          ) : (
                            faq.answer
                          )}
                        </p>

                        {faq.link && (
                          <Link
                            href={faq.link.href}
                            target={
                              faq.link.external ? "_blank" : undefined
                            }
                            rel={
                              faq.link.external
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5BE3F] transition hover:gap-4 hover:text-white"
                          >
                            {t(faq.link.label)}
                            {faq.link.external ? (
                              <ExternalLink size={13} />
                            ) : (
                              <ArrowUpRight size={14} />
                            )}
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* FINAL CTA                                                           */}
      {/* ------------------------------------------------------------------ */}

      <section className="relative overflow-hidden bg-[#F4EDE1] px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
        <div className="pointer-events-none absolute -left-24 -top-32 h-[380px] w-[380px] rounded-full border border-[#F5BE3F]/25" />
        <div className="pointer-events-none absolute -bottom-48 -right-20 h-[450px] w-[450px] rounded-full border border-[#F5BE3F]/25" />

        <div className="relative mx-auto max-w-[1000px] text-center">
          <Reveal>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#F5BE3F]/60 text-[#772523]">
              <HeartHandshake size={25} strokeWidth={1.4} />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Eyebrow>
              <span className="mx-auto">              {t("LET'S MAKE A DIFFERENCE")}</span>
            </Eyebrow>
          </Reveal>

          <Reveal delay={0.2}>
            <h2 className="mx-auto mt-7 max-w-[850px] font-serif text-5xl leading-[1.02] tracking-[-0.04em] text-[#321613] sm:text-7xl">
              {t("Change begins when")}{" "}
              <span className="italic text-[#772523]">{t("we come together.")}</span>
            </h2>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mx-auto mt-7 max-w-[550px] text-sm leading-7 text-[#735A53] sm:text-base">
              {t("Every conversation, every idea, and every helping hand can become part of something meaningful. We'd be glad to hear from you.")}
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="#contact-form" className={buttonDark}>
                {t("Get in touch")}
                <ArrowUpRight size={16} />
              </Link>

              <Link
                href="/get-involved/volunteer"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-[#E09175] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.13em] text-[#321613] transition hover:border-[#772523] hover:bg-[#772523] hover:text-white"
              >
                {t("Get involved")}
                <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
