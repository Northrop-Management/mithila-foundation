
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  HeartPulse,
  BookOpen,
  Baby,
  Users,
  HandHeart,
  Target,
  Globe2,
  Lightbulb,
  Sparkles,
  MoveRight,
} from "lucide-react";
import { programmes } from "@/src/data/programmes";
import { useLanguage } from "@/lib/i18n";

const iconMap = {
  HeartPulse,
  BookOpen,
  Baby,
  Users,
  HandHeart,
};

const priorities = [
  {
    icon: Target,
    number: "01",
    title: "Community First",
    description:
      "Understand community needs and develop initiatives around real priorities.",
  },
  {
    icon: Lightbulb,
    number: "02",
    title: "Awareness & Opportunity",
    description:
      "Encourage access to knowledge, information and opportunities.",
  },
  {
    icon: Globe2,
    number: "03",
    title: "Inclusive Development",
    description:
      "Explore ways to support dignity, participation and well-being across communities.",
  },
];

const heroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1600&q=85",
    alt: "People collaborating in a community setting",
    label: "Shared Purpose",
    title: "Building stronger communities together",
  },
  {
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=85",
    alt: "A group working together around a table",
    label: "Working Together",
    title: "Creating possibilities through collaboration",
  },
  {
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1600&q=85",
    alt: "Volunteers participating in community work",
    label: "Collective Action",
    title: "Every contribution can create an opportunity",
  },
];

const gallerySlides = [
  {
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=85",
    alt: "Students learning together in a classroom",
    title: "Learning & Education",
    subtitle: "Creating pathways to knowledge and opportunity",
  },
  {
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=85",
    alt: "Healthcare professional supporting a patient",
    title: "Health & Well-being",
    subtitle: "Encouraging awareness and access to care",
  },
  {
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1400&q=85",
    alt: "Children participating in a group activity",
    title: "Child Welfare",
    subtitle: "Supporting a nurturing environment for children",
  },
  {
    image:
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1400&q=85",
    alt: "People participating in a community initiative",
    title: "Community Support",
    subtitle: "Encouraging participation and collective progress",
  },
];

function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <span
      className={`inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[2.5px] ${
        light ? "text-[#E4C58E]" : "text-[#946B42]"
      }`}
    >
      <span
        className={`h-px w-8 ${
          light ? "bg-[#D8B77D]" : "bg-[#C49A52]"
        }`}
      />
      {typeof children === "string" ? t(children) : children}
    </span>
  );
}

function PhotoSlider({
  slides,
  variant = "hero",
}: {
  slides: {
    image: string;
    alt: string;
    label?: string;
    title: string;
    subtitle?: string;
  }[];
  variant?: "hero" | "gallery";
}) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();

  const next = () => {
    setActive((current) => (current + 1) % slides.length);
  };

  const previous = () => {
    setActive((current) => (current - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (reducedMotion) return;

    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5500);

    return () => window.clearInterval(interval);
  }, [reducedMotion, slides.length]);

  const isHero = variant === "hero";

  return (
    <div className="relative w-full">
      <div
        className={`relative isolate overflow-hidden ${
          isHero
            ? "aspect-[4/4.5] rounded-[42%_58%_48%_52%/39%_38%_62%_61%] sm:aspect-[5/5] lg:aspect-[5/5.4]"
            : "aspect-[16/10] rounded-[35px_8px_35px_8px] sm:aspect-[16/8]"
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{
              opacity: 0,
              scale: reducedMotion ? 1 : 1.08,
              x: reducedMotion ? 0 : 25,
            }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{
              opacity: 0,
              x: reducedMotion ? 0 : -20,
              scale: reducedMotion ? 1 : 1.02,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            drag={reducedMotion ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => {
              if (info.offset.x < -65) next();
              if (info.offset.x > 65) previous();
            }}
          >
            <Image
              src={slides[active].image}
              alt={t(slides[active].alt)}
              fill
              priority={isHero && active === 0}
              sizes={
                isHero
                  ? "(max-width: 768px) 100vw, 50vw"
                  : "(max-width: 768px) 100vw, 80vw"
              }
              className="pointer-events-none object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#241521]/75 via-[#241521]/5 to-transparent" />

            <div
              className={`absolute z-10 text-white ${
                isHero
                  ? "bottom-12 left-7 right-7 sm:bottom-16 sm:left-10"
                  : "bottom-6 left-6 right-6 sm:bottom-10 sm:left-10"
              }`}
            >
              {slides[active].label && (
                <span className="mb-3 block text-[10px] font-bold uppercase tracking-[2.5px] text-[#E8C990]">
                  {t(slides[active].label)}
                </span>
              )}

              <h3
                className={`max-w-[480px] font-[var(--font-heading,Georgia,serif)] leading-[1.15] ${
                  isHero
                    ? "text-2xl sm:text-3xl"
                    : "text-xl sm:text-3xl"
                }`}
              >
                {t(slides[active].title)}
              </h3>

              {slides[active].subtitle && (
                <p className="mt-2 text-sm text-white/80">
                  {t(slides[active].subtitle)}
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {isHero && (
          <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/20" />
        )}
      </div>

      <div
        className={`absolute z-20 flex items-center gap-3 ${
          isHero
            ? "bottom-0 right-0 translate-y-1/2"
            : "bottom-5 right-5"
        }`}
      >
        <button
          type="button"
          onClick={previous}
          aria-label={t("Previous image")}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8DDCE] bg-[#F7F2E9] text-[#492C40] shadow-lg transition hover:-translate-y-1 hover:bg-[#492C40] hover:text-white"
        >
          <ArrowLeft size={17} />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label={t("Next image")}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#492C40] text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#80533D]"
        >
          <ArrowRight size={17} />
        </button>
      </div>

      <div
        className={`absolute z-20 flex items-center gap-2 ${
          isHero ? "bottom-[-34px] left-5" : "bottom-[-28px] left-2"
        }`}
      >
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`${t("Show image")} ${index + 1}`}
            aria-current={active === index}
            className={`h-[5px] rounded-full transition-all duration-300 ${
              active === index
                ? "w-9 bg-[#A77B43]"
                : "w-4 bg-[#C9BBAA] hover:bg-[#80533D]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function ProgrammesPage() {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  return (
    <main className="overflow-hidden bg-[#F7F2E9] text-[#302A2B]">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#F4EDE1] py-20 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[430px] w-[430px] rounded-full border border-[#C49A52]/15" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[310px] w-[310px] rounded-full border border-[#C49A52]/20" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#E8DDCE]/40 blur-3xl" />

        <div className="relative mx-auto grid w-[min(calc(100%-40px),1200px)] items-center gap-14 md:w-[min(calc(100%-64px),1200px)] lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: reducedMotion ? 0 : 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.8 }}
          >
            <Eyebrow>What We Do</Eyebrow>

            <h1 className="mt-7 max-w-[650px] font-[var(--font-heading,Georgia,serif)] text-[clamp(2.8rem,5.5vw,5rem)] font-semibold leading-[1.08] tracking-[-1.8px] text-[#402039]">
              {t("Working Towards a More")}{" "}
              <span className="italic text-[#A77B43]">
                {t("Inclusive Tomorrow")}
              </span>
            </h1>

            <p className="mt-7 max-w-[560px] text-[15px] leading-[2] text-[#74676A] sm:text-base">
              {t("We aim to contribute to social well-being through proposed initiatives in healthcare, education, child welfare, women's welfare and community development.")}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <motion.a
                href="#our-programmes"
                whileHover={reducedMotion ? {} : { y: -4 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-sm bg-[#492C40] px-7 text-sm font-semibold text-white shadow-lg shadow-[#492C40]/10 transition-colors hover:bg-[#68445D]"
              >
                {t("Explore Focus Areas")} <ArrowRight size={18} />
              </motion.a>

              <motion.div
                whileHover={reducedMotion ? {} : { y: -3 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  href="/contact"
                  className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-sm border border-[#80533D]/50 px-7 text-sm font-semibold text-[#492C40] transition hover:border-[#492C40] hover:bg-[#492C40] hover:text-white"
                >
                  {t("Get in Touch")} <MoveRight size={17} />
                </Link>
              </motion.div>
            </div>

            <div className="mt-8 flex items-center gap-3 text-xs text-[#81736F]">
              <span className="h-2 w-2 rounded-full bg-[#C49A52]" />
              {t("Programme areas are planned and under development.")}
            </div>

            <div className="mt-12 flex items-center gap-5 border-t border-[#DCCDBB] pt-7">
              <div className="flex -space-x-3">
                {[
                  "photo-1534528741775-53994a69daeb",
                  "photo-1500648767791-00dcc994a43e",
                  "photo-1531123897727-8f129e1688ce",
                ].map((photo) => (
                  <div
                    key={photo}
                    className="relative h-10 w-10 overflow-hidden rounded-full border-[3px] border-[#F4EDE1]"
                  >
                    <Image
                      src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=100&q=80`}
                      alt={t("Community portrait")}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="max-w-[230px] text-xs leading-relaxed text-[#766B6B]">
                {t("A vision rooted in people, participation and shared progress.")}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              scale: reducedMotion ? 1 : 0.94,
              y: reducedMotion ? 0 : 25,
            }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 1, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[550px] px-2 pb-8 sm:px-5"
          >
            <div className="absolute -left-4 top-10 h-28 w-28 rounded-full bg-[#D7B77E]/20 blur-2xl" />
            <PhotoSlider slides={heroSlides} />

            <motion.div
              animate={
                reducedMotion
                  ? {}
                  : { y: [0, -10, 0], rotate: [0, 2, 0] }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-2 top-[15%] z-20 hidden rounded-[20px] border border-white/70 bg-[#FBF7F0]/95 p-4 shadow-xl shadow-[#492C40]/10 sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E9DCC9] text-[#80533D]">
                  <HandHeart size={22} />
                </div>
                <div>
                  <p className="font-[var(--font-heading,Georgia,serif)] text-lg text-[#492C40]">
                    {t("People First")}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-[#8C7C72]">
                    {t("Our guiding approach")}
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="absolute -bottom-1 right-2 z-20 rounded-full border border-[#DCCCB5] bg-[#F7F2E9] px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#806044] shadow-md">
              {t("Illustrative imagery")}
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative bg-[#FBF9F5] py-20 sm:py-28">
        <div className="mx-auto grid w-[min(calc(100%-40px),1150px)] gap-9 md:w-[min(calc(100%-64px),1150px)] lg:grid-cols-[1fr_0.85fr] lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <Eyebrow>Our Approach</Eyebrow>
            <h2 className="mt-5 max-w-[600px] font-[var(--font-heading,Georgia,serif)] text-[clamp(2.2rem,4.2vw,3.7rem)] font-semibold leading-[1.15] text-[#402039]">
              {t("Social development begins with")}{" "}
              <span className="italic text-[#A77B43]">
                {t("understanding people.")}
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="space-y-5 text-[15px] leading-[2] text-[#74696A]"
          >
            <p>
              {t("Aman Mithila Seva Foundation aims to work towards social development by exploring initiatives that address important community needs.")}
            </p>
            <p>
              {t("Our proposed focus areas reflect a commitment to education, health awareness, child welfare, women's well-being and community support. Activities will be developed responsibly, based on available resources, partnerships and applicable requirements.")}
            </p>
            <div className="flex items-center gap-3 pt-2 text-sm font-semibold text-[#80533D]">
              <span className="h-px w-10 bg-[#C49A52]" />
              {t("Purpose with responsibility")}
            </div>
          </motion.div>
        </div>
      </section>

      {/* VISUAL STORY / SECOND SLIDER */}
      <section className="overflow-hidden bg-[#EDE3D5] py-20 sm:py-24">
        <div className="mx-auto grid w-[min(calc(100%-40px),1150px)] items-center gap-12 md:w-[min(calc(100%-64px),1150px)] lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Eyebrow>Our Areas of Interest</Eyebrow>
            <h2 className="mt-5 font-[var(--font-heading,Georgia,serif)] text-[clamp(2.3rem,4vw,3.7rem)] font-semibold leading-[1.13] text-[#402039]">
              {t("Every community has a story worth supporting.")}
            </h2>
            <p className="mt-6 max-w-[420px] text-sm leading-[2] text-[#76696A]">
              {t("Our proposed work spans different aspects of social well-being. Explore the themes that shape our approach.")}
            </p>
            <div className="mt-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[1.5px] text-[#80533D]">
              <Sparkles size={17} />
              {t("A shared vision for progress")}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="px-1 pb-8 sm:px-2"
          >
            <PhotoSlider slides={gallerySlides} variant="gallery" />
            <p className="mt-9 text-center text-[10px] uppercase tracking-[1.5px] text-[#8A7970]">
              {t("Illustrative imagery · Swipe or use the arrows to explore")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section
        id="our-programmes"
        className="scroll-mt-24 bg-[#F7F2E9] py-20 sm:py-28"
      >
        <div className="mx-auto w-[min(calc(100%-40px),1200px)] md:w-[min(calc(100%-64px),1200px)]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-14 max-w-[740px] text-center"
          >
            <Eyebrow>Our Focus Areas</Eyebrow>
            <h2 className="mt-5 font-[var(--font-heading,Georgia,serif)] text-[clamp(2.2rem,4.2vw,3.7rem)] font-semibold leading-[1.15] text-[#402039]">
              {t("Areas Where We Aim to")}{" "}
              <span className="italic text-[#A77B43]">
                {t("Make a Difference")}
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-[600px] text-sm leading-[1.9] text-[#786D71]">
              {t("Explore the objectives and proposed activities of each focus area.")}
            </p>
          </motion.div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {programmes.map((programme, index) => {
              const Icon =
                iconMap[programme.icon as keyof typeof iconMap] || HandHeart;

              return (
                <motion.article
                  key={programme.slug}
                  initial={{
                    opacity: 0,
                    y: reducedMotion ? 0 : 35,
                  }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.65,
                    delay: reducedMotion ? 0 : (index % 3) * 0.1,
                  }}
                  whileHover={
                    reducedMotion
                      ? {}
                      : { y: -9, transition: { duration: 0.25 } }
                  }
                  className="group relative flex flex-col overflow-hidden rounded-[5px_35px_5px_5px] border border-[#E9DFD2] bg-[#FFFDFA] shadow-[0_12px_35px_rgba(64,32,57,0.045)] transition-shadow duration-500 hover:shadow-[0_24px_50px_rgba(64,32,57,0.12)]"
                >
                  <Link
                    href={`/our-work/${programme.slug}`}
                    aria-label={`${t("Explore")} ${t(programme.title)}`}
                    className="relative block aspect-[5/3.1] overflow-hidden"
                  >
                    <Image
                      src={programme.image}
                      alt={t(programme.title)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#2D1A2A]/45 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                    <span className="absolute left-5 top-5 flex h-10 min-w-10 items-center justify-center rounded-full bg-[#F7F2E9]/95 px-3 text-xs font-bold tracking-wider text-[#492C40] shadow-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <motion.span
                      whileHover={{ rotate: 45 }}
                      className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F2E9] text-[#492C40] transition-colors group-hover:bg-[#C49A52] group-hover:text-white"
                    >
                      <ArrowRight size={18} />
                    </motion.span>
                  </Link>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0E7DA] text-[#80533D] transition-all duration-300 group-hover:rotate-[-8deg] group-hover:bg-[#492C40] group-hover:text-white">
                        <Icon size={22} strokeWidth={1.7} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#A77B43]">
                        {t(programme.category)}
                      </span>
                    </div>

                    <h3 className="font-[var(--font-heading,Georgia,serif)] text-[25px] font-semibold leading-tight text-[#402039] transition-colors group-hover:text-[#80533D]">
                      {t(programme.title)}
                    </h3>

                    <p className="mt-3 flex-1 text-[13px] leading-[1.9] text-[#786D71]">
                      {t(programme.description)}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDE4D9] pt-5">
                      <span className="rounded-full bg-[#F1E8DA] px-3 py-2 text-[9px] font-bold uppercase tracking-[1.1px] text-[#8B673E]">
                        {t("Planned Programme")}
                      </span>

                      <Link
                        href={`/our-work/${programme.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#80533D] transition-all group-hover:gap-3"
                      >
                        {t("Explore")} <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs leading-relaxed text-[#8A7C73]">
            {t("These are proposed focus areas. Programme activities and implementation will depend on planning, resources and applicable requirements.")}
          </p>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="relative overflow-hidden bg-[#FBF9F5] py-20 sm:py-28">
        <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#E8DDCE]/50 blur-3xl" />

        <div className="relative mx-auto w-[min(calc(100%-40px),1150px)] md:w-[min(calc(100%-64px),1150px)]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <Eyebrow>Our Principles</Eyebrow>
            <h2 className="mt-5 font-[var(--font-heading,Georgia,serif)] text-[clamp(2.2rem,4.2vw,3.5rem)] font-semibold leading-tight text-[#402039]">
              {t("How We Aim to Serve Communities")}
            </h2>
          </motion.div>

          <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto w-full max-w-[480px] pb-7 pr-5"
            >
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-[48%_52%_8%_8%/38%_38%_12%_12%]">
                <Image
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85"
                  alt={t("People discussing ideas and working together")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>

              <motion.div
                animate={
                  reducedMotion ? {} : { y: [0, -9, 0], rotate: [0, 2, 0] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-1 -right-1 max-w-[230px] rounded-[4px_25px_4px_4px] border border-[#E8DDCE] bg-[#F7F2E9] p-5 shadow-xl"
              >
                <HandHeart className="mb-3 text-[#946B42]" size={25} />
                <p className="font-[var(--font-heading,Georgia,serif)] text-xl text-[#492C40]">
                  {t("Purposeful action")}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#82746F]">
                  {t("Guided by care, accountability and respect.")}
                </p>
              </motion.div>
            </motion.div>

            <div className="space-y-0">
              {[
                {
                  number: "01",
                  title: "Clear Objectives",
                  description:
                    "Define meaningful objectives and establish clear responsibilities for proposed activities.",
                },
                {
                  number: "02",
                  title: "Responsible Implementation",
                  description:
                    "Respect applicable laws, regulations and the practical requirements of each initiative.",
                },
                {
                  number: "03",
                  title: "Transparent Communication",
                  description:
                    "Encourage open communication, appropriate documentation and accountable processes.",
                },
                {
                  number: "04",
                  title: "Thoughtful Review",
                  description:
                    "Review plans, available resources and relevant considerations before making commitments.",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, x: reducedMotion ? 0 : 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.55,
                    delay: reducedMotion ? 0 : index * 0.1,
                  }}
                  className="group flex gap-5 border-b border-[#E9DFD2] py-7 first:pt-0 last:border-0"
                >
                  <span className="pt-1 font-[var(--font-heading,Georgia,serif)] text-2xl italic text-[#B48A54] transition-colors group-hover:text-[#492C40]">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-[var(--font-heading,Georgia,serif)] text-2xl font-semibold text-[#492C40]">
                      {t(item.title)}
                    </h3>
                    <p className="mt-2 max-w-[480px] text-sm leading-[1.9] text-[#786D71]">
                      {t(item.description)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRIORITIES */}
      <section className="bg-[#EDE3D5] py-20 sm:py-24">
        <div className="mx-auto w-[min(calc(100%-40px),1150px)] md:w-[min(calc(100%-64px),1150px)]">
          <div className="mx-auto mb-14 max-w-[700px] text-center">
            <Eyebrow>What Guides Us</Eyebrow>
            <h2 className="mt-5 font-[var(--font-heading,Georgia,serif)] text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-tight text-[#402039]">
              {t("The Values Behind Our Vision")}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {priorities.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  whileHover={reducedMotion ? {} : { y: -8 }}
                  className="group relative overflow-hidden border border-[#E2D4C2] bg-[#F9F5EE] p-8 transition-shadow duration-300 hover:shadow-xl hover:shadow-[#492C40]/10 sm:p-9"
                >
                  <span className="absolute -right-4 -top-8 font-[var(--font-heading,Georgia,serif)] text-[110px] leading-none text-[#EDE3D5] transition-colors group-hover:text-[#E6D8C6]">
                    {item.number}
                  </span>

                  <div className="relative z-10">
                    <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#EDE3D5] text-[#80533D] transition-all duration-300 group-hover:rotate-[-8deg] group-hover:bg-[#492C40] group-hover:text-white">
                      <Icon size={25} strokeWidth={1.6} />
                    </div>

                    <h3 className="font-[var(--font-heading,Georgia,serif)] text-[25px] font-semibold text-[#492C40]">
                      {t(item.title)}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.9] text-[#786D71]">
                      {t(item.description)}
                    </p>

                    <div className="mt-7 h-px w-12 bg-[#C49A52] transition-all duration-500 group-hover:w-24" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-[#351D32] py-20 sm:py-24">
        <div className="pointer-events-none absolute -right-20 -top-36 h-[420px] w-[420px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-5 -top-20 h-[300px] w-[300px] rounded-full border border-[#C49A52]/20" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-[360px] w-[360px] rounded-full bg-[#80533D]/20 blur-3xl" />

        <div className="relative mx-auto flex w-[min(calc(100%-40px),1150px)] flex-col items-start justify-between gap-10 md:w-[min(calc(100%-64px),1150px)] lg:flex-row lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-[700px]"
          >
            <Eyebrow light>Connect With Us</Eyebrow>
            <h2 className="mt-5 font-[var(--font-heading,Georgia,serif)] text-[clamp(2.3rem,4.2vw,3.8rem)] font-semibold leading-[1.13] text-white">
              {t("Interested in Supporting Our")}{" "}
              <span className="italic text-[#D9B77D]">{t("Purpose?")}</span>
            </h2>
            <p className="mt-5 max-w-[620px] text-sm leading-[2] text-[#E0D3DC]">
              {t("We welcome conversations with individuals, institutions and organisations interested in responsible social development.")}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            whileHover={reducedMotion ? {} : { y: -5 }}
            whileTap={{ scale: 0.97 }}
          >
            <Link
              href="/contact"
              className="inline-flex min-h-[56px] items-center justify-center gap-3 rounded-sm bg-[#E8D4B3] px-8 text-sm font-bold text-[#402039] shadow-xl shadow-black/10 transition-colors hover:bg-[#F4E7D3]"
            >
              {t("Contact the Foundation")} <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
