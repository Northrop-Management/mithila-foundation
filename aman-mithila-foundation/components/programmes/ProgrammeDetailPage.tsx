
"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Baby,
  BookOpen,
  CheckCircle2,
  HandHeart,
  Heart,
  HeartPulse,
  Users,
  Handshake,
  Sparkles,
  Target,
} from "lucide-react";

import type { Programme } from "@/src/data/programmes";
import { programmes } from "@/src/data/programmes";
import { useLanguage } from "@/lib/i18n";

type Props = {
  programme: Programme;
};

type Slide = {
  src: string;
  alt: string;
  label: string;
};

type ProgrammeDesign = {
  accent: string;
  deep: string;
  surface: string;
  heroSurface: string;
  imageShape: string;
  copyOrder: string;
  imageOrder: string;
  galleryLayout: "healthcare" | "education" | "child-welfare" | "women-welfare" | "social-services";
  heroCaption: string;
  heroFootnote: string;
  introTitle: string;
  galleryTitle: string;
  galleryDescription: string;
  activitiesTitle: string;
  beneficiaryTitle: string;
  commitmentTitle: string;
  supportingSlides: [Slide, Slide];
  gallerySlides: [Slide, Slide, Slide];
};

type ProgrammeThemeStyle = CSSProperties & {
  "--programme-accent": string;
  "--programme-deep": string;
  "--programme-surface": string;
  "--programme-hero-surface": string;
};

const programmeDesigns: Record<string, ProgrammeDesign> = {
  healthcare: {
    accent: "#735A53",
    deep: "#772523",
    surface: "#F4EDE1",
    heroSurface: "#FAEEE8",
    imageShape: "rounded-[34px_110px_34px_34px]",
    copyOrder: "lg:order-1",
    imageOrder: "lg:order-2",
    galleryLayout: "healthcare",
    heroCaption: "Care begins with awareness.",
    heroFootnote: "Reliable information. Qualified care. Healthier communities.",
    introTitle: "Health information can help people make informed choices.",
    galleryTitle: "Small steps towards healthier communities.",
    galleryDescription:
      "A look at the people, knowledge and partnerships that can support community well-being.",
    activitiesTitle: "Awareness, information and trusted support.",
    beneficiaryTitle: "Who this work hopes to support",
    commitmentTitle: "Health initiatives need qualified partners.",
    supportingSlides: [
      {
        src: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1400&q=85",
        alt: "Healthcare professional speaking with a patient",
        label: "COMMUNITY HEALTH",
      },
      {
        src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=85",
        alt: "Medical professional preparing healthcare resources",
        label: "HEALTH AWARENESS",
      },
    ],
    gallerySlides: [
      {
        src: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=85",
        alt: "Doctor speaking with a patient in a clinic",
        label: "PATIENT CARE",
      },
      {
        src: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=900&q=85",
        alt: "Healthcare worker supporting community health",
        label: "HEALTH EDUCATION",
      },
      {
        src: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85",
        alt: "Healthcare professional preparing for a consultation",
        label: "PROFESSIONAL SUPPORT",
      },
    ],
  },
  education: {
    accent: "#772523",
    deep: "#321613",
    surface: "#FCF6E9",
    heroSurface: "#FBF1D9",
    imageShape: "rounded-[14px_100px_14px_14px]",
    copyOrder: "lg:order-2",
    imageOrder: "lg:order-1",
    galleryLayout: "education",
    heroCaption: "Learning grows through opportunity.",
    heroFootnote: "Curiosity, learning and practical skills for every learner.",
    introTitle: "Learning opens paths to opportunity and confidence.",
    galleryTitle: "Curiosity is where learning begins.",
    galleryDescription:
      "Learning spaces can encourage curiosity, confidence and new possibilities.",
    activitiesTitle: "Building confidence through learning.",
    beneficiaryTitle: "Who learning initiatives hope to reach",
    commitmentTitle: "Every learner deserves room to grow.",
    supportingSlides: [
      {
        src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=85",
        alt: "Students learning together in a classroom",
        label: "LEARNING TOGETHER",
      },
      {
        src: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1400&q=85",
        alt: "Books and learning materials arranged on a table",
        label: "KNOWLEDGE & SKILLS",
      },
    ],
    gallerySlides: [
      {
        src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=85",
        alt: "Students learning together at a table",
        label: "SHARED LEARNING",
      },
      {
        src: "https://images.unsplash.com/photo-1511629091441-ee46146481b6?auto=format&fit=crop&w=900&q=85",
        alt: "Students learning together in a classroom",
        label: "NEW POSSIBILITIES",
      },
      {
        src: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=900&q=85",
        alt: "A welcoming library for study and discovery",
        label: "ROOM TO DISCOVER",
      },
    ],
  },
  "child-welfare": {
    accent: "#E09175",
    deep: "#772523",
    surface: "#F4EDE1",
    heroSurface: "#FAEEE8",
    imageShape: "rounded-[48%_48%_18px_18px]",
    copyOrder: "lg:order-1",
    imageOrder: "lg:order-2",
    galleryLayout: "child-welfare",
    heroCaption: "Every child deserves the chance to thrive.",
    heroFootnote: "Safety, dignity and care at the heart of every decision.",
    introTitle: "Children thrive when safety, care and opportunity grow together.",
    galleryTitle: "Every child deserves room to grow.",
    galleryDescription:
      "Safe, supportive environments help children learn, develop and feel valued.",
    activitiesTitle: "Care, safety and positive development.",
    beneficiaryTitle: "Children and the people who care for them",
    commitmentTitle: "Child safety comes first.",
    supportingSlides: [
      {
        src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1400&q=85",
        alt: "Children sharing a positive moment together",
        label: "CHILD DEVELOPMENT",
      },
      {
        src: "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?auto=format&fit=crop&w=1400&q=85",
        alt: "Children taking part in a group activity",
        label: "SAFE SPACES",
      },
    ],
    gallerySlides: [
      {
        src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=85",
        alt: "Child enjoying a playful outdoor moment",
        label: "ROOM TO GROW",
      },
      {
        src: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=900&q=85",
        alt: "Children taking part in a group activity",
        label: "SAFE SPACES",
      },
      {
        src: "https://images.unsplash.com/photo-1537655780520-1e392ead81f2?auto=format&fit=crop&w=900&q=85",
        alt: "Children sharing a positive moment",
        label: "CARE & CONNECTION",
      },
    ],
  },
  "women-welfare": {
    accent: "#E09175",
    deep: "#772523",
    surface: "#FCF6E9",
    heroSurface: "#F8ECE8",
    imageShape: "rounded-[110px_110px_18px_18px]",
    copyOrder: "lg:order-2",
    imageOrder: "lg:order-1",
    galleryLayout: "women-welfare",
    heroCaption: "Opportunity grows when women are supported.",
    heroFootnote: "Skills and support can help unlock new opportunities.",
    introTitle: "Opportunity grows when women have knowledge, skills and support.",
    galleryTitle: "When women thrive, communities grow.",
    galleryDescription:
      "Knowledge, skills and supportive networks can open new possibilities.",
    activitiesTitle: "Creating space for learning and participation.",
    beneficiaryTitle: "Women and communities at the heart of this work",
    commitmentTitle: "Respect, dignity and opportunity belong together.",
    supportingSlides: [
      {
        src: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1400&q=85",
        alt: "Women collaborating in a community group",
        label: "COMMUNITY & CONNECTION",
      },
      {
        src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1400&q=85",
        alt: "Woman looking confidently towards the camera",
        label: "DIGNITY & OPPORTUNITY",
      },
    ],
    gallerySlides: [
      {
        src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85",
        alt: "Woman sharing her ideas in a professional setting",
        label: "VOICE & LEADERSHIP",
      },
      {
        src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85",
        alt: "Confident woman looking towards the camera",
        label: "DIGNITY",
      },
      {
        src: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=85",
        alt: "Portrait of a woman",
        label: "OPPORTUNITY",
      },
    ],
  },
  "social-services": {
    accent: "#4D884F",
    deep: "#244D26",
    surface: "#F4EDE1",
    heroSurface: "#EDF3E9",
    imageShape: "rounded-[18px_86px_18px_86px]",
    copyOrder: "lg:order-1",
    imageOrder: "lg:order-2",
    galleryLayout: "social-services",
    heroCaption: "Strong communities grow together.",
    heroFootnote: "Listen first. Build partnerships. Strengthen communities.",
    introTitle: "Strong communities grow when people are heard and included.",
    galleryTitle: "Change grows from community.",
    galleryDescription:
      "Listening, inclusion and collaboration can help communities shape meaningful support.",
    activitiesTitle: "Listening, connecting and working together.",
    beneficiaryTitle: "Communities and people seeking support",
    commitmentTitle: "Community work starts by listening.",
    supportingSlides: [
      {
        src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=85",
        alt: "Community volunteers working together",
        label: "COMMUNITY ACTION",
      },
      {
        src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
        alt: "People discussing a community project",
        label: "SHARED PURPOSE",
      },
    ],
    gallerySlides: [
      {
        src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",
        alt: "Community members gathering outdoors",
        label: "COMMUNITY FIRST",
      },
      {
        src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85",
        alt: "People connecting and supporting each other",
        label: "CONNECTION",
      },
      {
        src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=85",
        alt: "Volunteers helping with a community activity",
        label: "SHARED ACTION",
      },
    ],
  },
};

const ease = [0.22, 1, 0.36, 1] as const;

function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <span
      className={`inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] ${
        light
          ? "text-[#F5BE3F]"
          : "text-[var(--programme-accent)]"
      }`}
    >
      <span
        className={`h-px w-8 ${
          light
            ? "bg-[#F5BE3F]"
            : "bg-[var(--programme-accent)]"
        }`}
      />
      {typeof children === "string" ? t(children) : children}
    </span>
  );
}

function SectionHeading({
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
      <Eyebrow light={light}>{eyebrow}</Eyebrow>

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

function ImageSlider({
  slides,
  reducedMotion,
  imageShape,
  caption,
}: {
  slides: Slide[];
  reducedMotion: boolean;
  imageShape: string;
  caption: string;
}) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);

  const next = () => {
    setActive((current) => (current + 1) % slides.length);
  };

  const previous = () => {
    setActive((current) => (current - 1 + slides.length) % slides.length);
  };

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
      {/* Decorative organic background */}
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

      <div className={`relative ${imageShape} bg-[var(--programme-surface)] p-2 shadow-[0_30px_80px_rgba(50,22,19,0.13)]`}>
        <div className={`relative aspect-[4/4.5] overflow-hidden ${imageShape}`}>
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

      {/* Floating image detail */}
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

      {/* Slider controls */}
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
  image: Slide;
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
      transition={{ duration: 0.65, delay: reducedMotion ? 0 : index * 0.1, ease }}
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

function PhotoGallery({
  reducedMotion,
  eyebrow,
  title,
  description,
  images,
  layout,
}: {
  reducedMotion: boolean;
  eyebrow: string;
  title: string;
  description: string;
  images: Slide[];
  layout: ProgrammeDesign["galleryLayout"];
}) {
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
            <p className="font-[var(--font-heading)] text-2xl leading-tight">
              A safe, supportive environment helps children grow.
            </p>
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
            <p className="max-w-xl font-[var(--font-heading)] text-2xl leading-snug">
              Knowledge, skills and supportive networks can open new possibilities.
            </p>
          </div>
        </div>
      </div>
    ),
    "social-services": (
      <div className="space-y-5">
        {photo(0, "h-[280px] rounded-[18px_90px_18px_90px] sm:h-[360px]")}
        <div className="grid gap-5 md:grid-cols-12">
          <div className="flex min-h-[230px] items-center rounded-[18px] bg-[var(--programme-deep)] p-8 text-white md:col-span-4">
            <p className="font-[var(--font-heading)] text-2xl leading-snug">
              Listen first. Build support together.
            </p>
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
          <SectionHeading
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

export default function ProgrammeDetailPage({ programme }: Props) {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion() ?? false;
  const design =
    programmeDesigns[programme.slug] ?? programmeDesigns["social-services"];
  const themeStyle: ProgrammeThemeStyle = {
    "--programme-accent": design.accent,
    "--programme-deep": design.deep,
    "--programme-surface": design.surface,
    "--programme-hero-surface": design.heroSurface,
  };

  const otherProgrammes = programmes
    .filter((item) => item.slug !== programme.slug)
    .slice(0, 3);
  const ProgrammeIcon =
    {
      healthcare: HeartPulse,
      education: BookOpen,
      "child-welfare": Baby,
      "women-welfare": Users,
      "social-services": HandHeart,
    }[programme.slug] ?? HandHeart;

  const heroSlides: Slide[] = [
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
            <Eyebrow>{programme.category}</Eyebrow>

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
            <ImageSlider
              slides={heroSlides}
              reducedMotion={reducedMotion}
              imageShape={design.imageShape}
              caption={design.heroCaption}
            />
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#CDB99D] to-transparent" />
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#FCF6E9] px-5 py-24 sm:px-8 sm:py-28">
        <motion.div
          {...reveal}
          className="mx-auto max-w-[880px] text-center"
        >
          <Eyebrow>About this focus area</Eyebrow>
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

      {/* OBJECTIVES */}
      <section
        id="programme-objectives"
        className="relative bg-[var(--programme-surface)] py-24 sm:py-28"
      >
        <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-12">
          <motion.div {...reveal} className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Our objectives</Eyebrow>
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

      {/* PHOTO GALLERY */}
      <PhotoGallery
        reducedMotion={reducedMotion}
        eyebrow={programme.category}
        title={design.galleryTitle}
        description={design.galleryDescription}
        images={design.gallerySlides}
        layout={design.galleryLayout}
      />

      {/* PROPOSED ACTIVITIES */}
      <section className="bg-[var(--programme-hero-surface)] py-24 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <motion.div {...reveal} className="mb-14">
            <SectionHeading
              eyebrow="Proposed activities"
              title={design.activitiesTitle}
              description=              "Activities are indicative and subject to planning, resources, partnerships and applicable approvals."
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

      {/* INTENDED BENEFICIARIES */}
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

            <Eyebrow light>Intended reach</Eyebrow>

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

      {/* COMMITMENT */}
      <section className="bg-[var(--programme-surface)] py-16 sm:py-20">
        <motion.div
          {...reveal}
          className="mx-auto grid max-w-[1400px] items-center gap-8 px-5 sm:px-8 md:grid-cols-[70px_1fr_auto] lg:px-12"
        >
          <div className="flex h-[66px] w-[66px] items-center justify-center rounded-full bg-white text-[var(--programme-accent)] shadow-sm">
            <Heart size={29} />
          </div>

          <div>
            <Eyebrow>Our commitment</Eyebrow>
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

      {/* OTHER PROGRAMMES */}
      <section className="bg-[#FCF6E9] py-24 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Explore more</Eyebrow>
              <h2 className="mt-4 font-[var(--font-heading)] text-4xl font-semibold tracking-[-0.035em] text-[#40283D] sm:text-5xl">
                {t("Other Focus Areas")}
              </h2>
            </div>

            <Link
              href="/our-work"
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

      {/* FINAL CTA */}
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
          {...reveal}
          className="relative mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-10 px-5 sm:px-8 md:flex-row md:items-center lg:px-12"
        >
          <div className="max-w-[700px]">
            <Eyebrow light>Stay connected</Eyebrow>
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
    </main>
  );
}
