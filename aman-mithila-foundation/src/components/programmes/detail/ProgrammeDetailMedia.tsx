"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import { Heart } from "lucide-react";
import {
  type ProgrammePageContent,
  type ProgrammeSlide,
} from "@/data/programmes";
import { useLanguage } from "@/lib/i18n";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProgrammeEyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <span
      className={`inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] ${
        light ? "text-[#F5BE3F]" : "text-[var(--programme-accent)]"
      }`}
    >
      <span
        className={`h-px w-8 ${
          light ? "bg-[#F5BE3F]" : "bg-[var(--programme-accent)]"
        }`}
      />
      {typeof children === "string" ? t(children) : children}
    </span>
  );
}

export function ProgrammeSectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <div className={centered ? "mx-auto max-w-[740px] text-center" : ""}>
      <ProgrammeEyebrow light={light}>{eyebrow}</ProgrammeEyebrow>
      <h2
        className={`mt-5 font-[var(--font-heading)] text-4xl font-semibold leading-[1.13] tracking-[-0.035em] sm:text-5xl lg:text-[3.6rem] ${
          light ? "text-white" : "text-[var(--programme-deep)]"
        }`}
      >
        {t(title)}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[15px] leading-8 ${
            light ? "text-white/75" : "text-[#735A53]"
          }`}
        >
          {t(description)}
        </p>
      )}
    </div>
  );
}

export function ProgrammeImageSlider({
  slides,
  reducedMotion,
  imageShape,
  caption,
}: {
  slides: ProgrammeSlide[];
  reducedMotion: boolean;
  imageShape: string;
  caption: string;
}) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);

  const next = () => setActive((current) => (current + 1) % slides.length);
  const previous = () =>
    setActive((current) => (current - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (reducedMotion || slides.length < 2) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [reducedMotion, slides.length]);

  const slide = slides[active];

  return (
    <div className="relative mx-auto w-full max-w-[590px]">
      <motion.div
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : { rotate: [0, 5, 0], scale: [1, 1.035, 1] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-[var(--programme-accent)]/15 blur-[1px] sm:-right-8 sm:-top-8"
      />

      <div
        className={`relative ${imageShape} bg-[var(--programme-surface)] p-2 shadow-[0_30px_80px_rgba(50,22,19,0.13)]`}
      >
        <div
          className={`relative aspect-[4/4.5] overflow-hidden ${imageShape}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.src}
              drag={reducedMotion ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55) next();
                if (info.offset.x > 55) previous();
              }}
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.08, x: 28 }
              }
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.98, x: -20 }
              }
              transition={{ duration: reducedMotion ? 0 : 0.75, ease }}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
            >
              <Image
                src={slide.src}
                alt={t(slide.alt)}
                fill
                priority={active === 0}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="pointer-events-none select-none object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#321613]/60 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none absolute bottom-9 left-8 right-8 flex items-end justify-between text-white sm:bottom-12 sm:left-10 sm:right-10">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5BE3F]">
                {t(slide.label)}
              </span>
              <p className="mt-1 font-[var(--font-heading)] text-2xl sm:text-3xl">
                {t(caption)}
              </p>
            </div>
            <span className="mb-1 text-sm tracking-widest">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      <motion.div
        animate={
          reducedMotion ? undefined : { y: [0, -9, 0], rotate: [2, 0, 2] }
        }
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-5 -left-3 hidden h-[112px] w-[112px] overflow-hidden rounded-[35%_65%_60%_40%/45%_40%_60%_55%] border-[5px] border-[var(--programme-surface)] shadow-xl sm:block"
      >
        <Image
          src={slides[1]?.src ?? slides[0].src}
          alt={t(slides[1]?.alt ?? slides[0].alt)}
          fill
          sizes="112px"
          className="object-cover"
        />
      </motion.div>

      <div className="absolute -bottom-[58px] right-2 sm:right-5">
        <div className="flex items-center gap-2">
          {slides.map((item, index) => (
            <button
              key={item.src}
              type="button"
              aria-label={`${t("Show slide")} ${index + 1}`}
              onClick={() => setActive(index)}
              className={`h-[5px] rounded-full transition-all duration-300 ${
                active === index
                  ? "w-8 bg-[var(--programme-accent)]"
                  : "w-2 bg-[#CBBBA8] hover:bg-[var(--programme-accent)]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function GalleryPhoto({
  image,
  index,
  reducedMotion,
  className,
}: {
  image: ProgrammeSlide;
  index: number;
  reducedMotion: boolean;
  className: string;
}) {
  const { t } = useLanguage();

  return (
    <motion.figure
      initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: reducedMotion ? 0 : index * 0.1,
        ease,
      }}
      className={`group relative isolate min-h-[220px] overflow-hidden shadow-[0_18px_45px_rgba(50,22,19,0.12)] ${className}`}
    >
      <Image
        src={image.src}
        alt={t(image.alt)}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#321613]/75 via-[#321613]/10 to-transparent" />
      <span className="absolute left-5 top-5 font-[var(--font-heading)] text-sm text-[#F5BE3F]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <figcaption className="absolute bottom-5 left-5 text-[10px] font-bold uppercase tracking-[0.18em] text-white sm:bottom-7 sm:left-7">
        {t(image.label)}
      </figcaption>
    </motion.figure>
  );
}

export function ProgrammePhotoGallery({
  reducedMotion,
  eyebrow,
  title,
  description,
  images,
  layout,
  galleryCallout,
}: {
  reducedMotion: boolean;
  eyebrow: string;
  title: string;
  description: string;
  images: ProgrammeSlide[];
  layout: ProgrammePageContent["galleryLayout"];
  galleryCallout?: string;
}) {
  const { t } = useLanguage();
  const photo = (index: number, className: string) => (
    <GalleryPhoto
      key={images[index].src}
      image={images[index]}
      index={index}
      reducedMotion={reducedMotion}
      className={className}
    />
  );

  const galleryLayout = {
    healthcare: (
      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        {photo(0, "h-[390px] rounded-[30px_110px_30px_30px] sm:h-[500px]")}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          {photo(1, "h-[250px] rounded-[22px] lg:h-[240px]")}
          {photo(2, "h-[250px] rounded-[22px] lg:h-[240px]")}
        </div>
      </div>
    ),
    education: (
      <div className="grid gap-5 sm:grid-cols-12 sm:grid-rows-[230px_230px]">
        {photo(0, "h-[360px] rounded-[14px_100px_14px_14px] sm:col-span-7 sm:row-span-2 sm:h-full")}
        {photo(1, "h-[240px] rounded-[18px] sm:col-span-5 sm:h-full")}
        {photo(2, "h-[240px] rounded-[18px] sm:col-span-5 sm:h-full")}
      </div>
    ),
    "child-welfare": (
      <div className="grid gap-5 md:grid-cols-12">
        {photo(0, "h-[320px] rounded-[48%_48%_18px_18px] md:col-span-7 md:h-[500px]")}
        <div className="grid gap-5 sm:grid-cols-2 md:col-span-5 md:grid-cols-1">
          <div className="flex min-h-[200px] flex-col justify-center rounded-[22px] bg-[var(--programme-deep)] p-7 text-white sm:col-span-2 md:col-span-1">
            <Heart size={24} className="mb-5 text-[#F5BE3F]" />
            {galleryCallout && (
              <p className="font-[var(--font-heading)] text-2xl leading-tight">
                {t(galleryCallout)}
              </p>
            )}
          </div>
          {photo(1, "h-[220px] rounded-[22px]")}
          {photo(2, "h-[220px] rounded-[22px]")}
        </div>
      </div>
    ),
    "women-welfare": (
      <div className="grid gap-5 lg:grid-cols-12">
        {photo(0, "h-[340px] rounded-[110px_110px_18px_18px] sm:h-[520px] lg:col-span-6")}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
          {photo(1, "h-[270px] rounded-[18px_90px_18px_18px]")}
          {photo(2, "h-[270px] rounded-[90px_18px_18px_18px]")}
          <div className="flex min-h-[160px] items-center rounded-[18px] bg-[var(--programme-deep)] p-7 text-white sm:col-span-2">
            {galleryCallout && (
              <p className="max-w-xl font-[var(--font-heading)] text-2xl leading-snug">
                {t(galleryCallout)}
              </p>
            )}
          </div>
        </div>
      </div>
    ),
    "social-services": (
      <div className="space-y-5">
        {photo(0, "h-[280px] rounded-[18px_90px_18px_90px] sm:h-[360px]")}
        <div className="grid gap-5 md:grid-cols-12">
          <div className="flex min-h-[230px] items-center rounded-[18px] bg-[var(--programme-deep)] p-8 text-white md:col-span-4">
            {galleryCallout && (
              <p className="font-[var(--font-heading)] text-2xl leading-snug">
                {t(galleryCallout)}
              </p>
            )}
          </div>
          {photo(1, "h-[230px] rounded-[18px] md:col-span-4")}
          {photo(2, "h-[230px] rounded-[18px_70px_18px_18px] md:col-span-4")}
        </div>
      </div>
    ),
  }[layout];

  return (
    <section className="overflow-hidden bg-[var(--programme-surface)] py-20 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10">
          <ProgrammeSectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
        </div>
        {galleryLayout}
      </div>
    </section>
  );
}
