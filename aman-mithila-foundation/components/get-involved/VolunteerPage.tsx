"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  HeartHandshake,
  Users,
  Stethoscope,
  Languages,
  Megaphone,
  ClipboardList,
  ShieldCheck,
  Heart,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  HandHeart,
  MapPin,
  MoveUpRight,
  Pause,
  Play,
} from "lucide-react";

import { OrganicFloat, Reveal } from "./MotionEffects";
import { useLanguage } from "@/lib/i18n";

/* --------------------------------------------------
   VOLUNTEER ROLES
-------------------------------------------------- */

const roles = [
  {
    icon: BookOpen,
    number: "01",
    title: "Education Support",
    description:
      "Potential support with learning resources, educational awareness and academic activities.",
    color: "#9B6841",
    background: "#F3E9DC",
  },
  {
    icon: Stethoscope,
    number: "02",
    title: "Healthcare Awareness",
    description:
      "Potential support for health-awareness communication and coordination with qualified professionals.",
    color: "#66816A",
    background: "#E8EFE5",
  },
  {
    icon: Users,
    number: "03",
    title: "Community Support",
    description:
      "Help with community engagement, coordination and understanding local needs.",
    color: "#A66D76",
    background: "#F4E7E7",
  },
  {
    icon: Languages,
    number: "04",
    title: "Content & Translation",
    description:
      "Support with writing, translation, communication and accessible information.",
    color: "#82719B",
    background: "#EEE9F4",
  },
  {
    icon: Megaphone,
    number: "05",
    title: "Digital & Outreach",
    description:
      "Potential assistance with digital communication, design and awareness materials.",
    color: "#B1843D",
    background: "#F6EEDB",
  },
  {
    icon: ClipboardList,
    number: "06",
    title: "Administration",
    description:
      "Support with documentation, research and organisational coordination.",
    color: "#547C87",
    background: "#E5EFF0",
  },
];

/* --------------------------------------------------
   VOLUNTEER PHOTO SLIDES
-------------------------------------------------- */

const volunteerSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1500&q=85",
    alt: "Volunteers working together around a table",
    category: "COMMUNITY PARTICIPATION",
    title: "Together, we can create change.",
    description:
      "People coming together, sharing ideas and supporting meaningful community work.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1500&q=85",
    alt: "Children participating in a learning activity",
    category: "EDUCATION SUPPORT",
    title: "Encouraging every young mind.",
    description:
      "Supporting learning, educational awareness and opportunities for children.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1500&q=85",
    alt: "People participating in community volunteering",
    category: "SOCIAL ENGAGEMENT",
    title: "Small efforts. Shared purpose.",
    description:
      "Building connections through participation, cooperation and local engagement.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1500&q=85",
    alt: "Volunteers helping with community activities",
    category: "VOLUNTEER ACTION",
    title: "Be part of something meaningful.",
    description:
      "Contributing time, skills and compassion towards community-focused objectives.",
  },
];

/* --------------------------------------------------
   REUSABLE SECTION LABEL
-------------------------------------------------- */

function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] ${
        light ? "text-[#D9BD82]" : "text-[#936C43]"
      }`}
    >
      <span
        className={`h-px w-8 ${
          light ? "bg-[#D9BD82]" : "bg-[#C49A52]"
        }`}
      />
      {children}
    </span>
  );
}

/* --------------------------------------------------
   VOLUNTEER IMAGE SLIDER
-------------------------------------------------- */

function VolunteerImageSlider() {
  const reducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlide = volunteerSlides[activeIndex];

  const nextSlide = () => {
    setActiveIndex((current) =>
      current === volunteerSlides.length - 1 ? 0 : current + 1
    );
  };

  const previousSlide = () => {
    setActiveIndex((current) =>
      current === 0 ? volunteerSlides.length - 1 : current - 1
    );
  };

  useEffect(() => {
    if (isPaused || reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) =>
        current === volunteerSlides.length - 1 ? 0 : current + 1
      );
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused, reducedMotion]);

  return (
    <div
      className="relative mx-auto w-full max-w-[590px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Decorative organic shapes */}
      <div className="absolute -right-7 -top-7 h-32 w-32 rounded-full border border-[#C49A52]/50" />
      <div className="absolute -bottom-7 -left-7 h-36 w-36 rounded-full bg-[#C49A52]/20 blur-2xl" />

      {/* Main organic image */}
      <div className="relative aspect-[4/4.5] overflow-hidden rounded-[48%_52%_42%_58%/42%_43%_57%_58%] border-[8px] border-white/30 bg-[#E8DDCE] shadow-[0_30px_80px_rgba(35,20,20,0.2)] sm:aspect-[4/4.1]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSlide.image}
            className="absolute inset-0"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.12, x: 35 }
            }
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, x: -25 }
            }
            transition={{
              duration: reducedMotion ? 0.2 : 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            drag={reducedMotion ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info) => {
              if (info.offset.x < -65) nextSlide();
              if (info.offset.x > 65) previousSlide();
            }}
          >
            <Image
              src={activeSlide.image}
              alt={activeSlide.alt}
              fill
              priority={activeIndex === 0}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="pointer-events-none object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#251713]/75 via-transparent to-[#251713]/5" />
          </motion.div>
        </AnimatePresence>

        {/* Image text */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-7 text-white sm:p-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45 }}
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F0CF91]">
                {activeSlide.category}
              </span>

              <h3 className="mt-3 max-w-sm font-serif text-3xl leading-tight sm:text-4xl">
                {activeSlide.title}
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-6 text-white/80">
                {activeSlide.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide count */}
        <div className="absolute right-7 top-7 z-20 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(volunteerSlides.length).padStart(2, "0")}
        </div>
      </div>

      {/* Floating badge */}
      <OrganicFloat
        className="absolute -left-5 top-[28%] z-20 sm:-left-10"
        amplitude={7}
        duration={5}
      >
        <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[#C49A52] text-[#351D32] shadow-xl sm:h-[90px] sm:w-[90px]">
          <div className="text-center">
            <HeartHandshake className="mx-auto mb-1" size={23} />
            <span className="text-[9px] font-bold uppercase tracking-wider">
              Together
            </span>
          </div>
        </div>
      </OrganicFloat>

      {/* Slider controls */}
      <div className="relative z-20 mt-7 flex items-center justify-between gap-5">
        <div className="flex items-center gap-2">
          {volunteerSlides.map((slide, index) => (
            <button
              key={slide.category}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show slide ${index + 1}`}
              aria-current={activeIndex === index}
              className={`h-[5px] rounded-full transition-all duration-500 ${
                activeIndex === index
                  ? "w-10 bg-[#C49A52]"
                  : "w-5 bg-[#351D32]/20 hover:bg-[#351D32]/50"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPaused((value) => !value)}
            aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#351D32]/20 text-[#351D32] transition hover:bg-[#351D32] hover:text-white"
          >
            {isPaused ? <Play size={15} /> : <Pause size={15} />}
          </button>

          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous image"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#351D32]/20 text-[#351D32] transition hover:bg-[#351D32] hover:text-white"
          >
            <ChevronLeft size={19} />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next image"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#351D32] text-white transition hover:bg-[#692D49]"
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------
   HERO
-------------------------------------------------- */

function VolunteerHero() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#F4EDE1] px-5 py-20 md:px-10 md:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-36 -top-32 h-[420px] w-[420px] rounded-full bg-[#F5BE3F]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-36 right-0 h-[420px] w-[420px] rounded-full bg-[#C49A52]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <SectionLabel>Volunteer with us</SectionLabel>

          <h1 className="mt-6 max-w-2xl font-serif text-5xl font-medium leading-[1.08] tracking-tight text-[#321613] sm:text-6xl lg:text-[76px]">
            Your time and skills can support a
            <span className="block italic text-[#986B42]">
              greater purpose.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-[#735A53]">
            Volunteering is an opportunity to share knowledge,
            contribute skills and support community-focused
            objectives with responsibility and respect.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="#volunteer-interest"
              className="group inline-flex items-center gap-3 rounded-full bg-[#351D32] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#692D49] hover:shadow-xl"
            >
              Explore volunteer interest
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-[#351D32]/20 px-7 py-4 text-sm font-semibold text-[#351D32] transition hover:bg-white"
            >
              About us
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Small trust note */}
          <div className="mt-12 flex items-center gap-4 border-t border-[#351D32]/10 pt-6">
            <div className="flex -space-x-3">
              {["#C49A52", "#A66D76", "#66816A"].map((color) => (
                <span
                  key={color}
                  className="h-9 w-9 rounded-full border-[3px] border-[#F4EDE1]"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>

            <p className="text-xs leading-5 text-[#735A53]">
              <span className="block font-semibold text-[#351D32]">
                Skills. Compassion. Participation.
              </span>
              Every contribution can make a difference.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <VolunteerImageSlider />
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------
   VOLUNTEER ROLES
-------------------------------------------------- */

function VolunteerRoles() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="bg-[#FCF8F1] px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-16 max-w-3xl text-center">
          <SectionLabel>Potential areas</SectionLabel>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#321613] sm:text-5xl md:text-6xl">
            Where could you
            <span className="block italic text-[#986B42]">
              contribute?
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#735A53] md:text-base">
            These are potential areas of volunteer contribution.
            Actual opportunities, availability and responsibilities
            will depend on programme readiness and approval.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((role, index) => {
            const Icon = role.icon;

            return (
              <Reveal
                key={role.title}
                delay={index * 0.07}
                className="h-full"
              >
                <motion.article
                  whileHover={
                    reducedMotion
                      ? undefined
                      : { y: -9, scale: 1.015 }
                  }
                  whileTap={{ scale: 0.99 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                  }}
                  className="group relative h-full overflow-hidden rounded-[22px] border border-[#E8DDCE] bg-white p-7 shadow-[0_8px_30px_rgba(50,22,19,0.035)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(50,22,19,0.10)]"
                >
                  {/* Hover background */}
                  <div
                    className="absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30"
                    style={{ backgroundColor: role.color }}
                  />

                  <div className="relative flex items-center justify-between">
                    <span className="font-serif text-3xl text-[#D7C6B3]">
                      {role.number}
                    </span>

                    <motion.div
                      whileHover={
                        reducedMotion
                          ? undefined
                          : { rotate: 12, scale: 1.12 }
                      }
                      className="flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300"
                      style={{ backgroundColor: role.background }}
                    >
                      <Icon
                        size={25}
                        style={{ color: role.color }}
                      />
                    </motion.div>
                  </div>

                  <h3 className="relative mt-8 font-serif text-2xl font-medium text-[#321613]">
                    {role.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-7 text-[#735A53]">
                    {role.description}
                  </p>

                  <div className="relative mt-7 flex items-center justify-between">
                    <span
                      className="h-[3px] w-10 rounded-full transition-all duration-500 group-hover:w-20"
                      style={{ backgroundColor: role.color }}
                    />

                    <ArrowUpRight
                      size={19}
                      className="text-[#9A8273] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------
   VOLUNTEER PROCESS
-------------------------------------------------- */

const processSteps = [
  {
    number: "01",
    title: "Express Interest",
    description: "Share your general interests and skills.",
    icon: HeartHandshake,
  },
  {
    number: "02",
    title: "Initial Review",
    description:
      "The foundation can review the enquiry when its process is operational.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Role Discussion",
    description:
      "Discuss suitability, expectations and any required checks.",
    icon: Users,
  },
  {
    number: "04",
    title: "Confirmation",
    description:
      "Participation begins only after responsibilities and arrangements are confirmed.",
    icon: ShieldCheck,
  },
];

function VolunteerProcess() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#F1E7D9] px-5 py-24 md:px-10 md:py-28">
      <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#C49A52]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-16 max-w-3xl text-center">
          <SectionLabel>How participation may work</SectionLabel>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#321613] sm:text-5xl md:text-6xl">
            A responsible
            <span className="block italic text-[#986B42]">
              volunteer journey.
            </span>
          </h2>
        </Reveal>

        <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connecting line */}
          <div className="absolute left-[12%] right-[12%] top-12 hidden h-px bg-[#C49A52]/50 lg:block" />

          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal
                key={step.number}
                delay={index * 0.12}
                className="h-full"
              >
                <motion.article
                  whileHover={
                    reducedMotion
                      ? undefined
                      : { y: -8 }
                  }
                  className="relative h-full rounded-[20px] border border-[#E2D3C1] bg-[#FCF8F1] p-7"
                >
                  <div className="relative z-10 flex h-[68px] w-[68px] items-center justify-center rounded-full border-[5px] border-[#F1E7D9] bg-[#351D32] text-[#E8C58A] shadow-lg">
                    <Icon size={25} />
                  </div>

                  <span className="mt-7 block text-xs font-bold tracking-[0.2em] text-[#B18B56]">
                    STEP {step.number}
                  </span>

                  <h3 className="mt-3 font-serif text-2xl text-[#321613]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#735A53]">
                    {step.description}
                  </p>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------
   VOLUNTEER INTEREST
-------------------------------------------------- */

function VolunteerInterest() {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const area = String(formData.get("area") ?? "");
    const location = String(formData.get("location") ?? "");
    const skills = String(formData.get("skills") ?? "");

    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          interest: "Volunteer enquiry",
          subject: "Volunteer interest",
          message: [
            `Location: ${location || "Not provided"}`,
            `Area of interest: ${area}`,
            "",
            "Skills and experience:",
            skills,
          ].join("\n"),
        }),
      });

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
        return;
      }

      if (!result?.message) {
        setSubmissionStatus({
          type: "error",
          message: "We received an unexpected response. Please try again.",
        });
        return;
      }

      form.reset();
      setSubmissionStatus({ type: "success", message: result.message });
    } catch (error) {
      console.error("Volunteer enquiry submission failed.", error);
      setSubmissionStatus({
        type: "error",
        message: "We couldn't connect. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="volunteer-interest"
      className="scroll-mt-20 bg-[#FCF8F1] px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <SectionLabel>{t("Volunteer interest")}</SectionLabel>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#321613] sm:text-5xl md:text-6xl">
            {t("Tell us about")}
            <span className="block italic text-[#986B42]">
              {t("your interest.")}
            </span>
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#735A53]">
            {t("Share a little about your interests and experience. Our team will review your enquiry and follow up with you.")}
          </p>

          <div className="mt-8 flex gap-4 rounded-2xl border border-[#E8DDCE] bg-[#F4EDE1] p-5">
            <ShieldCheck
              size={24}
              className="mt-1 shrink-0 text-[#7A5438]"
            />

            <div>
              <h3 className="font-semibold text-[#321613]">
                {t("Responsible participation")}
              </h3>

              <p className="mt-2 text-sm leading-7 text-[#735A53]">
                {t("Any role details or screening requirements will be discussed with you before an opportunity is confirmed.")}
              </p>
            </div>
          </div>

          {/* Organic secondary image */}
          <div className="relative mt-9 h-[270px] overflow-hidden rounded-[38%_62%_50%_50%/45%_40%_60%_55%]">
            <Image
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85"
              alt={t("People working together in a volunteering activity")}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#351D32]/40 to-transparent" />
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="rounded-[26px] border border-[#E8DDCE] bg-white p-6 shadow-[0_20px_60px_rgba(50,22,19,0.07)] sm:p-9">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <SectionLabel>{t("Get involved")}</SectionLabel>
                <h3 className="mt-3 font-serif text-3xl text-[#321613]">
                  {t("Volunteer Enquiry")}
                </h3>
              </div>

              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F4EDE1] text-[#692D49]">
                <HandHeart size={24} />
              </span>
            </div>

            <div className="mb-7 rounded-xl border border-[#E8DDCE] bg-[#F8F3EA] p-4">
              <p className="text-sm leading-6 text-[#735A53]">
                {t("Your enquiry will be sent to the foundation team for review. Please do not include sensitive personal information.")}
              </p>
            </div>

            <form className="grid gap-5" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="volunteer-name"
                  className="mb-2 block text-sm font-semibold text-[#321613]"
                >
                  {t("Full Name")}
                </label>
                <input
                  id="volunteer-name"
                  name="name"
                  placeholder={t("Enter your name")}
                  autoComplete="name"
                  maxLength={120}
                  required
                  className="w-full rounded-xl border border-[#E8DDCE] bg-[#F8F3EA] px-4 py-3.5 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-75"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="volunteer-email"
                    className="mb-2 block text-sm font-semibold text-[#321613]"
                  >
                    {t("Email Address")}
                  </label>
                  <input
                    id="volunteer-email"
                    name="email"
                    type="email"
                    placeholder={t("Enter your email")}
                    autoComplete="email"
                    maxLength={254}
                    required
                    className="w-full rounded-xl border border-[#E8DDCE] bg-[#F8F3EA] px-4 py-3.5 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-75"
                  />
                </div>

                <div>
                  <label
                    htmlFor="volunteer-phone"
                    className="mb-2 block text-sm font-semibold text-[#321613]"
                  >
                    {t("Phone Number")}
                  </label>
                  <input
                    id="volunteer-phone"
                    name="phone"
                    type="tel"
                    placeholder={t("Enter your phone")}
                    autoComplete="tel"
                    maxLength={40}
                    className="w-full rounded-xl border border-[#E8DDCE] bg-[#F8F3EA] px-4 py-3.5 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-75"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="volunteer-location"
                  className="mb-2 block text-sm font-semibold text-[#321613]"
                >
                  {t("City / State")}
                </label>
                <input
                  id="volunteer-location"
                  name="location"
                  placeholder={t("Enter your location")}
                  autoComplete="address-level2"
                  maxLength={120}
                  className="w-full rounded-xl border border-[#E8DDCE] bg-[#F8F3EA] px-4 py-3.5 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-75"
                />
              </div>

              <div>
                <label
                  htmlFor="volunteer-area"
                  className="mb-2 block text-sm font-semibold text-[#321613]"
                >
                  {t("Area of Interest")}
                </label>
                <select
                  id="volunteer-area"
                  name="area"
                  defaultValue=""
                  required
                  className="w-full rounded-xl border border-[#E8DDCE] bg-[#F8F3EA] px-4 py-3.5 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-75"
                >
                  <option value="" disabled>{t("Select an area")}</option>
                  <option value="Education">{t("Education")}</option>
                  <option value="Healthcare awareness">{t("Healthcare awareness")}</option>
                  <option value="Child welfare">{t("Child welfare")}</option>
                  <option value="Women's welfare">{t("Women's welfare")}</option>
                  <option value="Community support">{t("Community support")}</option>
                  <option value="Digital and communication">{t("Digital and communication")}</option>
                  <option value="Other">{t("Other")}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="volunteer-skills"
                  className="mb-2 block text-sm font-semibold text-[#321613]"
                >
                  {t("Skills and Experience")}
                </label>
                <textarea
                  id="volunteer-skills"
                  name="skills"
                  rows={4}
                  placeholder={t("Briefly describe your skills and interests")}
                  maxLength={4500}
                  required
                  className="w-full resize-none rounded-xl border border-[#E8DDCE] bg-[#F8F3EA] px-4 py-3.5 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-75"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#772523] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#321613] disabled:cursor-wait disabled:opacity-65"
              >
                {t(isSubmitting ? "Sending enquiry…" : "Send volunteer enquiry")}
                <ArrowRight size={17} />
              </button>

              {submissionStatus && (
                <p
                  role={submissionStatus.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`text-center text-sm leading-6 ${
                    submissionStatus.type === "success"
                      ? "text-[#244D26]"
                      : "text-[#772523]"
                  }`}
                >
                  {t(submissionStatus.message)}
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------
   BOTTOM CTA
-------------------------------------------------- */
function VolunteerBottomCTA() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#F4EDE1] py-16 sm:py-20">
      {/* Decorative organic shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#C49A52]/15 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#692D49]/10 blur-3xl"
      />

      <div className="relative mx-auto w-[min(calc(100%-32px),var(--container-width))]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] bg-[#351D32] px-7 py-10 text-white shadow-[0_24px_65px_rgba(53,29,50,0.16)] sm:px-12 sm:py-14 lg:px-16"
        >
          {/* Background decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-14 h-52 w-52 rounded-full border border-[#C49A52]/25"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-9 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C49A52]/35 bg-white/[0.06] px-4 py-2 text-[11px] font-semibold uppercase tracking-[2px] text-[#E2C58D]">
                <Sparkles size={14} />
                Be Part of the Journey
              </div>

              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-medium leading-tight tracking-tight text-[#FCF6E9] sm:text-4xl lg:text-5xl">
                Your time can help
                <span className="block italic text-[#D8B779]">
                  create meaningful change.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#E8DDCE]/85 sm:text-base">
                Share your skills, ideas and enthusiasm. Together, we can
                support initiatives that strengthen communities and create
                opportunities for a better tomorrow.
              </p>
            </div>

            <motion.div
              whileHover={reducedMotion ? undefined : { y: -5 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              className="shrink-0"
            >
              <Link
                href="/get-involved/partnerships"
                className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-[#C49A52] px-7 py-4 text-sm font-semibold text-[#351D32] shadow-lg shadow-black/10 transition-all duration-300 hover:bg-[#D8B779] hover:shadow-xl"
              >
                Explore Partnerships
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </div>

          {/* Bottom decorative line */}
          <div className="relative z-10 mt-10 flex items-center gap-3 border-t border-white/10 pt-6">
            <HeartHandshake size={20} className="shrink-0 text-[#D8B779]" />
            <p className="text-xs leading-6 text-[#E8DDCE]/70 sm:text-sm">
              Thank you for your interest in supporting the foundation&apos;s
              objectives.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------------------------
   PAGE
-------------------------------------------------- */

export default function VolunteerPage() {
  return (
    <main className="volunteer-page overflow-hidden bg-[#FCF8F1]">
      <VolunteerHero />
      <VolunteerRoles />
      <VolunteerProcess />
      <VolunteerInterest />
      <VolunteerBottomCTA />
    </main>
  );
}