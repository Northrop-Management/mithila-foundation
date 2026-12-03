
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MoveRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const communityImage =
  "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1600&q=85";

const childrenImage =
  "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=85";

const cultureImage =
  "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=800&q=85";

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function IntroductionSection() {
  const reduceMotion = useReducedMotion();
  const { t } = useLanguage();

  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="relative isolate overflow-hidden bg-home-ivory pt-[130px] pb-[115px] max-[700px]:pt-[82px] max-[700px]:pb-[75px]"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 size-[500px] rounded-full bg-home-sand/40 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 size-[450px] rounded-full bg-home-sage/10 blur-3xl" />

      <div className="mx-auto w-[min(1180px,calc(100%-100px))] max-[1024px]:w-[min(calc(100%-60px),900px)] max-[700px]:w-[calc(100%-42px)]">

        {/* ================= SECTION HEADING ================= */}

        <div className="mb-[65px] grid grid-cols-[1.25fr_0.75fr] items-end gap-[70px] max-[1024px]:gap-[35px] max-[700px]:mb-[35px] max-[700px]:grid-cols-1 max-[700px]:gap-[22px]">

          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={reveal}
            className="max-w-[720px]"
          >
            <span className="inline-flex items-center gap-[13px] text-[11px] font-bold tracking-[0.2em] text-home-burgundy uppercase">
              <span className="inline-block h-px w-[34px] bg-home-gold" />
              {t("02 / WHO WE ARE")}
            </span>

            <h2 id="who-we-are-heading" className="mt-[22px] font-serif text-[clamp(48px,5.4vw,72px)] leading-[1.04] font-medium tracking-[-0.05em] text-home-plum max-[700px]:mt-[18px] max-[700px]:text-[clamp(43px,11vw,57px)]">
              {t("A purpose that")}
              <br />
              <em className="font-normal text-home-burgundy">
                {t("begins with people.")}
              </em>
            </h2>
          </motion.div>

          <motion.p
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={reveal}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              delay: reduceMotion ? 0 : 0.15,
            }}
            className="mb-2 max-w-[430px] text-[16px] leading-[1.9] text-home-muted max-[700px]:text-[14px]"
          >
            {t(
              "A society grows stronger when every individual has the opportunity to learn, develop and live with dignity.",
            )}
          </motion.p>
        </div>

        {/* ================= MAIN CONTENT ================= */}

        <div className="grid grid-cols-[1.08fr_0.92fr] items-stretch gap-6 max-[700px]:grid-cols-1 max-[700px]:gap-[35px]">

          {/* ================= LEFT: ORGANIC IMAGE COLLAGE ================= */}

          <div className="relative min-h-[610px] max-[1024px]:min-h-[540px] max-[700px]:min-h-[500px]">

            {/* Outer organic gold outline */}
            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : {
                      rotate: [0, 4, 0],
                      scale: [1, 1.02, 1],
                    }
              }
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-[8%] top-[5%] h-[500px] w-[410px] rounded-[48%_52%_45%_55%/42%_43%_57%_58%] border border-home-gold/80 max-[1024px]:h-[440px] max-[1024px]:w-[360px] max-[700px]:left-1/2 max-[700px]:h-[400px] max-[700px]:w-[320px] max-[700px]:-translate-x-1/2"
            />

            {/* Second dashed organic outline */}
            <div className="absolute left-[11%] top-[3%] h-[515px] w-[420px] rotate-[5deg] rounded-[45%_55%_55%_45%/48%_40%_60%_52%] border border-dashed border-home-sage/50 max-[1024px]:h-[455px] max-[1024px]:w-[370px] max-[700px]:left-1/2 max-[700px]:h-[410px] max-[700px]:w-[330px] max-[700px]:-translate-x-1/2" />

            {/* Decorative circular ring */}
            <motion.div
              animate={reduceMotion ? {} : { rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute right-[3%] top-[10%] size-[90px] rounded-full border border-dashed border-home-gold/60"
            />

            {/* Main image frame */}
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.88, y: 30 }
              }
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group absolute left-1/2 top-[4%] z-10 h-[490px] w-[370px] -translate-x-1/2 rotate-[-3deg] rounded-[48%_52%_43%_57%/38%_42%_58%_62%] border-[10px] border-white bg-white p-[5px] shadow-[0_25px_60px_rgba(53,29,50,0.14)] transition-transform duration-700 hover:rotate-0 hover:scale-[1.02] max-[1024px]:h-[420px] max-[1024px]:w-[320px] max-[700px]:h-[385px] max-[700px]:w-[290px]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[inherit]">
                <Image
                  src={communityImage}
                  alt="People connecting at a community gathering"
                  fill
                  priority
                  sizes="(max-width: 700px) 290px, (max-width: 1024px) 320px, 370px"
                  quality={80}
                  className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-home-plum/30 via-transparent to-transparent" />

                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/50 bg-white/15 px-5 py-2 text-[9px] font-bold tracking-[0.2em] text-white backdrop-blur-md">
                  PEOPLE · PURPOSE · POSSIBILITY
                </div>

                <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-home-gold/30" />
              </div>
            </motion.div>

            {/* Left overlapping image */}
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, x: -50, rotate: -18 }
              }
              whileInView={{
                opacity: 1,
                x: 0,
                rotate: -9,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3 }}
              whileHover={
                reduceMotion
                  ? {}
                  : { y: -12, rotate: 0, scale: 1.05 }
              }
              className="group absolute bottom-[2%] left-[-1%] z-20 h-[190px] w-[175px] overflow-hidden rounded-[35%_65%_60%_40%/45%_35%_65%_55%] border-[8px] border-white bg-white p-1 shadow-[0_18px_45px_rgba(53,29,50,0.18)] max-[1024px]:h-[155px] max-[1024px]:w-[145px] max-[700px]:bottom-[0%] max-[700px]:left-[-2%] max-[700px]:h-[140px] max-[700px]:w-[130px]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[inherit]">
                <Image
                  src={childrenImage}
                  alt="Children enjoying their childhood"
                  fill
                  sizes="175px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-home-gold/50" />
              </div>
            </motion.div>

            {/* Left image gold outline */}
            <div className="absolute bottom-[1%] left-[-2%] z-0 h-[195px] w-[180px] -rotate-[15deg] rounded-[35%_65%_60%_40%/45%_35%_65%_55%] border-2 border-home-gold max-[1024px]:h-[160px] max-[1024px]:w-[150px] max-[700px]:h-[145px] max-[700px]:w-[135px]" />

            {/* Right overlapping culture image */}
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, x: 50, rotate: 18 }
              }
              whileInView={{
                opacity: 1,
                x: 0,
                rotate: 8,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.5 }}
              whileHover={
                reduceMotion
                  ? {}
                  : { y: -12, rotate: 0, scale: 1.05 }
              }
              className="group absolute bottom-[1%] right-[-1%] z-20 h-[190px] w-[175px] overflow-hidden rounded-[65%_35%_40%_60%/35%_55%_45%_65%] border-[8px] border-white bg-white p-1 shadow-[0_18px_45px_rgba(53,29,50,0.18)] max-[1024px]:h-[155px] max-[1024px]:w-[145px] max-[700px]:bottom-[-1%] max-[700px]:right-[-2%] max-[700px]:h-[140px] max-[700px]:w-[130px]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[inherit]">
                <Image
                  src={cultureImage}
                  alt="Colorful cultural folk-style artwork"
                  fill
                  sizes="175px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-home-sage/50" />
              </div>
            </motion.div>

            {/* Right image outline */}
            <div className="absolute bottom-0 right-[-2%] z-0 h-[195px] w-[180px] rotate-[15deg] rounded-[65%_35%_40%_60%/35%_55%_45%_65%] border-2 border-home-sage max-[1024px]:h-[160px] max-[1024px]:w-[150px] max-[700px]:h-[145px] max-[700px]:w-[135px]" />

            {/* Decorative lines */}
            <div className="absolute left-[2%] top-[16%] z-30 flex -rotate-12 gap-2">
              <span className="h-7 w-1.5 rotate-12 rounded-full bg-home-gold" />
              <span className="h-7 w-1.5 rotate-12 rounded-full bg-home-sage" />
              <span className="h-7 w-1.5 rotate-12 rounded-full bg-home-burgundy" />
            </div>

            {/* Floating decorative star */}
            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : {
                      y: [0, -12, 0],
                      rotate: [0, 15, 0],
                    }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-[5%] top-[2%] z-30 text-5xl text-home-gold"
            >
              ✳
            </motion.div>

            {/* Floating badge */}
            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : {
                      y: [0, -10, 0],
                    }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-[-2%] top-[62%] z-30 flex items-center gap-3 rounded-2xl border border-home-gold/20 bg-white/95 px-4 py-3 shadow-[0_12px_40px_rgba(53,29,50,0.12)] backdrop-blur-md max-[700px]:right-[-1%] max-[700px]:top-[58%]"
            >
              <span className="grid size-10 place-items-center rounded-full bg-home-gold/15 text-home-gold">
                <span className="text-xl">✳</span>
              </span>

              <div>
                <p className="text-xs font-bold text-home-plum">
                  People first.
                </p>
                <p className="text-[10px] text-home-muted">
                  Change together.
                </p>
              </div>
            </motion.div>
          </div>

          {/* ================= RIGHT: STORY CONTENT ================= */}

          <div className="flex flex-col gap-6 max-[700px]:gap-[15px]">

            {/* Quote / purpose card */}
            <motion.div
              initial={
                reduceMotion ? false : { opacity: 0, y: 35 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: reduceMotion ? 0 : 0.15,
              }}
              className="relative flex min-h-[340px] flex-1 flex-col justify-center overflow-hidden bg-home-sand p-11 max-[1024px]:p-[30px] max-[700px]:min-h-[290px] max-[700px]:px-[25px] max-[700px]:py-[30px]"
            >
              {/* Decorative quotation mark */}
              <span className="absolute right-7 top-2 font-serif text-[110px] leading-none text-home-gold/40">
                “
              </span>

              {/* Decorative circle */}
              <div className="pointer-events-none absolute -right-16 -bottom-20 size-64 rounded-full border border-home-gold/20" />

              <span className="relative z-[1] mb-5 text-[10px] font-bold tracking-[0.2em] text-home-burgundy uppercase">
                Our Purpose
              </span>

              <h3 className="relative z-[1] mb-[18px] font-serif text-[clamp(28px,3vw,39px)] leading-[1.16] font-medium text-home-plum max-[700px]:text-[33px]">
                Serving communities.
                <br />
                Encouraging opportunity.
                <br />
                <em className="font-normal text-home-burgundy">
                  Inspiring hope.
                </em>
              </h3>

              <p className="relative z-[1] mb-[25px] max-w-[390px] text-[13px] leading-[1.8] text-home-muted">
                Our purpose is rooted in the belief that social
                development begins with people and their potential.
              </p>

              <Link
                href="/about"
                className="group relative z-[1] inline-flex w-fit items-center gap-[11px] text-[12px] font-bold text-home-burgundy transition-all duration-300 hover:gap-[17px]"
              >
                Discover our story
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>

            {/* Cultural identity card */}
            <motion.div
              initial={
                reduceMotion ? false : { opacity: 0, y: 35 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: reduceMotion ? 0 : 0.25,
              }}
              className="group relative min-h-[250px] overflow-hidden bg-home-sand max-[700px]:min-h-[230px]"
            >
              <Image
                src={cultureImage}
                alt="Colorful folk-style cultural artwork"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                quality={80}
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-home-plum/90 via-home-plum/20 to-transparent" />

              {/* Cultural image caption */}
              <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between gap-4 px-6 py-5 text-white">
                <div>
                  <span className="mb-2 block text-[9px] font-bold tracking-[0.2em] text-home-gold uppercase">
                    Our Heritage
                  </span>

                  <h3 className="font-serif text-2xl">
                    Rooted in Mithila.
                  </h3>
                </div>

                <span className="mb-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/50 transition-all duration-300 group-hover:bg-white group-hover:text-home-plum">
                  <ArrowUpRight size={19} />
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ================= ORGANIZATION IDENTITY ================= */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mt-[75px] grid grid-cols-[0.6fr_1.4fr_0.55fr] items-start gap-[35px] border-t border-home-gold/50 pt-[35px] max-[1024px]:grid-cols-[1fr_2fr] max-[700px]:mt-[45px] max-[700px]:grid-cols-1 max-[700px]:gap-[18px] max-[700px]:pt-[25px]"
        >
          <div>
            <span className="inline-flex items-center gap-[13px] text-[11px] font-bold tracking-[0.2em] text-home-burgundy uppercase">
              <span className="inline-block h-px w-[34px] bg-home-gold" />
              OUR IDENTITY
            </span>
          </div>

          <p className="m-0 max-w-[610px] text-[14px] leading-[1.95] text-home-muted max-[700px]:text-[13px]">
            Aman Mithila Seva Foundation is a Section 8 company
            established with a focus on healthcare, education, child
            welfare, women&apos;s welfare and other social services.
            With cultural roots in Mithila and an area of operation
            across India, the foundation looks towards a more
            inclusive and compassionate society.
          </p>

          <Link
            href="/about"
            className="group mt-1 inline-flex w-fit items-center justify-self-end gap-[11px] text-[12px] font-bold text-home-burgundy transition-all duration-300 hover:gap-[17px] max-[1024px]:col-start-2 max-[1024px]:justify-self-start max-[700px]:col-auto"
          >
            Read more about us
            <MoveRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
