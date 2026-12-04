"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Eye, Compass, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

type Pillar = {
  id: string;
  label: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const pillars: Pillar[] = [
  {
    id: "vision",
    label: "Our vision",
    title: "A society built on dignity and opportunity.",
    description:
      "To contribute towards an inclusive and compassionate society where people can access opportunities for education, healthcare, wellbeing and social development.",
    icon: Eye,
  },
  {
    id: "mission",
    label: "Our mission",
    title: "Turning shared responsibility into action.",
    description:
      "To work towards social welfare through initiatives focused on healthcare, education, child welfare, women's welfare and other community-oriented services.",
    icon: Compass,
  },
];

/* One orchestrated entrance for the content block; the heading stays still. */
const groupVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function VisionMissionSection() {
  const reducedMotion = useReducedMotion();
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="vision-mission-heading"
      className="relative isolate overflow-hidden bg-home-plum py-20 text-home-ivory md:py-28"
    >
      {/* One quiet ring; the only decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 -z-10 size-[560px] rounded-full border border-home-gold/15"
      />

      <div className="mx-auto w-[min(calc(100%-32px),1240px)] md:w-[min(calc(100%-48px),1240px)]">
        {/* Heading: statement left, supporting copy right */}
        <div className="mb-12 grid items-end gap-6 md:mb-16 lg:grid-cols-12 lg:gap-12">
          <h2
            id="vision-mission-heading"
            className="font-serif text-[clamp(40px,6vw,76px)] font-normal leading-[1.05] tracking-[-0.03em] text-home-ivory lg:col-span-7"
          >
            {t("A future where every life matters.")}
          </h2>

          <p className="max-w-[46ch] text-base leading-[1.75] text-white/80 lg:col-span-5 lg:pb-2">
            {t("We envision a society where compassion, opportunity and collective responsibility help every individual move towards a life of dignity.")}
          </p>
        </div>

        {/* Image + pillars. Both columns stretch to the same height. */}
        <motion.div
          variants={groupVariants}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 lg:grid-cols-12 lg:gap-8"
        >
          {/* Photo with the belief statement anchored inside it */}
          <motion.figure
            variants={itemVariants}
            className="relative min-h-[400px] overflow-hidden rounded-xl bg-home-plum lg:col-span-5 lg:min-h-0"
          >
            <Image
              src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=1400&q=85"
              alt={t("Illustrative stock photograph of people connecting at a community gathering")}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-home-plum/50 via-transparent to-transparent"
            />

            <figcaption className="absolute inset-x-0 bottom-0 bg-home-gold p-6 text-home-plum md:p-7">
              <p className="mb-2 text-sm font-semibold">{t("Our belief")}</p>
              <p className="font-serif text-[clamp(20px,2vw,24px)] leading-[1.3]">
                {t("Meaningful change begins when we work together.")}
              </p>
            </figcaption>
          </motion.figure>

          {/* Vision + Mission */}
          <div className="flex flex-col gap-5 lg:col-span-7 lg:gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <motion.article
                  key={pillar.id}
                  variants={itemVariants}
                  className="flex flex-1 flex-col justify-center rounded-xl border border-white/15 bg-white/[0.05] p-7 md:p-9"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-11 items-center justify-center rounded-full bg-white/10 text-home-gold"
                    >
                      <Icon size={22} strokeWidth={1.5} />
                    </span>
                    <span className="text-sm font-semibold text-white/75">
                      {t(pillar.label)}
                    </span>
                  </div>

                  <h3 className="mb-3 max-w-[22ch] font-serif text-[clamp(26px,2.8vw,36px)] font-normal leading-[1.15] text-home-ivory">
                    {t(pillar.title)}
                  </h3>

                  <p className="max-w-[56ch] text-base leading-[1.75] text-white/80">
                    {t(pillar.description)}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </motion.div>

        {/* Closing line */}
        <p className="mt-14 border-t border-white/15 pt-8 font-serif text-[clamp(18px,2vw,24px)] leading-snug text-home-ivory/90 md:mt-16">
          {t("Rooted in compassion. Guided by purpose. Open to all.")}
        </p>
      </div>
    </section>
  );
}