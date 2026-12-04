
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BookOpen, Users, Heart } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const images = {
  children:
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=85",
  teacher:
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
  students:
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85",
  community:
    "https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=900&q=85",
  learning:
    "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85",
};

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: index * 0.1,
      ease: "easeOut" as const,
    },
  }),
};

function PhotoCard({
  image,
  alt,
  title,
  className = "",
  index = 0,
  reducedMotion,
}: {
  image: string;
  alt: string;
  title: string;
  className?: string;
  index?: number;
  reducedMotion: boolean | null;
}) {
  const { t } = useLanguage();

  return (
    <motion.article
      custom={index}
      variants={fadeUp}
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className={`group relative isolate overflow-hidden rounded-[18px] bg-[#242424] ${className}`}
    >
      <Link
        href="/our-work/education"
        className="absolute inset-0"
        aria-label={t(title)}
      >
        <Image
          src={image}
          alt={t(alt)}
          fill
          sizes="(max-width: 640px) 100vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <h3 className="max-w-[240px] font-serif text-xl leading-tight text-white sm:text-2xl">
            {t(title)}
          </h3>
          <ArrowUpRight
            size={18}
            className="mt-3 text-white/80 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
      </Link>
    </motion.article>
  );
}

export default function EducationImpactSection() {
  const reducedMotion = useReducedMotion();
  const { t } = useLanguage();

  return (
    <section
      id="learning-stories"
      className="bg-white px-4 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px]">

        {/* Blue outer frame */}
        <div className="rounded-[5px] bg-[#315BDD] p-3 sm:p-6 lg:p-10">

          {/* Ivory mosaic canvas */}
          <div className="bg-[#F8F4F2] px-4 py-8 sm:px-8 sm:py-12 lg:px-10 lg:py-14">

            {/* Asymmetrical image mosaic */}
            <div className="grid grid-cols-12 auto-rows-[100px] gap-3 sm:auto-rows-[115px] sm:gap-4 lg:auto-rows-[125px] lg:gap-5">

              {/* 1. Children image */}
              <PhotoCard
                image={images.children}
                alt="Children spending time together"
                title="Be the reason a child smiles."
                index={0}
                reducedMotion={reducedMotion}
                className="col-span-6 row-span-2 min-h-[210px] sm:col-span-2 sm:row-span-2"
              />

              {/* 2. Teacher image */}
              <PhotoCard
                image={images.teacher}
                alt="Students learning in a classroom"
                title="Empowering the next generation."
                index={1}
                reducedMotion={reducedMotion}
                className="col-span-6 row-span-3 sm:col-span-2 sm:row-span-3"
              />

              {/* 3. Central blue card */}
              <motion.article
                custom={2}
                variants={fadeUp}
                initial={reducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="relative col-span-12 row-span-3 flex min-h-[310px] flex-col items-center justify-between overflow-hidden rounded-[18px] bg-[#5279ED] p-6 text-center text-white sm:col-span-4 sm:row-span-3 lg:p-8"
              >
                <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full border border-white/20" />
                <div className="absolute -bottom-20 -left-12 h-56 w-56 rounded-full border border-white/20" />

                <div className="relative">
                  <Users size={25} className="mx-auto mb-5 text-white/90" />
                  <h3 className="mx-auto max-w-[270px] font-serif text-3xl leading-tight sm:text-4xl">
                    {t("Join 1000 people building a better tomorrow.")}
                  </h3>
                  <p className="mx-auto mt-4 max-w-[230px] text-xs leading-6 text-white/80">
                    {t("Together, we can create opportunities for every child.")}
                  </p>
                </div>

                <Link
                  href="/get-involved"
                  className="relative inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#171717]"
                >
                  {t("Join our community")}
                  <ArrowUpRight size={14} />
                </Link>
              </motion.article>

              {/* 4. Students image */}
              <PhotoCard
                image={images.students}
                alt="Children learning and playing together"
                title="Inspire change. Inspire education."
                index={3}
                reducedMotion={reducedMotion}
                className="col-span-6 row-span-2 sm:col-span-2 sm:row-span-2"
              />

              {/* 5. Orange statement card */}
              <motion.article
                custom={4}
                variants={fadeUp}
                initial={reducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="col-span-6 row-span-2 flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[18px] bg-[#FF824C] p-5 text-white sm:col-span-2"
              >
                <Heart size={22} />
                <div>
                  <h3 className="font-serif text-2xl leading-tight sm:text-[27px]">
                    {t("One Child.")}
                    <br />
                    {t("One Teacher.")}
                    <br />
                    {t("One Book.")}
                  </h3>
                  <p className="mt-4 text-sm font-medium leading-snug">
                    {t("Can change the world.")}
                  </p>
                </div>
              </motion.article>

              {/* 6. Green statistics card */}
              <motion.article
                custom={5}
                variants={fadeUp}
                initial={reducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="col-span-6 row-span-2 flex min-h-[190px] flex-col justify-between rounded-[18px] bg-[#004C38] p-5 text-white sm:col-span-2"
              >
                <BookOpen size={23} className="text-[#D7E8C9]" />
                <div>
                  <p className="font-serif text-4xl font-semibold">
                    8,500+
                  </p>
                  <p className="mt-2 max-w-[180px] text-sm leading-snug text-white/85">
                    {t("Students showing improved academic performance.")}
                  </p>
                </div>
              </motion.article>

              {/* 7. Learning image */}
              <PhotoCard
                image={images.community}
                alt="Community and learning"
                title="Every child deserves a chance to learn."
                index={6}
                reducedMotion={reducedMotion}
                className="col-span-6 row-span-2 sm:col-span-2 sm:row-span-2"
              />

              {/* 8. Learning image */}
              <PhotoCard
                image={images.learning}
                alt="Child exploring learning"
                title="Give the gift of learning."
                index={7}
                reducedMotion={reducedMotion}
                className="col-span-6 row-span-2 sm:col-span-2 sm:row-span-2"
              />

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
