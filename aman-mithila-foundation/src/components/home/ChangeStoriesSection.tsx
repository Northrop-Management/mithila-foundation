
"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const stories = [
  {
    id: 1,
    title: "Our Chairperson's keynote address at AVPN Global Conference in Hong Kong.",
    category: "Leadership & Impact",
    image:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200&q=85",
  },
  {
    id: 2,
    title: "When we empower families, we transform the nation.",
    category: "Community Development",
    image:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=1200&q=85",
  },
  {
    id: 3,
    title: "Building brighter futures through education and opportunity.",
    category: "Education",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=85",
  },
  {
    id: 4,
    title: "Empowering women to create stronger communities.",
    category: "Women Empowerment",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=85",
  },
  {
    id: 5,
    title: "Creating healthier communities through accessible healthcare.",
    category: "Healthcare",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=85",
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
      (prev) => (prev - 1 + stories.length) % stories.length
    );
  };

  return (
    <section
      id="focus-stories"
      aria-labelledby="change-stories-heading"
      className="relative overflow-hidden bg-home-ivory px-5 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1100px]">

        {/* Heading */}
        <motion.h2
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reducedMotion ? 0 : 0.7 }}
          id="change-stories-heading"
          className="mb-10 text-center font-serif text-3xl font-normal tracking-wide text-home-plum sm:text-4xl"
        >
          {t("See How Lives Are Changing")}
        </motion.h2>

        {/* Carousel */}
        <div className="relative mx-auto flex min-h-[510px] max-w-[1000px] items-center justify-center">

          {/* Circular background */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(85vw,550px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-home-sand"
            aria-hidden="true"
          />

          {/* Left image */}
          <button
            type="button"
            onClick={showPrevious}
            aria-label={`${t("Show previous story")}: ${t(previousStory.title)}`}
            className="group absolute left-[3%] top-[38%] z-10 hidden w-[25%] -translate-y-1/2 overflow-hidden rounded-xl shadow-lg transition-all duration-500 hover:scale-[1.03] focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-home-gold md:block"
          >
            <div className="relative aspect-[1.22/1]">
              <Image
                src={previousStory.image}
                alt=""
                fill
                sizes="25vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/10 transition group-hover:bg-transparent" />
            </div>
          </button>

          {/* Right image */}
          <button
            type="button"
            onClick={showNext}
            aria-label={`${t("Show next story")}: ${t(nextStory.title)}`}
            className="group absolute right-[3%] top-[38%] z-10 hidden w-[25%] -translate-y-1/2 overflow-hidden rounded-xl shadow-lg transition-all duration-500 hover:scale-[1.03] focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-home-gold md:block"
          >
            <div className="relative aspect-[1.22/1]">
              <Image
                src={nextStory.image}
                alt=""
                fill
                sizes="25vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/10 transition group-hover:bg-transparent" />
            </div>
          </button>

          {/* Center active image */}
          <div className="relative z-20 w-full max-w-[400px] px-3 md:px-0">

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeStory.id}
                aria-live="polite"
                aria-atomic="true"
                initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96, y: -8 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Main image */}
                <div className="relative aspect-[1.22/1] overflow-hidden rounded-xl bg-home-sand shadow-[0_18px_40px_rgba(50,22,19,0.20)]">
                  <Image
                    src={activeStory.image}
                    alt={t(activeStory.title)}
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 400px"
                    className="object-cover"
                  />
                </div>

                {/* Story description */}
                <div className="mt-4 flex items-start gap-4 px-1">
                  <div className="min-w-0">
                    <p className="text-[15px] font-medium leading-[1.65] text-home-charcoal sm:text-base">
                      {t(activeStory.title)}
                    </p>

                    <span className="mt-1 block text-xs font-medium tracking-wide text-home-burgundy">
                      {t(activeStory.category)}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Previous arrow */}
          <button
            type="button"
            onClick={showPrevious}
            aria-label={t("Previous story")}
            className="absolute left-0 top-[38%] z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-home-gold/60 bg-home-ivory text-home-plum shadow-sm transition-all duration-300 hover:border-home-burgundy hover:bg-home-burgundy hover:text-white focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-home-gold md:left-[-1%]"
          >
            <ChevronLeft size={21} />
          </button>

          {/* Next arrow */}
          <button
            type="button"
            onClick={showNext}
            aria-label={t("Next story")}
            className="absolute right-0 top-[38%] z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-home-burgundy text-white shadow-md transition-all duration-300 hover:scale-110 hover:bg-home-plum focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-home-gold md:right-[-1%]"
          >
            <ChevronRight size={21} />
          </button>

        </div>

        {/* Slide indicators */}
        <div className="mt-3 flex justify-center gap-2">
          {stories.map((story, index) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`${t("Go to story")} ${index + 1}: ${t(story.title)}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2 min-w-8 rounded-full transition-all duration-300 focus-visible:outline-[3px] focus-visible:outline-offset-3 focus-visible:outline-home-burgundy ${
                activeIndex === index
                  ? "w-8 bg-home-burgundy"
                  : "w-2 bg-home-gold/60 hover:bg-home-burgundy"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
