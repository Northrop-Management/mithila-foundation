"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

const slides = [
  {
    id: "foundation",
    eyebrow: "AMAN MITHILA SEVA FOUNDATION",
    title: "Together, We Can Build a Better Tomorrow.",
    description:
      "Working towards a society where compassion, opportunity and dignity create meaningful possibilities for everyone.",
    image:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=2000&q=90",
    primaryText: "Explore What We Do",
    primaryLink: "/programmes",
    secondaryText: "Our Mission",
    secondaryLink: "/about",
  },
  {
    id: "education",
    eyebrow: "EDUCATION & OPPORTUNITY",
    title: "Every Opportunity Begins With a Chance.",
    description:
      "Encouraging access to education, awareness and opportunities that help individuals and communities grow.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=2000&q=90",
    primaryText: "Explore Education",
    primaryLink: "/our-work/education",
    secondaryText: "Get Involved",
    secondaryLink: "/get-involved",
  },
  {
    id: "heritage",
    eyebrow: "OUR ROOTS, OUR IDENTITY",
    title: "Rooted in Mithila. Inspired by Humanity.",
    description:
      "Guided by our cultural roots and a shared commitment to social welfare across communities.",
    image:
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=2000&q=90",
    primaryText: "Discover Mithila",
    primaryLink: "/mithila-heritage",
    secondaryText: "Our Foundation",
    secondaryLink: "/about",
  },
];

const textTransition = {
  duration: 0.65,
  ease: [0.22, 1, 0.36, 1] as const,
};

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [manuallyPaused, setManuallyPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const reducedMotion = useReducedMotion();
  const activeSlide = slides[activeIndex];
  const isPaused = manuallyPaused || isHovered || hasFocus;

  const nextSlide = useCallback(() => {
    setActiveIndex((current) => (current + 1) % slides.length);
  }, []);

  const previousSlide = useCallback(() => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused || reducedMotion) return;

    const intervalId = window.setInterval(nextSlide, 6500);
    return () => window.clearInterval(intervalId);
  }, [isPaused, nextSlide, reducedMotion]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextSlide();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousSlide();
    }
  };

  return (
    <section
      aria-label="Foundation highlights"
      aria-roledescription="carousel"
      className="relative isolate flex h-[85svh] min-h-[600px] max-h-[900px] w-full items-center overflow-hidden bg-[#351D32] text-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget as Node | null,
          )
        ) {
          setHasFocus(false);
        }
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="absolute inset-0 -z-20">
        <AnimatePresence initial={false}>
          <motion.div
            key={activeSlide.id}
            className="absolute inset-0"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { clipPath: "circle(0% at 50% 50%)" }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { clipPath: "circle(150% at 50% 50%)" }
            }
            exit={{ opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 1.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1 }}
              animate={{ scale: reducedMotion ? 1 : 1.06 }}
              transition={{
                duration: reducedMotion ? 0 : 7,
                ease: "linear",
              }}
            >
              <Image
                src={activeSlide.image}
                alt=""
                fill
                priority={activeIndex === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#211321]/90 via-[#291b29]/65 to-[#291b29]/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#211321]/65 via-transparent to-black/10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 -z-10 hidden h-[650px] w-[650px] -translate-y-1/2 rounded-full border border-[#C49A52]/20 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 -z-10 hidden h-[500px] w-[500px] -translate-y-1/2 rounded-full border border-[#C49A52]/15 lg:block"
      />

      <div className="container relative z-10 mx-auto w-full px-6 pb-20 sm:px-10 lg:px-20">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSlide.id}
            aria-live="polite"
            aria-atomic="true"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.45 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...textTransition, delay: reducedMotion ? 0 : 0.1 }}
              className="mb-7 flex items-center gap-4"
            >
              <span className="h-px w-10 bg-[#C49A52]" />
              <span className="text-xs font-semibold tracking-[0.25em] text-[#E4BF7D] sm:text-sm">
                {activeSlide.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...textTransition, delay: reducedMotion ? 0 : 0.2 }}
              className="max-w-3xl font-serif text-5xl font-normal leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl xl:text-[82px]"
            >
              {activeSlide.title}
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...textTransition, delay: reducedMotion ? 0 : 0.32 }}
              className="mt-7 max-w-xl text-sm leading-8 text-white/85 sm:text-base lg:text-lg"
            >
              {activeSlide.description}
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...textTransition, delay: reducedMotion ? 0 : 0.44 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href={activeSlide.primaryLink}
                className="group inline-flex items-center gap-3 rounded-full bg-[#C49A52] px-7 py-4 text-sm font-semibold text-[#351D32] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E0B96F] focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {activeSlide.primaryText}
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href={activeSlide.secondaryLink}
                className="inline-flex items-center gap-2 rounded-full border border-white/50 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#C49A52] hover:bg-white/10 focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {activeSlide.secondaryText}
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={previousSlide}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur-md transition-all duration-300 hover:border-[#C49A52] hover:bg-[#C49A52] hover:text-[#351D32] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white sm:left-7 sm:h-14 sm:w-14"
      >
        <ChevronLeft size={25} />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur-md transition-all duration-300 hover:border-[#C49A52] hover:bg-[#C49A52] hover:text-[#351D32] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white sm:right-7 sm:h-14 sm:w-14"
      >
        <ChevronRight size={25} />
      </button>

      <div className="absolute bottom-6 left-0 right-0 z-20">
        <div className="container mx-auto flex items-center justify-between px-6 sm:px-10 lg:px-20">
          <div className="flex items-center gap-3" aria-label="Slide number">
            <span className="font-serif text-2xl text-[#E4BF7D]">
              0{activeIndex + 1}
            </span>
            <span className="h-px w-10 bg-white/40" />
            <span className="text-xs tracking-widest text-white/70">
              0{slides.length}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to slide ${index + 1}: ${slide.eyebrow}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className="group flex h-8 items-center focus-visible:outline-[2px] focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span
                  aria-hidden="true"
                  className={`block h-1 rounded-full transition-all duration-500 ${
                    activeIndex === index
                      ? "w-10 bg-[#C49A52]"
                      : "w-5 bg-white/50 group-hover:bg-white"
                  }`}
                />
              </button>
            ))}
          </div>

          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setManuallyPaused((paused) => !paused)}
              aria-label={
                manuallyPaused
                  ? "Resume automatic slide rotation"
                  : "Pause automatic slide rotation"
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 hover:border-[#C49A52] hover:text-[#E4BF7D] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {manuallyPaused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          )}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="text-[9px] tracking-[0.3em] text-white/70">SCROLL</span>
        <span className="h-8 w-px bg-[#C49A52]" />
      </div>
    </section>
  );
}
