
"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const stories = [
  {
    id: 1,
    title: "Our Chairperson's keynote address at AVPN Global Conference.",
    category: "Leadership & Impact",
    image: "/images/home/stories/chairperson-global-conference.webp",
  },
  {
    id: 2,
    title: "When we empower families, we transform the nation.",
    category: "Community Development",
    image: "/images/home/stories/community-development.webp",
  },
  {
    id: 3,
    title: "Building brighter futures through education and opportunity.",
    category: "Education",
    image:
      "/images/home/stories/education-opportunity.jpeg",
  },
  {
    id: 4,
    title: "Empowering women to create stronger communities.",
    category: "Women Empowerment",
    image:
      "/images/home/stories/women-empowerment.jpg",
  },
  {
    id: 5,
    title: "Creating healthier communities through accessible healthcare.",
    category: "Healthcare",
    image:
      "/images/home/stories/community-healthcare.jpg",
  },
];

export default function ChangeStoriesSection() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const activeStory = stories[activeIndex];

  const previousStory =
    stories[(activeIndex - 1 + stories.length) % stories.length];

  const nextStory = stories[(activeIndex + 1) % stories.length];

  const showNext = () => {
    setActiveIndex((prev) => (prev + 1) % stories.length);
  };

  const showPrevious = () => {
    setActiveIndex(
      (prev) => (prev - 1 + stories.length) % stories.length,
    );
  };

  return (
    <section
      id="focus-stories"
      aria-labelledby="change-stories-heading"
      className="relative isolate overflow-hidden bg-home-ivory px-5 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1180px]">
        <motion.header
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reducedMotion ? 0 : 0.7 }}
          className="mx-auto mb-8 max-w-2xl text-center sm:mb-12"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-home-burgundy">
            {t("Stories from our community")}
          </span>
          <h2
            id="change-stories-heading"
            className="mt-3 font-serif text-[clamp(2rem,4vw,3.25rem)] font-normal leading-tight tracking-wide text-home-plum"
          >
            {t("See How Lives Are Changing")}
          </h2>
        </motion.header>

        <div className="relative mx-auto max-w-[1080px] px-11 py-5 sm:px-14 md:px-0 md:py-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 hidden aspect-square w-[min(65vw,590px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-home-sand md:block"
          />

          <button
            type="button"
            onClick={showPrevious}
            aria-label={`${t("Show previous story")}: ${t(previousStory.title)}`}
            className="group absolute left-0 top-1/2 z-10 hidden w-[22%] -translate-y-1/2 overflow-hidden rounded-2xl shadow-[0_12px_30px_rgba(53,29,50,0.15)] transition duration-300 hover:scale-[1.03] focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-home-gold md:block"
          >
            <div className="relative aspect-[1.18/1]">
              <Image
                src={previousStory.image}
                alt=""
                fill
                sizes="22vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-home-plum/20 transition-colors group-hover:bg-home-plum/5" />
            </div>
          </button>

          <button
            type="button"
            onClick={showNext}
            aria-label={`${t("Show next story")}: ${t(nextStory.title)}`}
            className="group absolute right-0 top-1/2 z-10 hidden w-[22%] -translate-y-1/2 overflow-hidden rounded-2xl shadow-[0_12px_30px_rgba(53,29,50,0.15)] transition duration-300 hover:scale-[1.03] focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-home-gold md:block"
          >
            <div className="relative aspect-[1.18/1]">
              <Image
                src={nextStory.image}
                alt=""
                fill
                sizes="22vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-home-plum/20 transition-colors group-hover:bg-home-plum/5" />
            </div>
          </button>

          <div className="relative z-20 mx-auto w-full max-w-[570px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={activeStory.id}
                aria-live="polite"
                aria-atomic="true"
                initial={reducedMotion ? false : { opacity: 0, scale: 0.97, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98, y: -8 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative aspect-[1.08/1] overflow-hidden rounded-2xl bg-home-plum shadow-[0_24px_60px_rgba(53,29,50,0.22)] sm:aspect-[1.3/1] sm:rounded-3xl"
              >
                <Image
                  src={activeStory.image}
                  alt={t(activeStory.title)}
                  fill
                  sizes="(max-width: 640px) 82vw, 570px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-home-plum via-home-plum/25 to-transparent"
                />

                <div className="absolute inset-x-0 top-0 p-4 sm:p-6">
                  <span className="rounded-full border border-white/30 bg-home-plum/40 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:text-xs">
                    {t(activeStory.category)}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                  <p className="max-w-[30ch] font-serif text-xl leading-snug text-white sm:text-2xl md:text-[28px]">
                    {t(activeStory.title)}
                  </p>
                  <div className="mt-4 h-1 w-12 rounded-full bg-home-gold" />
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={showPrevious}
            aria-label={t("Previous story")}
            className="absolute left-0 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-home-gold/60 bg-home-ivory text-home-plum shadow-md transition hover:border-home-burgundy hover:bg-home-burgundy hover:text-white focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-home-gold sm:h-12 sm:w-12"
          >
            <ChevronLeft size={21} />
          </button>

          <button
            type="button"
            onClick={showNext}
            aria-label={t("Next story")}
            className="absolute right-0 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-home-burgundy text-white shadow-md transition hover:scale-105 hover:bg-home-plum focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-home-gold sm:h-12 sm:w-12"
          >
            <ChevronRight size={21} />
          </button>
        </div>

        <div className="mt-5 flex justify-center gap-2.5">
          {stories.map((story, index) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`${t("Go to story")} ${index + 1}: ${t(story.title)}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-[3px] focus-visible:outline-offset-3 focus-visible:outline-home-burgundy ${
                activeIndex === index
                  ? "w-8 bg-home-burgundy"
                  : "w-2.5 bg-home-gold/60 hover:bg-home-burgundy"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
