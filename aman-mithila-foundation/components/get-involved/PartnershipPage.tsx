
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { Reveal, OrganicFloat } from "./MotionEffects";
import { useLanguage } from "@/lib/i18n";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  GraduationCap,
  HeartPulse,
  Handshake,
  Users,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  MoveUpRight,
} from "lucide-react";

const partnershipTypes = [
  {
    icon: Building2,
    number: "01",
    title: "Institutional Partnerships",
    description:
      "Explore potential collaboration with organisations whose objectives align with social welfare.",
    tag: "Organisations",
  },
  {
    icon: GraduationCap,
    number: "02",
    title: "Educational Partnerships",
    description:
      "Explore knowledge-sharing and educational collaboration with schools, colleges and learning institutions.",
    tag: "Education",
  },
  {
    icon: HeartPulse,
    number: "03",
    title: "Healthcare Partnerships",
    description:
      "Explore potential collaboration with qualified healthcare professionals and appropriate institutions.",
    tag: "Healthcare",
  },
  {
    icon: Users,
    number: "04",
    title: "Community Partnerships",
    description:
      "Build conversations with community groups and organisations familiar with local needs.",
    tag: "Community",
  },
  {
    icon: Lightbulb,
    number: "05",
    title: "Knowledge Partnerships",
    description:
      "Exchange expertise, research, ideas and resources relevant to social development.",
    tag: "Knowledge",
  },
  {
    icon: Handshake,
    number: "06",
    title: "Corporate Collaboration",
    description:
      "Discuss possible areas of collaboration, subject to legal, operational and organisational review.",
    tag: "Collaboration",
  },
];

const heroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1500&q=85",
    alt: "People working together on a collaborative project",
    eyebrow: "Shared purpose, collective action",
    title: "Better Together",
  },
  {
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1500&q=85",
    alt: "Team members sharing ideas around a table",
    eyebrow: "Ideas become possibilities",
    title: "Ideas in Action",
  },
  {
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1500&q=85",
    alt: "People collaborating in a community initiative",
    eyebrow: "Working towards stronger communities",
    title: "Together We Grow",
  },
];

const collaborationImages = [
  {
    src: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85",
    alt: "People planning a collaborative initiative",
  },
  {
    src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85",
    alt: "Colleagues discussing ideas",
  },
  {
    src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=85",
    alt: "People working together",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#8B594A]">
      <span className="h-px w-8 bg-[#B78A4A]" />
      {children}
    </span>
  );
}

function OrganicImage({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative isolate overflow-hidden ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.06]"
      />
    </div>
  );
}

export default function PartnershipPage() {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCollage, setActiveCollage] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handlePartnershipSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const organization = String(formData.get("organization") ?? "");
    const partnershipType = String(formData.get("partnershipType") ?? "");
    const proposal = String(formData.get("message") ?? "");

    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          interest: "Partnership enquiry",
          subject: "Partnership enquiry",
          message: [
            `Organisation: ${organization}`,
            `Partnership type: ${partnershipType}`,
            "",
            "Proposal / message:",
            proposal,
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
      console.error("Partnership enquiry submission failed.", error);
      setSubmissionStatus({
        type: "error",
        message: "We couldn't connect. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (current) =>
        (current - 1 + heroSlides.length) % heroSlides.length
    );
  };

  const nextCollageImage = () => {
    setActiveCollage(
      (current) => (current + 1) % collaborationImages.length
    );
  };

  const slide = heroSlides[activeSlide];

  return (
    <main className="overflow-hidden bg-[#FCF8F1] text-[#35231F]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#F4EDE1]">
        <div className="pointer-events-none absolute -left-40 -top-36 h-[440px] w-[440px] rounded-full bg-[#D9B77B]/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-[400px] w-[400px] rounded-full bg-[#668568]/15 blur-[100px]" />

        <OrganicFloat
          className="pointer-events-none absolute right-[38%] top-10 h-20 w-20"
          amplitude={9}
          duration={8}
        >
          <div className="h-full w-full rounded-full border border-[#B78A4A]/30" />
        </OrganicFloat>

        <div className="relative mx-auto grid min-h-[690px] max-w-[1400px] grid-cols-2 items-center gap-14 px-8 py-24 lg:px-16 max-md:grid-cols-1 max-md:gap-12 max-md:py-16">

          <Reveal className="relative z-10 max-w-[610px]">
            <SectionLabel>Partnerships & Collaboration</SectionLabel>

            <h1 className="mt-7 font-[var(--font-heading)] text-[clamp(44px,6vw,78px)] font-medium leading-[1.04] tracking-[-2px] text-[#351D32]">
              Creating
              <span className="block italic text-[#8A5148]">
                possibilities
              </span>
              through collaboration.
            </h1>

            <p className="mt-7 max-w-[510px] text-[15px] leading-[2] text-[#75645C]">
              Meaningful social change can grow when people,
              institutions and communities bring their knowledge,
              experience and ideas together.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <motion.div
                whileHover={reducedMotion ? undefined : { y: -4 }}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              >
                <Link
                  href="#partnership-enquiry"
                  className="inline-flex min-h-[54px] items-center gap-3 rounded-full bg-[#351D32] px-7 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(53,29,50,0.18)] transition-colors hover:bg-[#572D4D]"
                >
                  Explore Collaboration
                  <ArrowUpRight size={17} />
                </Link>
              </motion.div>

              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#6E5148]"
              >
                About the Foundation
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="mt-14 flex items-center gap-4 border-t border-[#D9CBB9] pt-6">
              <div className="flex -space-x-3">
                {["A", "C", "P"].map((letter, index) => (
                  <div
                    key={letter}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#F4EDE1] bg-[#351D32] text-xs font-semibold text-white"
                    style={{
                      backgroundColor: ["#351D32", "#789078", "#B78A4A"][index],
                    }}
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <p className="max-w-[230px] text-xs leading-6 text-[#806D62]">
                Different perspectives. A shared commitment to
                community wellbeing.
              </p>
            </div>
          </Reveal>

          {/* HERO IMAGE SLIDER */}
          <Reveal delay={0.15} className="relative mx-auto w-full max-w-[570px]">
            <div className="relative mx-auto aspect-[0.91] w-full max-w-[510px]">

              <OrganicFloat
                className="absolute -right-8 -top-8 z-0 h-40 w-40"
                amplitude={10}
                duration={9}
              >
                <div className="h-full w-full rounded-full border border-[#B78A4A]/40" />
              </OrganicFloat>

              <div className="absolute -bottom-8 -left-8 z-0 h-52 w-52 rounded-full bg-[#D9B77B]/30 blur-3xl" />

              <motion.div
                className="absolute inset-0 overflow-hidden rounded-[46%_54%_42%_58%/42%_39%_61%_58%] shadow-[0_30px_80px_rgba(53,29,50,0.18)]"
                drag={reducedMotion ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -55) nextSlide();
                  if (info.offset.x > 55) previousSlide();
                }}
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide}
                    className="absolute inset-0"
                    initial={
                      reducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 1.1, x: 35 }
                    }
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={
                      reducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.96, x: -25 }
                    }
                    transition={{
                      duration: reducedMotion ? 0.15 : 0.75,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      priority={activeSlide === 0}
                      sizes="(max-width: 768px) 90vw, 45vw"
                      draggable={false}
                      className="pointer-events-none select-none object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#241322]/65 via-transparent to-transparent" />

                    <div className="absolute bottom-14 left-10 right-10 text-white">
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E8C98C]">
                        {slide.eyebrow}
                      </p>
                      <h2 className="mt-2 font-[var(--font-heading)] text-4xl font-medium italic">
                        {slide.title}
                      </h2>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Floating image badge */}
              <motion.div
                animate={
                  reducedMotion
                    ? undefined
                    : { y: [0, -9, 0], rotate: [0, 2, 0] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-2 -left-7 z-20 flex items-center gap-3 rounded-2xl border border-white/70 bg-[#FCF8F1]/95 p-4 shadow-xl backdrop-blur"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E9E0CF] text-[#6E493D]">
                  <Handshake size={22} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#351D32]">
                    Shared purpose
                  </p>
                  <p className="mt-1 text-[10px] text-[#8B786D]">
                    Collaboration starts here
                  </p>
                </div>
              </motion.div>

              {/* Slider controls */}
              <div className="absolute -bottom-16 right-5 z-20 flex items-center gap-3">
                <span className="mr-2 text-xs font-medium tabular-nums text-[#806D62]">
                  0{activeSlide + 1}
                  <span className="mx-2 text-[#B7A99A]">/</span>
                  0{heroSlides.length}
                </span>

                <button
                  type="button"
                  onClick={previousSlide}
                  aria-label="Previous image"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#CFC0AD] text-[#351D32] transition-all hover:bg-[#351D32] hover:text-white"
                >
                  <ArrowLeft size={17} />
                </button>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next image"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#351D32] text-white transition-all hover:bg-[#6B3C5E]"
                >
                  <ArrowRight size={17} />
                </button>
              </div>

              <div className="absolute -right-4 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-2">
                {heroSlides.map((item, index) => (
                  <button
                    key={item.title}
                    type="button"
                    aria-label={`Show slide ${index + 1}`}
                    aria-pressed={activeSlide === index}
                    onClick={() => setActiveSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeSlide === index
                        ? "h-8 w-2 bg-[#8B594A]"
                        : "w-2 bg-[#BDAA96] hover:bg-[#8B594A]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PARTNERSHIP AREAS */}
      <section className="relative bg-[#FCF8F1] px-6 py-28 lg:px-12">
        <div className="mx-auto max-w-[1250px]">
          <Reveal className="mx-auto mb-16 max-w-[720px] text-center">
            <SectionLabel>Potential Collaboration Areas</SectionLabel>
            <h2 className="mt-5 font-[var(--font-heading)] text-[clamp(36px,4.5vw,58px)] font-medium leading-tight text-[#351D32]">
              Different strengths.
              <span className="block italic text-[#8A5148]">
                One shared purpose.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-[600px] text-sm leading-8 text-[#806D62]">
              The following are possible collaboration categories,
              not existing or confirmed partnerships. Each opportunity
              would be considered according to its suitability and readiness.
            </p>
          </Reveal>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1"
          >
            {partnershipTypes.map((item) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.number}
                  variants={itemVariants}
                  whileHover={
                    reducedMotion
                      ? undefined
                      : { y: -8, transition: { duration: 0.25 } }
                  }
                  className="group relative min-h-[265px] overflow-hidden rounded-[22px] border border-[#E9DED0] bg-white/70 p-8 transition-shadow duration-500 hover:border-[#C5A77D] hover:shadow-[0_24px_55px_rgba(53,29,50,0.09)]"
                >
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#E8DDCE]/50 transition-transform duration-700 group-hover:scale-150" />

                  <div className="relative z-10 flex items-start justify-between">
                    <motion.div
                      whileHover={
                        reducedMotion
                          ? undefined
                          : { rotate: -8, scale: 1.08 }
                      }
                      className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1E9DC] text-[#774B43] transition-colors group-hover:bg-[#351D32] group-hover:text-white"
                    >
                      <Icon size={25} strokeWidth={1.6} />
                    </motion.div>
                    <span className="font-[var(--font-heading)] text-2xl text-[#C8B59C]">
                      {item.number}
                    </span>
                  </div>

                  <div className="relative z-10 mt-8">
                    <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#9A806C]">
                      {item.tag}
                    </span>
                    <h3 className="mt-2 font-[var(--font-heading)] text-[25px] font-medium text-[#351D32]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[13px] leading-[1.9] text-[#806D62]">
                      {item.description}
                    </p>
                  </div>

                  <MoveUpRight
                    size={18}
                    className="absolute bottom-7 right-7 text-[#B78A4A] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                  />
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* APPROACH / IMAGE SLIDER */}
      <section className="relative overflow-hidden bg-[#F0E9DE] px-6 py-24 lg:px-12">
        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#C8A56A]/15 blur-[90px]" />

        <div className="relative mx-auto grid max-w-[1250px] grid-cols-2 items-center gap-20 max-lg:gap-12 max-md:grid-cols-1">
          <Reveal className="relative">
            <div className="relative mx-auto h-[540px] max-w-[500px] max-sm:h-[420px]">

              <OrganicFloat
                className="absolute left-0 top-0 h-[88%] w-[83%]"
                amplitude={4}
                duration={8}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCollage}
                    initial={
                      reducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 1.08, rotate: 2 }
                    }
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.95, rotate: -2 }}
                    transition={{ duration: reducedMotion ? 0.15 : 0.65 }}
                    className="absolute inset-0 overflow-hidden rounded-[48%_52%_40%_60%/42%_40%_60%_58%] shadow-[0_25px_65px_rgba(53,29,50,0.16)]"
                  >
                    <Image
                      src={collaborationImages[activeCollage].src}
                      alt={collaborationImages[activeCollage].alt}
                      fill
                      sizes="(max-width: 768px) 90vw, 40vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </OrganicFloat>

              <motion.div
                animate={
                  reducedMotion
                    ? undefined
                    : { y: [0, 10, 0], rotate: [4, 2, 4] }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-1 right-0 h-[205px] w-[185px] overflow-hidden rounded-[42%_58%_56%_44%/52%_43%_57%_48%] border-[7px] border-[#F0E9DE] shadow-xl max-sm:h-[155px] max-sm:w-[145px]"
              >
                <Image
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=85"
                  alt="A group of people connecting"
                  fill
                  sizes="185px"
                  className="object-cover"
                />
              </motion.div>

              <div className="absolute -bottom-8 left-6 z-10 flex items-center gap-3 rounded-2xl bg-[#351D32] px-5 py-4 text-white shadow-xl">
                <Sparkles size={20} className="text-[#D8B77B]" />
                <div>
                  <p className="text-xs font-semibold">Shared knowledge</p>
                  <p className="mt-1 text-[10px] text-white/60">
                    A foundation for collaboration
                  </p>
                </div>
              </div>

              <div className="absolute right-0 top-8 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={nextCollageImage}
                  aria-label="Show next collaboration photo"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#BCA98F] bg-[#FCF8F1] text-[#351D32] shadow-md transition hover:bg-[#351D32] hover:text-white"
                >
                  <ArrowRight size={19} />
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <SectionLabel>Our Approach</SectionLabel>

            <h2 className="mt-6 font-[var(--font-heading)] text-[clamp(38px,4.5vw,58px)] font-medium leading-[1.12] text-[#351D32]">
              Collaboration built on
              <span className="block italic text-[#8A5148]">
                clarity and trust.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-[2] text-[#806D62]">
              Every potential partnership should begin with a clear
              understanding of objectives, roles, responsibilities
              and applicable legal requirements.
            </p>

            <div className="mt-9 space-y-5">
              {[
                "Clear objectives and written responsibilities",
                "Respect for applicable laws and regulations",
                "Transparent communication and documentation",
                "Appropriate review before commitments are made",
              ].map((text, index) => (
                <motion.div
                  key={text}
                  initial={
                    reducedMotion
                      ? undefined
                      : { opacity: 0, x: 20 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.55 }}
                  className="flex items-center gap-4 border-b border-[#DCCFC0] pb-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E4D9C8] text-[#6F493E]">
                    <ShieldCheck size={18} />
                  </div>
                  <p className="text-sm font-medium text-[#4C3933]">
                    {text}
                  </p>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ENQUIRY SECTION */}
      <section
        id="partnership-enquiry"
        className="bg-[#FCF8F1] px-6 py-28 lg:px-12"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-[0.85fr_1.15fr] items-start gap-16 max-lg:grid-cols-1">

          <Reveal>
            <SectionLabel>{t("Partnership Enquiry")}</SectionLabel>

            <h2 className="mt-6 font-[var(--font-heading)] text-[clamp(38px,4.5vw,58px)] font-medium leading-[1.12] text-[#351D32]">
              {t("Let's explore a")}
              <span className="block italic text-[#8A5148]">
                {t("shared opportunity.")}
              </span>
            </h2>

            <p className="mt-6 text-sm leading-[2] text-[#806D62]">
              {t("Organisations and institutions interested in exploring potential collaboration can review this planned enquiry form as a preview of the information intended to be collected.")}
            </p>

            <div className="mt-9 overflow-hidden rounded-[24px] bg-[#F0E9DE] p-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E2D5C3] text-[#704A40]">
                  <Building2 size={23} />
                </div>
                <div>
                  <h3 className="font-semibold text-[#351D32]">
                    {t("Registered Office")}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#806D62]">
                    C-1, Kalkaji, Nehru Place, South Delhi,
                    New Delhi, Delhi 110019
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-start gap-3 text-xs leading-6 text-[#88766B]">
              <ShieldCheck size={19} className="mt-0.5 shrink-0 text-[#789078]" />
              <p>
                {t("Our team will review it and contact you using the details provided.")}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-[28px] border border-[#E8DED1] bg-white p-8 shadow-[0_25px_70px_rgba(53,29,50,0.08)] max-sm:p-5">
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A17B50]">
                    {t("Get in touch")}
                  </span>
                  <h3 className="mt-2 font-[var(--font-heading)] text-3xl text-[#351D32]">
                    {t("Partnership Enquiry")}
                  </h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0E9DE] text-[#765047]">
                  <Handshake size={23} />
                </div>
              </div>

              <div className="mb-6 rounded-xl border border-[#E8DED1] bg-[#FAF6EF] p-4 text-xs leading-6 text-[#806D62]">
                {t("Your enquiry will be sent to the foundation team for review. Please do not include sensitive personal information.")}
              </div>

              <form className="space-y-5" onSubmit={handlePartnershipSubmit}>
                {[
                  {
                    id: "partner-organisation",
                    name: "organization",
                    label: "Organisation Name",
                    placeholder: "Enter organisation name",
                    type: "text",
                    maxLength: 160,
                  },
                  {
                    id: "partner-name",
                    name: "name",
                    label: "Contact Person",
                    placeholder: "Enter contact person's name",
                    type: "text",
                    maxLength: 120,
                  },
                  {
                    id: "partner-email",
                    name: "email",
                    label: "Business Email",
                    placeholder: "Enter business email",
                    type: "email",
                    maxLength: 254,
                  },
                ].map((field) => (
                  <div key={field.id}>
                    <label
                      htmlFor={field.id}
                      className="mb-2 block text-xs font-semibold text-[#4C3933]"
                    >
                      {t(field.label)}
                    </label>
                    <input
                      id={field.id}
                      name={field.name}
                      type={field.type}
                      placeholder={t(field.placeholder)}
                      autoComplete={
                        field.name === "email"
                          ? "email"
                          : field.name === "name"
                            ? "name"
                            : "organization"
                      }
                      maxLength={field.maxLength}
                      required
                      className="w-full rounded-xl border border-[#E7DDD0] bg-[#F8F4ED] px-4 py-3.5 text-sm text-[#4C3933] outline-none placeholder:text-[#A99B8D] disabled:cursor-not-allowed disabled:opacity-80"
                    />
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="partner-type"
                    className="mb-2 block text-xs font-semibold text-[#4C3933]"
                  >
                    {t("Partnership Type")}
                  </label>
                  <select
                    id="partner-type"
                    name="partnershipType"
                    defaultValue=""
                    required
                    className="w-full rounded-xl border border-[#E7DDD0] bg-[#F8F4ED] px-4 py-3.5 text-sm text-[#806D62] outline-none disabled:cursor-not-allowed"
                  >
                    <option value="" disabled>{t("Select partnership type")}</option>
                    <option value="Institutional">{t("Institutional")}</option>
                    <option value="Educational">{t("Educational")}</option>
                    <option value="Healthcare">{t("Healthcare")}</option>
                    <option value="Community">{t("Community")}</option>
                    <option value="Knowledge sharing">{t("Knowledge sharing")}</option>
                    <option value="Corporate collaboration">{t("Corporate collaboration")}</option>
                    <option value="Other">{t("Other")}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="partner-message"
                    className="mb-2 block text-xs font-semibold text-[#4C3933]"
                  >
                    {t("Proposal / Message")}
                  </label>
                  <textarea
                    id="partner-message"
                    name="message"
                    rows={4}
                    placeholder={t("Briefly describe your proposed collaboration")}
                    maxLength={4500}
                    required
                    className="w-full resize-none rounded-xl border border-[#E7DDD0] bg-[#F8F4ED] px-4 py-3.5 text-sm text-[#4C3933] outline-none placeholder:text-[#A99B8D] disabled:cursor-not-allowed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex min-h-[54px] w-full items-center justify-center gap-3 rounded-full bg-[#351D32] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#772523] disabled:cursor-wait disabled:opacity-65"
                >
                  {t(isSubmitting ? "Sending enquiry…" : "Send partnership enquiry")}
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

      {/* BOTTOM CTA */}
      <section className="relative isolate overflow-hidden bg-[#351D32] px-6 py-24 text-center text-white lg:px-12">
        <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-32 -bottom-48 h-[450px] w-[450px] rounded-full bg-[#8B594A]/25 blur-[80px]" />

        <OrganicFloat
          className="pointer-events-none absolute right-[16%] top-10 h-20 w-20"
          amplitude={8}
          duration={8}
        >
          <div className="h-full w-full rounded-full border border-[#D9B77B]/30" />
        </OrganicFloat>

        <Reveal className="relative mx-auto max-w-[750px]">
          <SectionLabel>Take the Next Step</SectionLabel>

          <h2 className="mt-6 font-[var(--font-heading)] text-[clamp(38px,5vw,62px)] font-medium leading-tight">
            Meaningful change
            <span className="block italic text-[#D9B77B]">
              begins with shared purpose.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-[590px] text-sm leading-8 text-white/70">
            Discover the foundation&apos;s objectives, proposed focus areas
            and the values that guide its work.
          </p>

          <motion.div
            whileHover={reducedMotion ? undefined : { y: -4 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            className="mt-9 inline-block"
          >
            <Link
              href="/about"
              className="inline-flex min-h-[55px] items-center gap-3 rounded-full bg-[#D9B77B] px-8 text-sm font-bold text-[#351D32] shadow-lg transition-colors hover:bg-[#E8CC98]"
            >
              About the Foundation
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        </Reveal>
      </section>
    </main>
  );
}
