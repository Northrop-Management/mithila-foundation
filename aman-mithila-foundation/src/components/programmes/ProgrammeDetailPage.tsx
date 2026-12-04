
"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import {
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Baby,
  BookOpen,
  HandHeart,
  HeartPulse,
  Users,
} from "lucide-react";

import {
  programmePageContent,
  type Programme,
  type ProgrammeSlide,
} from "@/data/programmes";
import { useLanguage } from "@/lib/i18n";
import {
  ProgrammeEyebrow,
  ProgrammeImageSlider,
  ProgrammePhotoGallery,
} from "@/components/programmes/detail/ProgrammeDetailMedia";
import {
  OtherProgrammesSection,
  ProgrammeActivitiesSection,
  ProgrammeBeneficiariesSection,
  ProgrammeCallToAction,
  ProgrammeCommitmentSection,
  ProgrammeIntroductionSection,
  ProgrammeObjectivesSection,
} from "@/components/programmes/detail/ProgrammeDetailSections";

type Props = {
  programme: Programme;
};

type ProgrammeThemeStyle = CSSProperties & {
  "--programme-accent": string;
  "--programme-deep": string;
  "--programme-surface": string;
  "--programme-hero-surface": string;
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function ProgrammeDetailPage({ programme }: Props) {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion() ?? false;
  const design = programmePageContent[programme.slug];
  const themeStyle: ProgrammeThemeStyle = {
    "--programme-accent": design.accent,
    "--programme-deep": design.deep,
    "--programme-surface": design.surface,
    "--programme-hero-surface": design.heroSurface,
  };

  const ProgrammeIcon =
    {
      healthcare: HeartPulse,
      education: BookOpen,
      "child-welfare": Baby,
      "women-welfare": Users,
      "social-services": HandHeart,
    }[programme.slug] ?? HandHeart;

  const heroSlides: ProgrammeSlide[] = [
    {
      src: programme.image,
      alt: `${t(programme.shortTitle)} ${t("programme")}`,
      label: t(programme.category),
    },
    ...design.supportingSlides,
  ];

  const reveal = {
    initial: reducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.7, ease },
  };

  return (
    <main
      className="overflow-hidden bg-[#FCF6E9] text-[#321613]"
      style={themeStyle}
    >
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[var(--programme-hero-surface)] pb-28 pt-12 sm:pb-32 sm:pt-16 lg:pb-36 lg:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[var(--programme-accent)] opacity-10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 right-0 h-[420px] w-[420px] rounded-full bg-[var(--programme-deep)] opacity-[0.06] blur-3xl"
        />

        <div className="relative mx-auto grid max-w-[1400px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:gap-16 lg:px-12">
          <motion.div {...reveal} className={design.copyOrder}>
            <ProgrammeEyebrow>{programme.category}</ProgrammeEyebrow>

            <h1 className="mt-6 max-w-[680px] font-[var(--font-heading)] text-[clamp(2.9rem,6vw,5.7rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[var(--programme-deep)]">
              {t(programme.title)}
              <span className="text-[var(--programme-accent)]">.</span>
            </h1>

            <p className="mt-7 max-w-[570px] text-base leading-8 text-[#735A53] sm:text-lg sm:leading-9">
              {t(programme.heroDescription)}
            </p>

            <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-[var(--programme-accent)]/30 bg-white/70 px-4 py-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--programme-accent)] opacity-40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--programme-accent)]" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-[var(--programme-deep)]">
                {t("Planned Programme")}
              </span>
            </div>

            <div className="mt-9 flex flex-col gap-3 min-[480px]:flex-row">
              <motion.a
                href="#programme-objectives"
                whileHover={reducedMotion ? undefined : { y: -3 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-sm bg-[var(--programme-deep)] px-7 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(50,22,19,0.16)] transition-colors hover:bg-[var(--programme-accent)]"
              >
                {t("Explore Our Objectives")} <ArrowRight size={18} />
              </motion.a>

              <motion.div
                whileHover={reducedMotion ? undefined : { y: -3 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              >
                <Link
                  href="/contact"
                  className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-sm border border-[var(--programme-accent)]/50 px-7 text-sm font-semibold text-[var(--programme-deep)] transition hover:border-[var(--programme-accent)] hover:bg-white/70"
                >
                  {t("Contact Us")} <ArrowRight size={17} />
                </Link>
              </motion.div>
            </div>

            <div className="mt-12 flex items-center gap-4 border-t border-[var(--programme-accent)]/25 pt-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--programme-accent)]/40 bg-white/70 text-[var(--programme-deep)]">
                <ProgrammeIcon size={21} strokeWidth={1.6} />
              </div>
              <p className="max-w-[260px] text-xs leading-5 text-[#735A53]">
                {t(design.heroFootnote)}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, scale: 0.94, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
            className={`${design.imageOrder} px-2 pb-16 pt-3 sm:px-8 lg:pb-12 lg:pt-0`}
          >
            <ProgrammeImageSlider
              slides={heroSlides}
              reducedMotion={reducedMotion}
              imageShape={design.imageShape}
              caption={design.heroCaption}
            />
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#CDB99D] to-transparent" />
      </section>

      <ProgrammeIntroductionSection
        programme={programme}
        design={design}
        reducedMotion={reducedMotion}
      />

      <ProgrammeObjectivesSection
        programme={programme}
        design={design}
        reducedMotion={reducedMotion}
      />

      {/* PHOTO GALLERY */}
      <ProgrammePhotoGallery
        reducedMotion={reducedMotion}
        eyebrow={programme.category}
        title={design.galleryTitle}
        description={design.galleryDescription}
        images={design.gallerySlides}
        layout={design.galleryLayout}
        galleryCallout={design.galleryCallout}
      />

      <ProgrammeActivitiesSection
        programme={programme}
        design={design}
        reducedMotion={reducedMotion}
      />

      <ProgrammeBeneficiariesSection
        programme={programme}
        design={design}
        reducedMotion={reducedMotion}
      />

      <ProgrammeCommitmentSection
        programme={programme}
        design={design}
        reducedMotion={reducedMotion}
      />

      <OtherProgrammesSection
        programme={programme}
        design={design}
        reducedMotion={reducedMotion}
      />

      <ProgrammeCallToAction reducedMotion={reducedMotion} />
    </main>
  );
}
