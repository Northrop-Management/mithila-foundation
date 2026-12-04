"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

function StoryPhoto({
  image,
  alt,
  caption,
  className,
  delay,
  rotation,
  reducedMotion,
}: {
  image: string;
  alt: string;
  caption: string;
  className: string;
  delay: number;
  rotation: number;
  reducedMotion: boolean | null;
}) {
  const { t } = useLanguage();

  return (
    <motion.figure
      className={`group absolute overflow-hidden border border-white/40 bg-home-sand shadow-[0_24px_60px_rgba(20,12,30,0.28)] ${className}`}
      initial={{ opacity: 0, y: 24, rotate: rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      whileHover={reducedMotion ? undefined : { scale: 1.035, rotate: rotation * 0.6 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reducedMotion ? 0 : 0.75,
        delay: reducedMotion ? 0 : delay,
        ease: "easeOut",
      }}
    >
      <Image
        src={image}
        alt={t(alt)}
        fill
        sizes="(max-width: 760px) 90vw, 32vw"
        quality={75}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-home-plum/90 to-transparent px-4 pb-4 pt-12 text-[10px] font-semibold tracking-[0.12em] text-white sm:px-5 sm:pb-5">
        {t(caption)}
      </figcaption>
    </motion.figure>
  );
}

export default function HopeCollageSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const collageY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [18, -18]
  );

  return (
    <section
      ref={sectionRef}
      id="community-stories"
      aria-labelledby="community-stories-heading"
      className="relative isolate overflow-hidden bg-home-plum px-6 py-24 text-home-ivory sm:px-10 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-36 h-[460px] w-[460px] rounded-full border border-home-gold/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-36 h-[420px] w-[420px] rounded-full border border-home-gold/15"
      />

      <div className="relative mx-auto max-w-[1180px]">
        <motion.header
          className="mx-auto max-w-[760px] text-center"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reducedMotion ? 0 : 0.7, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-home-gold sm:text-[11px]">
            <Sparkles size={14} strokeWidth={1.6} />
            {t("ROOTED IN COMMUNITY")}
          </span>
          <h2
            id="community-stories-heading"
            className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.4rem)] leading-[1.04] text-white"
          >
            {t("Care today.")}
            <span className="block text-home-gold italic">
              {t("Brighter futures tomorrow.")}
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-[620px] text-sm leading-7 text-white/75 sm:text-base">
            {t("From learning and wellbeing to community support, progress begins by listening, standing together and making room for possibility.")}
          </p>
        </motion.header>

        <motion.div
          className="relative mx-auto mt-14 h-[470px] max-w-[1080px] max-[760px]:mt-10 max-[760px]:flex max-[760px]:h-auto max-[760px]:flex-col max-[760px]:items-center max-[760px]:gap-5"
          style={{ y: collageY }}
        >
          <StoryPhoto
            image="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85"
            alt="Illustrative stock photograph of students learning together in a classroom"
            caption="LEARNING OPENS DOORS"
            delay={0.05}
            rotation={-6}
            reducedMotion={reducedMotion}
            className="left-[2%] top-[13%] z-[1] h-[250px] w-[260px] rounded-[36px_10px_36px_10px] max-[760px]:static max-[760px]:h-[230px] max-[760px]:w-[min(100%,390px)] max-[760px]:rotate-0"
          />

          <StoryPhoto
            image="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1100&q=85"
            alt="Illustrative stock photograph of community members connecting"
            caption="GROWING STRONGER TOGETHER"
            delay={0.15}
            rotation={3}
            reducedMotion={reducedMotion}
            className="left-[27%] top-[5%] z-[3] h-[350px] w-[390px] rounded-[48%_48%_18px_18px] max-[760px]:static max-[760px]:h-[270px] max-[760px]:w-[min(100%,430px)] max-[760px]:rotate-0"
          />

          <StoryPhoto
            image="https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85"
            alt="Illustrative stock photograph of colorful folk-style painting"
            caption="CULTURE KEEPS US CONNECTED"
            delay={0.25}
            rotation={6}
            reducedMotion={reducedMotion}
            className="right-[3%] top-[10%] z-[2] h-[255px] w-[255px] rounded-[12px_42px_12px_42px] max-[760px]:static max-[760px]:h-[220px] max-[760px]:w-[min(100%,360px)] max-[760px]:rotate-0"
          />

          <motion.div
            className="absolute right-[25%] bottom-0 z-[4] flex h-[185px] w-[250px] items-center justify-center rounded-[24px] border border-home-gold/45 bg-home-burgundy/95 p-6 text-center shadow-[0_22px_50px_rgba(20,12,30,0.25)] max-[760px]:static max-[760px]:h-auto max-[760px]:min-h-[150px] max-[760px]:w-[min(100%,360px)]"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
              delay: reducedMotion ? 0 : 0.3,
              ease: "easeOut",
            }}
          >
            <p className="font-serif text-[clamp(1.3rem,2.2vw,1.8rem)] leading-tight text-white">
              {t("A shared effort can make room for a brighter tomorrow.")}
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-12 flex justify-center max-[760px]:mt-8"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.12 }}
        >
          <Link
            href="/about"
            className="group inline-flex items-center gap-3 rounded-full border border-home-gold/60 px-6 py-3 text-sm font-semibold text-home-ivory transition duration-300 hover:-translate-y-0.5 hover:bg-home-gold hover:text-home-plum focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-home-gold"
          >
            {t("Discover our story")}
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
