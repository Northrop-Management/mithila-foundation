"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { programmeFrameworkStats } from "@/src/data/programme-framework-stats";
import { useLanguage } from "@/lib/i18n";

const metrics = [
  {
    label: "Programme areas",
    value: programmeFrameworkStats.programmeAreas,
    description: "Core areas of planned work",
  },
  {
    label: "Objectives",
    value: programmeFrameworkStats.objectives,
    description: "Goals guiding the programme framework",
  },
  {
    label: "Proposed activities",
    value: programmeFrameworkStats.proposedActivities,
    description: "Planned activities across the focus areas",
  },
];

function AnimatedMetric({
  value,
  label,
  description,
  shouldAnimate,
  reducedMotion,
}: {
  value: number;
  label: string;
  description: string;
  shouldAnimate: boolean;
  reducedMotion: boolean;
}) {
  const { t } = useLanguage();
  const count = useMotionValue(reducedMotion ? value : 0);
  const roundedCount = useTransform(count, (current) =>
    String(Math.round(current)).padStart(2, "0"),
  );

  useEffect(() => {
    if (!shouldAnimate) return;
    if (reducedMotion) {
      count.set(value);
      return;
    }

    const controls = animate(count, value, {
      duration: 1.4,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [count, reducedMotion, shouldAnimate, value]);

  return (
    <article
      role="group"
      aria-label={`${value} ${t(label)}. ${t(description)}.`}
      className="rounded-2xl border border-home-gold/35 bg-home-plum p-6 text-center sm:p-8"
    >
      <motion.span
        aria-hidden="true"
        className="block font-serif text-6xl font-medium leading-none text-home-gold sm:text-7xl"
      >
        {roundedCount}
      </motion.span>
      <h3 className="mt-5 text-sm font-bold tracking-[0.12em] text-home-ivory sm:text-base">
        {t(label)}
      </h3>
      <p className="mt-2 text-sm leading-6 text-home-ivory/75">
        {t(description)}
      </p>
    </article>
  );
}

export default function ImpactNumbersSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = prefersReducedMotion ?? false;
  const shouldAnimate = isInView || reducedMotion;

  return (
    <section
      ref={sectionRef}
      id="impact"
      aria-labelledby="impact-heading"
      className="bg-home-plum px-6 py-20 text-home-ivory sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-[1180px]">
        <motion.header
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-[720px] text-center"
        >
          <span className="text-[11px] font-bold tracking-[0.2em] text-home-gold">
            {t("OUR FRAMEWORK")}
          </span>
          <h2
            id="impact-heading"
            className="mt-4 font-serif text-[clamp(2.5rem,5vw,4rem)] leading-tight text-home-ivory"
          >
            {t("A clear plan for meaningful impact.")}
          </h2>
          <p className="mx-auto mt-4 max-w-[620px] text-sm leading-7 text-home-ivory/75 sm:text-base">
            {t("These figures describe the foundation's programme framework and proposed work, not completed beneficiary outcomes.")}
          </p>
        </motion.header>

        <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : index * 0.08,
              }}
            >
              <AnimatedMetric
                {...metric}
                shouldAnimate={shouldAnimate}
                reducedMotion={reducedMotion}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
