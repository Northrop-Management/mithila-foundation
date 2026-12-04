"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Handshake,
  Heart,
  Sparkles,
  Users,
} from "lucide-react";
import {
  programmes,
  type Programme,
  type ProgrammePageContent,
} from "@/data/programmes";
import { useLanguage } from "@/lib/i18n";
import {
  ProgrammeEyebrow,
  ProgrammeSectionHeading,
} from "@/components/programmes/detail/ProgrammeDetailMedia";

type ProgrammeSectionProps = {
  programme: Programme;
  design: ProgrammePageContent;
  reducedMotion: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;

function getReveal(reducedMotion: boolean) {
  return {
    initial: reducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.7, ease },
  };
}

export function ProgrammeIntroductionSection({
  programme,
  design,
  reducedMotion,
}: ProgrammeSectionProps) {
  const { t } = useLanguage();

  return (
    <section className="bg-[#FCF6E9] px-5 py-24 sm:px-8 sm:py-28">
      <motion.div
        {...getReveal(reducedMotion)}
        className="mx-auto max-w-[880px] text-center"
      >
        <ProgrammeEyebrow>About this focus area</ProgrammeEyebrow>
        <h2 className="mt-6 font-[var(--font-heading)] text-4xl font-semibold leading-[1.15] tracking-[-0.035em] text-[var(--programme-deep)] sm:text-5xl lg:text-[3.8rem]">
          {t(design.introTitle)}
        </h2>
        <div className="mx-auto mt-7 h-px w-20 bg-[var(--programme-accent)]" />
        <p className="mt-7 text-[15px] leading-8 text-[#735A53] sm:text-base">
          {t(programme.description)}
        </p>
        <p className="mt-4 text-[15px] leading-8 text-[#735A53] sm:text-base">
          {t(programme.approach)}
        </p>
      </motion.div>
    </section>
  );
}

export function ProgrammeObjectivesSection({
  programme,
  reducedMotion,
}: ProgrammeSectionProps) {
  const { t } = useLanguage();
  const reveal = getReveal(reducedMotion);

  return (
    <section
      id="programme-objectives"
      className="relative bg-[var(--programme-surface)] py-24 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-12">
        <motion.div
          {...reveal}
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <ProgrammeEyebrow>Our objectives</ProgrammeEyebrow>
          <h2 className="mt-5 font-[var(--font-heading)] text-4xl font-semibold leading-[1.12] tracking-[-0.035em] text-[var(--programme-deep)] sm:text-5xl">
            {t("What We Aim to Work Towards")}
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-8 text-[#766B70]">
            {t("These objectives describe the intended direction of this programme, not completed outcomes.")}
          </p>

          <div className="relative mt-10 hidden aspect-[4/3] max-w-[390px] overflow-hidden rounded-[45%_55%_8px_8px] lg:block">
            <Image
              src={programme.image}
              alt={t(`${programme.shortTitle} community initiative`)}
              fill
              sizes="390px"
              className="object-cover"
            />
          </div>
        </motion.div>

        <div className="space-y-4">
          {programme.objectives.map((objective, index) => (
            <motion.div
              key={objective}
              initial={reducedMotion ? undefined : { opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: reducedMotion ? 0 : index * 0.08,
                ease,
              }}
              whileHover={reducedMotion ? undefined : { x: 6 }}
              className="group flex gap-5 border border-[var(--programme-accent)]/15 bg-white p-6 shadow-[0_8px_25px_rgba(50,22,19,0.025)] transition-all duration-300 hover:border-[var(--programme-accent)]/60 hover:shadow-[0_15px_35px_rgba(50,22,19,0.07)] sm:p-7"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--programme-hero-surface)] text-[var(--programme-accent)] transition-colors group-hover:bg-[var(--programme-deep)] group-hover:text-white">
                <CheckCircle2 size={20} />
              </span>
              <div>
                <span className="text-[10px] font-bold tracking-[0.18em] text-[var(--programme-accent)]">
                  {t("OBJECTIVE ")}{String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-[15px] leading-7 text-[#735A53]">
                  {t(objective)}
                </p>
              </div>
              <ArrowRight
                size={17}
                className="ml-auto mt-3 hidden shrink-0 text-[#B18B57] opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100 sm:block"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProgrammeActivitiesSection({
  programme,
  design,
  reducedMotion,
}: ProgrammeSectionProps) {
  const { t } = useLanguage();

  return (
    <section className="bg-[var(--programme-hero-surface)] py-24 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <motion.div {...getReveal(reducedMotion)} className="mb-14">
          <ProgrammeSectionHeading
            eyebrow="Proposed activities"
            title={design.activitiesTitle}
            description="Activities are indicative and subject to planning, resources, partnerships and applicable approvals."
            centered
          />
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2">
          {programme.proposedActivities.map((activity, index) => (
            <motion.div
              key={activity}
              initial={reducedMotion ? undefined : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: reducedMotion ? 0 : index * 0.09,
                ease,
              }}
              whileHover={reducedMotion ? undefined : { y: -7 }}
              className="group relative min-h-[205px] overflow-hidden rounded-[18px] border border-[var(--programme-accent)]/15 bg-white/80 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--programme-accent)]/50 hover:shadow-[0_20px_45px_rgba(50,22,19,0.08)] sm:p-9"
            >
              <span className="absolute -right-5 -top-10 font-[var(--font-heading)] text-[150px] leading-none text-[var(--programme-accent)] opacity-[0.08] transition-transform duration-500 group-hover:scale-110">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="relative z-10">
                <div className="mb-7 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--programme-accent)]/40 text-[var(--programme-accent)] transition-all duration-300 group-hover:bg-[var(--programme-deep)] group-hover:text-white">
                  <Sparkles size={19} />
                </div>
                <h3 className="max-w-[430px] text-base font-semibold leading-7 text-[var(--programme-deep)] sm:text-lg">
                  {t(activity)}
                </h3>
                <div className="mt-6 h-px w-12 bg-[var(--programme-accent)] transition-all duration-300 group-hover:w-20" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProgrammeBeneficiariesSection({
  programme,
  design,
  reducedMotion,
}: ProgrammeSectionProps) {
  const { t } = useLanguage();
  const reveal = getReveal(reducedMotion);

  return (
    <section className="relative overflow-hidden bg-[var(--programme-deep)] py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-20 h-[340px] w-[340px] rounded-full border border-white/10"
      />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-12">
        <motion.div {...reveal}>
          <div className="mb-8 flex h-[68px] w-[68px] items-center justify-center rounded-full border border-[#F5BE3F]/40 bg-white/10 text-[#F5BE3F]">
            <Users size={32} />
          </div>

          <ProgrammeEyebrow light>Intended reach</ProgrammeEyebrow>

          <h2 className="mt-5 max-w-[590px] font-[var(--font-heading)] text-4xl font-semibold leading-[1.13] tracking-[-0.035em] text-white sm:text-5xl">
            {t(design.beneficiaryTitle)}
          </h2>

          <p className="mt-6 max-w-[520px] text-[15px] leading-8 text-white/75">
            {t("The groups listed here represent the intended focus of the programme. They are not a record of current beneficiaries.")}
          </p>

          <div className="relative mt-10 hidden h-[230px] max-w-[440px] overflow-hidden rounded-[8px_90px_8px_90px] sm:block">
            <Image
              src={programme.image}
              alt={t(`${programme.shortTitle} programme`)}
              fill
              sizes="440px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[var(--programme-deep)] opacity-20" />
          </div>
        </motion.div>

        <div className="space-y-3">
          {programme.intendedBeneficiaries.map((beneficiary, index) => (
            <motion.div
              key={beneficiary}
              initial={reducedMotion ? undefined : { opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: reducedMotion ? 0 : index * 0.08,
                ease,
              }}
              className="flex items-start gap-4 border border-white/10 bg-white/[0.07] p-5 text-white transition-colors hover:bg-white/[0.12] sm:p-6"
            >
              <CheckCircle2
                size={21}
                className="mt-0.5 shrink-0 text-[#F5BE3F]"
              />
              <span className="text-sm leading-7 text-white/90">
                {t(beneficiary)}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProgrammeCommitmentSection({
  design,
  reducedMotion,
}: ProgrammeSectionProps) {
  const { t } = useLanguage();

  return (
    <section className="bg-[var(--programme-surface)] py-16 sm:py-20">
      <motion.div
        {...getReveal(reducedMotion)}
        className="mx-auto grid max-w-[1400px] items-center gap-8 px-5 sm:px-8 md:grid-cols-[70px_1fr_auto] lg:px-12"
      >
        <div className="flex h-[66px] w-[66px] items-center justify-center rounded-full bg-white text-[var(--programme-accent)] shadow-sm">
          <Heart size={29} />
        </div>

        <div>
          <ProgrammeEyebrow>Our commitment</ProgrammeEyebrow>
          <h2 className="mt-3 font-[var(--font-heading)] text-3xl font-semibold leading-tight text-[#492E43] sm:text-4xl">
            {t(design.commitmentTitle)}
          </h2>
          <p className="mt-4 max-w-[800px] text-sm leading-8 text-[#735A53] sm:text-[15px]">
            {t("We aim to develop initiatives with care, transparency and respect for the communities they are intended to serve. Programme activities will be undertaken only when the necessary planning, resources and requirements are in place.")}
          </p>
        </div>

        <div className="hidden flex-col items-center gap-3 text-[#9A7954] lg:flex">
          <Handshake size={48} strokeWidth={1.2} />
          <span className="text-[10px] font-bold uppercase tracking-[0.18em]">
            {t("Working together")}
          </span>
        </div>
      </motion.div>
    </section>
  );
}

export function OtherProgrammesSection({
  programme,
  reducedMotion,
}: ProgrammeSectionProps) {
  const { t } = useLanguage();
  const otherProgrammes = programmes
    .filter((item) => item.slug !== programme.slug)
    .slice(0, 3);

  return (
    <section className="bg-[#FCF6E9] py-24 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <ProgrammeEyebrow>Explore more</ProgrammeEyebrow>
            <h2 className="mt-4 font-[var(--font-heading)] text-4xl font-semibold tracking-[-0.035em] text-[#40283D] sm:text-5xl">
              {t("Other Focus Areas")}
            </h2>
          </div>

          <Link
            href="/programmes"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--programme-accent)] transition-all hover:gap-4 hover:text-[var(--programme-deep)]"
          >
            {t("View All Programmes")} <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {otherProgrammes.map((item, index) => (
            <motion.div
              key={item.slug}
              initial={reducedMotion ? undefined : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: reducedMotion ? 0 : index * 0.1,
                ease,
              }}
              whileHover={reducedMotion ? undefined : { y: -8 }}
            >
              <Link
                href={`/our-work/${item.slug}`}
                className="group block h-full overflow-hidden rounded-[18px] border border-[var(--programme-accent)]/15 bg-white shadow-[0_8px_25px_rgba(50,22,19,0.035)] transition-shadow hover:shadow-[0_22px_50px_rgba(50,22,19,0.11)]"
              >
                <div className="relative h-[230px] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={t(item.title)}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#321613]/35 to-transparent opacity-70" />
                  <span className="absolute bottom-5 left-6 rounded-full border border-white/50 bg-white/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-sm">
                    {t(item.category)}
                  </span>
                </div>

                <div className="relative flex min-h-[130px] items-center justify-between gap-5 p-6">
                  <h3 className="font-[var(--font-heading)] text-2xl font-semibold leading-tight text-[var(--programme-deep)]">
                    {t(item.title)}
                  </h3>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--programme-accent)]/40 text-[var(--programme-accent)] transition-all duration-300 group-hover:border-[var(--programme-deep)] group-hover:bg-[var(--programme-deep)] group-hover:text-white">
                    <ArrowRight size={18} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProgrammeCallToAction({
  reducedMotion,
}: Pick<ProgrammeSectionProps, "reducedMotion">) {
  const { t } = useLanguage();

  return (
    <section className="relative isolate overflow-hidden bg-[var(--programme-deep)] py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-40 h-[470px] w-[470px] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="absolute -right-5 -top-20 h-[320px] w-[320px] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-20 h-[350px] w-[350px] rounded-full bg-[var(--programme-accent)] opacity-20 blur-3xl"
      />

      <motion.div
        {...getReveal(reducedMotion)}
        className="relative mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-10 px-5 sm:px-8 md:flex-row md:items-center lg:px-12"
      >
        <div className="max-w-[700px]">
          <ProgrammeEyebrow light>Stay connected</ProgrammeEyebrow>
          <h2 className="mt-5 font-[var(--font-heading)] text-4xl font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.7rem]">
            {t("Would You Like to Know More?")}
          </h2>
          <p className="mt-5 max-w-[600px] text-[15px] leading-8 text-[#E0D3DC]">
            {t("Contact Aman Mithila Seva Foundation to discuss its purpose and proposed areas of work.")}
          </p>
        </div>

        <motion.div
          whileHover={reducedMotion ? undefined : { y: -4 }}
          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
          className="shrink-0"
        >
          <Link
            href="/contact"
            className="inline-flex min-h-[56px] items-center justify-center gap-3 rounded-sm bg-[#F5BE3F] px-8 text-sm font-bold text-[var(--programme-deep)] shadow-[0_12px_30px_rgba(0,0,0,0.15)] transition-colors hover:bg-[#FCF6E9]"
          >
            {t("Contact Us")} <ArrowRight size={18} />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
