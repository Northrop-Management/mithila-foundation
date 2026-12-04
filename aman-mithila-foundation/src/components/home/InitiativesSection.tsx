
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowUpRight,
  GraduationCap,
  HandHeart,
  HeartPulse,
  type LucideIcon,
} from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useLanguage } from "@/lib/i18n";

type Initiative = {
  id: string;
  category: string;
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  surface: string;
  text: string;
  accent: string;
  orbitAngle: number;
};

// ============================================
// MITHILA HERITAGE CONTENT
// ============================================

const initiatives: Initiative[] = [
  {
    id: "madhubani-art",
    category: "MADHUBANI ART & PAINTING",
    // title: "Madhubani Art & Painting",
    description:
      "Discover the timeless beauty of Madhubani painting, a celebrated folk art tradition known for its intricate patterns, vibrant colours and stories inspired by nature, mythology and everyday life.",
    href: "/mithila-heritage/homepage/madhubani-art",
    image: "/images/homepage/mithilla/1.jpg",
    imageAlt: "Traditional Indian folk art and painting",
    icon: HandHeart,
    surface: "bg-[#F4EDE1]",
    text: "text-[#321613]",
    accent: "text-[#772523]",
    orbitAngle: 0,
  },
  {
    id: "festivals-traditions",
    category: "FESTIVALS & TRADITIONS",
    // title: "Festivals & Traditions",
    description:
      "Experience the cultural richness of Mithila through its traditional festivals, rituals, celebrations and customs that bring generations together and preserve a unique cultural identity.",
    href: "/mithila-heritage/homepage/festivals-traditions",
    image: "/images/homepage/mithilla/2.1.jpg",
    imageAlt: "Traditional Indian cultural celebration",
    icon: GraduationCap,
    surface: "bg-[#FCF6E9]",
    text: "text-[#321613]",
    accent: "text-[#735A53]",
    orbitAngle: Math.PI / 2,
  },
  {
    id: "folk-music-literature",
    category: "MUSIC & LITERATURE",
    // title: "Folk Music & Literature",
    description:
      "Celebrate the soulful folk songs, Maithili language, literature, poetry and storytelling traditions that reflect the emotions, wisdom and cultural heritage of Mithila.",
    href: "/mithila-heritage/homepage/folk-music-literature",
    image: "/images/homepage/mithilla/3.jpg",
    imageAlt: "Folk music and cultural performance",
    icon: HeartPulse,
    surface: "bg-[#244D26]",
    text: "text-[#FCF6E9]",
    accent: "text-[#F5BE3F]",
    orbitAngle: Math.PI,
  },
  {
    id: "crafts-local-heritage",
    category: "CRAFTS & HERITAGE",
    // title: "Crafts & Local Heritage",
    description:
      "Explore the traditional craftsmanship of Mithila, including bamboo work, sikki grass crafts, handmade creations and indigenous skills passed down through generations.",
    href: "/mithila-heritage/crafts-local-heritage",
    image: "/images/homepage/mithilla/4.jpg",
    imageAlt: "Traditional Mithila handicrafts and craftsmanship",
    icon: HandHeart,
    surface: "bg-[#E8DDCE]",
    text: "text-[#321613]",
    accent: "text-[#772523]",
    orbitAngle: (3 * Math.PI) / 2,
  },
];

// ============================================
// ORBIT CONFIGURATION
// ============================================

const MAX_ORBIT_RADIUS_X = 755;
const MAX_ORBIT_RADIUS_Y = 340;
const ORBIT_DEPTH_RADIUS = 280;
const ORBIT_ORIENTATION = (3 * Math.PI) / 4;
const ORBIT_SWEEP = (4 * Math.PI) / 3;
const ORBIT_PERSPECTIVE = 1400;
const MAX_CARD_WIDTH = 400;
const MAX_CARD_HEIGHT = 500;

type OrbitLayout = {
  cardWidth: number;
  cardHeight: number;
  radiusX: number;
  radiusY: number;
};

function getScaleForDepth(depth: number) {
  const foreground = Math.max(0, Math.min(1, (depth + 0.5) / 1.5));
  return 0.75 + foreground * 0.17;
}

function getFrontmostInitiative(progress: number) {
  const clampedProgress = Math.max(0, Math.min(1, progress));

  return initiatives.reduce((frontmost, initiative) => {
    const depth = Math.sin(
      initiative.orbitAngle + ORBIT_SWEEP * clampedProgress
    );

    const frontmostDepth = Math.sin(
      frontmost.orbitAngle + ORBIT_SWEEP * clampedProgress
    );

    return depth > frontmostDepth ? initiative : frontmost;
  }, initiatives[0]);
}

function getOrbitLayout(width: number, height: number): OrbitLayout {
  const cardWidth = Math.min(MAX_CARD_WIDTH, width * 0.34);

  const cardHeight = Math.min(
    MAX_CARD_HEIGHT,
    height * 0.68,
    cardWidth * (MAX_CARD_HEIGHT / MAX_CARD_WIDTH)
  );

  const edgePadding = 12;

  let radiusX = MAX_ORBIT_RADIUS_X;
  let radiusY = MAX_ORBIT_RADIUS_Y;

  for (let step = 0; step < 360; step += 1) {
    const angle = (step * Math.PI) / 180;
    const depth = Math.sin(angle);
    const z = ORBIT_DEPTH_RADIUS * depth;

    const perspectiveScale =
      ORBIT_PERSPECTIVE / (ORBIT_PERSPECTIVE - z);

    const projectedScale =
      getScaleForDepth(depth) * perspectiveScale;

    const halfWidth = (cardWidth * projectedScale) / 2;
    const halfHeight = (cardHeight * projectedScale) / 2;

    const horizontalFactor = Math.abs(
      Math.cos(angle) * Math.cos(ORBIT_ORIENTATION)
    );

    const verticalFactor = Math.abs(
      Math.cos(angle) * Math.sin(ORBIT_ORIENTATION)
    );

    if (horizontalFactor > 0.001) {
      radiusX = Math.min(
        radiusX,
        Math.max(
          0,
          (width / 2 - halfWidth - edgePadding) / horizontalFactor
        )
      );
    }

    if (verticalFactor > 0.001) {
      radiusY = Math.min(
        radiusY,
        Math.max(
          0,
          (height / 2 - halfHeight - edgePadding) / verticalFactor
        )
      );
    }
  }

  return {
    cardWidth,
    cardHeight,
    radiusX,
    radiusY,
  };
}

// ============================================
// REDUCED MOTION
// ============================================

function subscribeToReducedMotion(onChange: () => void) {
  const mediaQuery = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

// ============================================
// DESKTOP ORBIT CARD
// ============================================

function OrbitingInitiativeCard({
  initiative,
  scrollProgress,
  reducedMotion,
  orbitLayout,
}: {
  initiative: Initiative;
  scrollProgress: MotionValue<number>;
  reducedMotion: boolean;
  orbitLayout: OrbitLayout;
}) {
  const { t } = useLanguage();

  const angle = useTransform(
    scrollProgress,
    [0, 1],
    [
      initiative.orbitAngle,
      initiative.orbitAngle +
        (reducedMotion ? 0 : ORBIT_SWEEP),
    ]
  );

  const x = useTransform(
    angle,
    (value) =>
      -orbitLayout.radiusX *
      Math.cos(value) *
      Math.cos(ORBIT_ORIENTATION)
  );

  const y = useTransform(
    angle,
    (value) =>
      orbitLayout.radiusY *
      Math.cos(value) *
      Math.sin(ORBIT_ORIENTATION)
  );

  const z = useTransform(
    angle,
    (value) => ORBIT_DEPTH_RADIUS * Math.sin(value)
  );

  const scale = useTransform(z, (value) => {
    return getScaleForDepth(value / ORBIT_DEPTH_RADIUS);
  });

  const opacity = useTransform(z, (value) => {
    const depth = value / ORBIT_DEPTH_RADIUS;

    if (depth < 0) {
      const fade = Math.max(
        0,
        Math.min(1, (depth + 1) / 0.45)
      );

      return 0.4 + 0.15 * fade * fade * (3 - 2 * fade);
    }

    const fade = Math.max(
      0,
      Math.min(1, depth / 0.55)
    );

    return 0.55 + 0.45 * (fade * fade * (3 - 2 * fade));
  });

  const zIndex = useTransform(z, (value) => {
    const depth = value / ORBIT_DEPTH_RADIUS;

    return depth > 0
      ? 4 + Math.round(depth * 100)
      : 1 + Math.round(depth + 1);
  });

  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{
        width: orbitLayout.cardWidth,
        height: orbitLayout.cardHeight,
        x,
        y,
        z,
        scale,
        opacity,
        zIndex,
        willChange: "transform, opacity",
      }}
      transformTemplate={({ x, y, z, scale }) =>
        `translate3d(calc(-50% + ${x}), calc(-50% + ${y}), ${z}) scale(${scale})`
      }
    >
      <Link
        href={initiative.href}
        className="group relative block h-full w-full overflow-hidden rounded-[24px] border border-white/70 bg-[#F4EDE1] shadow-[0_18px_48px_rgba(50,22,19,0.14)] outline-offset-4 transition-shadow duration-300 hover:shadow-[0_24px_56px_rgba(50,22,19,0.2)] focus-visible:outline-[3px] focus-visible:outline-home-gold sm:rounded-[28px]"
        aria-label={`${t("Explore")} ${t(initiative.title)}`}
      >
        <Image
          src={initiative.image}
          alt={t(initiative.imageAlt)}
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 1024px) 34vw, 100vw"
          priority={initiative.id === "madhubani-art"}
          quality={75}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
        />
      </Link>
    </motion.div>
  );
}

// ============================================
// MOBILE STICKY CARD
// ============================================

function InitiativeStackCard({
  initiative,
  index,
  cardCount,
  scrollProgress,
  reducedMotion,
}: {
  initiative: Initiative;
  index: number;
  cardCount: number;
  scrollProgress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const { t } = useLanguage();
  const Icon = initiative.icon;

  const rangeStart = index / cardCount;
  const rangeEnd = (index + 1) / cardCount;

  const topOffset = reducedMotion
    ? 72 + index * 8
    : 92 + index * 16;

  const scale = useTransform(
    scrollProgress,
    [rangeStart, rangeEnd],
    reducedMotion ? [1, 1] : [1, 0.92]
  );

  const opacity = useTransform(
    scrollProgress,
    [rangeStart, rangeEnd],
    reducedMotion ? [1, 1] : [1, 0.86]
  );

  const imageY = useTransform(
    scrollProgress,
    [rangeStart, rangeEnd],
    reducedMotion ? ["0%", "0%"] : ["5%", "-5%"]
  );

  const imageScale = useTransform(
    scrollProgress,
    [rangeStart, rangeEnd],
    reducedMotion ? [1, 1] : [1.05, 1]
  );

  return (
    <motion.article
      className="group sticky mb-[14vh] min-h-[65svh] origin-top"
      style={{
        top: `${topOffset}px`,
        zIndex: index + 1,
        scale,
        opacity,
        transformOrigin: "top center",
      }}
    >
      <div
        className={`grid min-h-[65svh] overflow-hidden rounded-[30px] border border-[#321613]/10 p-6 shadow-[0_24px_70px_rgba(50,22,19,0.12)] sm:p-8 lg:min-h-[72vh] lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-10 lg:p-12 ${initiative.surface} ${initiative.text}`}
      >
        <motion.div
          className="mb-6 flex flex-col justify-center lg:mb-0"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: reducedMotion ? 0 : 0.6,
            ease: "easeOut",
          }}
        >
          <span
            className={`mb-4 inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] ${initiative.accent}`}
          >
            <Icon size={16} strokeWidth={1.7} />
            {t(initiative.category)}
          </span>

          {/* <h2 className="max-w-[510px] font-serif text-[clamp(2rem,4vw,4rem)] leading-[1.03]">
            {t(initiative.title)}
          </h2> */}

          <p className="mt-5 max-w-[440px] text-sm leading-7 opacity-80 sm:text-base">
            {t(initiative.description)}
          </p>

          <Link
            href={initiative.href}
            className={`mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold ${initiative.accent} outline-offset-4 focus-visible:outline-[3px] focus-visible:outline-home-gold`}
          >
            {t("Explore this heritage")}
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>

        <div className="relative h-[32vh] min-h-[230px] overflow-hidden rounded-[24px] bg-[#E8DDCE] sm:h-[38vh] lg:h-[54vh] lg:min-h-[340px]">
          <motion.div
            className="absolute inset-0"
            style={{
              y: imageY,
              scale: imageScale,
            }}
          >
            <Image
              src={initiative.image}
              alt={t(initiative.imageAlt)}
              fill
              sizes="(min-width: 1024px) 56vw, 100vw"
              priority={index === 0}
              quality={80}
              className="object-cover"
            />
          </motion.div>

          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#321613]/20 to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </motion.article>
  );
}

// ============================================
// CLOSING SECTION
// ============================================

function ClosingCard({
  index,
  reducedMotion,
  sticky = true,
}: {
  index: number;
  reducedMotion: boolean;
  sticky?: boolean;
}) {
  const { t } = useLanguage();

  const topOffset = reducedMotion
    ? 72 + index * 8
    : 92 + index * 16;

  return (
    <article
      className={`${sticky ? "sticky" : "relative"} min-h-[65svh]`}
      style={
        sticky
          ? {
              top: `${topOffset}px`,
              zIndex: index + 1,
            }
          : undefined
      }
    >
      <div className="flex min-h-[65svh] flex-col items-center justify-center rounded-[30px] bg-[#244D26] px-7 py-12 text-center text-[#FCF6E9] shadow-[0_24px_70px_rgba(50,22,19,0.18)] sm:px-12 lg:min-h-[72vh] lg:px-20">
        <motion.div
          className="mx-auto max-w-[850px]"
          initial={reducedMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reducedMotion ? 0 : 0.8,
            ease: "easeOut",
          }}
        >
          <h2 className="mt-5 font-serif text-[clamp(2.4rem,5vw,5rem)] font-bold leading-[1.02]">
            {t("Preserving Mithila's Heritage, Celebrating Its Identity.")}
          </h2>

          <p className="mx-auto mt-6 max-w-[680px] text-base leading-7 text-[#FCF6E9]/80 sm:text-lg">
            {t(
              "Discover the traditions, artistic expressions and cultural roots that make Mithila a living heritage worth celebrating and preserving."
            )}
          </p>

          <Link
            href="/mithila-heritage"
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#F5BE3F] to-[#E09175] px-7 py-4 text-sm font-bold text-[#321613] shadow-[0_12px_30px_rgba(245,190,63,0.2)] outline-offset-4 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(245,190,63,0.3)] focus-visible:outline-[3px] focus-visible:outline-[#FCF6E9]"
          >
            {t("Explore Mithila Heritage")}

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </article>
  );
}

// ============================================
// MAIN INITIATIVES SECTION
// ============================================

export default function InitiativesSection() {
  const { t } = useLanguage();

  const stackRef = useRef<HTMLDivElement | null>(null);
  const orbitTrackRef = useRef<HTMLDivElement | null>(null);
  const orbitStageRef = useRef<HTMLDivElement | null>(null);

  const [orbitLayout, setOrbitLayout] = useState<OrbitLayout>(
    () => getOrbitLayout(1200, 812)
  );

  const [activeInitiative, setActiveInitiative] =
    useState<Initiative>(initiatives[0]);

  const activeInitiativeIdRef = useRef(initiatives[0].id);

  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );

  const { scrollYProgress: stackProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  const { scrollYProgress: orbitProgress } = useScroll({
    target: orbitTrackRef,
    offset: ["start start", "end end"],
  });

  const cardCount = initiatives.length + 1;

  // Update active heritage theme during orbit scrolling.

  useMotionValueEvent(orbitProgress, "change", (progress) => {
    const nextInitiative = reducedMotion
      ? initiatives[0]
      : getFrontmostInitiative(progress);

    if (activeInitiativeIdRef.current === nextInitiative.id) {
      return;
    }

    activeInitiativeIdRef.current = nextInitiative.id;
    setActiveInitiative(nextInitiative);
  });

  useEffect(() => {
    const nextInitiative = reducedMotion
      ? initiatives[0]
      : getFrontmostInitiative(orbitProgress.get());

    if (activeInitiativeIdRef.current === nextInitiative.id) {
      return;
    }

    activeInitiativeIdRef.current = nextInitiative.id;
    setActiveInitiative(nextInitiative);
  }, [orbitProgress, reducedMotion]);

  // Calculate orbit dimensions responsively.

  useEffect(() => {
    const stage = orbitStageRef.current;

    if (!stage) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];

      if (
        !entry ||
        entry.contentRect.width <= 0 ||
        entry.contentRect.height <= 0
      ) {
        return;
      }

      setOrbitLayout(
        getOrbitLayout(
          entry.contentRect.width,
          entry.contentRect.height
        )
      );
    });

    observer.observe(stage);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="what-we-do"
      aria-labelledby="what-we-do-heading"
      className="bg-[#FCF6E9] px-5 py-20 text-[#321613] sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px]">

        {/* SECTION HEADER */}

        <motion.header
          className="mx-auto mb-12 max-w-[720px] text-center lg:mb-16"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: reducedMotion ? 0 : 0.65,
            ease: "easeOut",
          }}
        >
          <h2
            id="what-we-do-heading"
            className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02]"
          >
            {t("The Timeless Heritage of Mithila.")}
          </h2>
        </motion.header>

        {/* DESKTOP CIRCULAR ORBIT */}

        <div
          ref={orbitTrackRef}
          className={
            reducedMotion
              ? "hidden lg:block lg:h-[850px]"
              : "hidden lg:block lg:h-[200svh]"
          }
        >
          <div
            className={
              reducedMotion
                ? "relative h-[850px] w-full"
                : "sticky top-[88px] h-[calc(100svh-88px)] w-full"
            }
          >
            <div
              ref={orbitStageRef}
              className="relative mx-auto h-full w-full max-w-[1200px]"
              role="group"
              aria-label={t(
                "Madhubani art, festivals, folk music and traditional crafts of Mithila"
              )}
              style={{
                perspective: `${ORBIT_PERSPECTIVE}px`,
                transformStyle: "preserve-3d",
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                {initiatives.map((initiative) => (
                  <OrbitingInitiativeCard
                    key={initiative.id}
                    initiative={initiative}
                    scrollProgress={orbitProgress}
                    reducedMotion={reducedMotion}
                    orbitLayout={orbitLayout}
                  />
                ))}
              </div>

              {/* RIGHT SIDE ACTIVE CONTENT */}

              <motion.aside
                className="pointer-events-none absolute inset-0 z-[110]"
                aria-label={t("Mithila heritage highlights")}
                initial={
                  reducedMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 18,
                      }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.7,
                  ease: "easeOut",
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute right-[8%] top-[2%] aspect-square w-[clamp(130px,17vw,210px)] rounded-full bg-[#E09175]/10"
                />

                <div className="absolute right-[2%] top-[6%] w-[24%] min-w-[180px] max-w-[260px]">
                  <motion.div
                    key={activeInitiative.id}
                    initial={
                      reducedMotion
                        ? false
                        : {
                            opacity: 0,
                            y: 10,
                          }
                    }
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.35,
                      ease: "easeOut",
                    }}
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    <span className="text-[11px] font-extrabold tracking-[0.16em] text-[#735A53] sm:text-xs">
                      {t(activeInitiative.category)}
                    </span>

                    <h3 className="mt-2 font-sans text-[clamp(1.35rem,2.4vw,2.25rem)] leading-[1.08] text-[#772523]">
                      {t(activeInitiative.title)}
                    </h3>

                    <p className="mt-3 text-[11px] leading-5 text-[#735A53] sm:text-xs">
                      {t(activeInitiative.description)}
                    </p>
                  </motion.div>
                </div>

                {/* BOTTOM LEFT CONTENT */}

                <div
                  aria-hidden="true"
                  className="absolute bottom-[-1%] left-[-2%] aspect-square w-[clamp(150px,19vw,230px)] rounded-full bg-[#E09175]/10"
                />

                <h3 className="absolute bottom-[2%] left-[5%] w-[26%] min-w-[190px] max-w-[280px] font-sans text-[clamp(1.35rem,2.4vw,2.25rem)] leading-[1.08] text-[#321613]">
                  {t(
                    "A celebration of Mithila's art, traditions, music and cultural identity."
                  )}
                </h3>
              </motion.aside>
            </div>
          </div>
        </div>

        {/* MOBILE STICKY CARDS */}

        <div
          ref={stackRef}
          className="relative pb-[38vh] lg:hidden"
        >
          {initiatives.map((initiative, index) => (
            <InitiativeStackCard
              key={initiative.id}
              initiative={initiative}
              index={index}
              cardCount={cardCount}
              scrollProgress={stackProgress}
              reducedMotion={reducedMotion}
            />
          ))}

          <ClosingCard
            index={initiatives.length}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* DESKTOP CLOSING SECTION */}

        <div className="mt-16 hidden lg:block">
          <ClosingCard
            index={initiatives.length}
            reducedMotion={reducedMotion}
            sticky={false}
          />
        </div>
      </div>
    </section>
  );
}
