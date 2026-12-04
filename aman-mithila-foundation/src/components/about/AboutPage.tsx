
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  ShieldCheck,
  BookOpen,
  Users,
  HandHeart,
  Stethoscope,
  Globe2,
  Scale,
  Lightbulb,
  Landmark,
  Target,
  Eye,
  Sparkles,
  Building2,
  CalendarDays,
  MapPin,
  HeartPulse,
  GraduationCap,
  Baby,
  Handshake,
  Check,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13 },
  },
};

const focusAreas = [
  {
    number: "01",
    title: "Healthcare",
    href: "/our-work/healthcare",
    category: "HEALTH & WELL-BEING",
    description:
      "Promoting healthcare services and awareness through health camps, maternal and child care, nutrition, sanitation and disease prevention.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000&q=85",
    icon: Stethoscope,
    size: "large",
  },
  {
    number: "02",
    title: "Education",
    href: "/our-work/education",
    category: "KNOWLEDGE & OPPORTUNITY",
    description:
      "Supporting literacy, scholarships, digital learning, vocational skills and preservation of Mithila's language, art and culture.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1000&q=85",
    icon: GraduationCap,
    size: "small",
  },
  {
    number: "03",
    title: "Child Welfare",
    href: "/our-work/child-welfare",
    category: "CHILDREN & FUTURE",
    description:
      "Promoting children's protection, education, nutrition and development, including prevention of child labour and child marriage.",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1000&q=85",
    icon: Baby,
    size: "small",
  },
  {
    number: "04",
    title: "Women's Welfare",
    href: "/our-work/women-welfare",
    category: "EQUALITY & EMPOWERMENT",
    description:
      "Encouraging equality, skills, livelihoods, self-help groups and legal and health awareness.",
    image:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=1000&q=85",
    icon: Users,
    size: "small",
  },
  {
    number: "05",
    title: "Social Services",
    href: "/our-work/social-services",
    category: "COMMUNITY & CARE",
    description:
      "Supporting disaster relief, older people, people with disabilities and communities in need through social services.",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1000&q=85",
    icon: HandHeart,
    size: "large",
  },
];

const values = [
  {
    number: "01",
    title: "Compassion",
    description:
      "Approaching social welfare with empathy, care and respect for people.",
    icon: Heart,
  },
  {
    number: "02",
    title: "Integrity",
    description:
      "Valuing honesty, accountability and responsible organizational conduct.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Inclusion",
    description:
      "Respecting people and communities from different backgrounds.",
    icon: Users,
  },
  {
    number: "04",
    title: "Service",
    description:
      "Keeping community welfare and social responsibility at the centre of our purpose.",
    icon: HandHeart,
  },
  {
    number: "05",
    title: "Learning",
    description:
      "Encouraging knowledge, awareness and continuous improvement.",
    icon: Lightbulb,
  },
  {
    number: "06",
    title: "Dignity",
    description:
      "Recognizing the value, rights and dignity of every individual.",
    icon: Scale,
  },
];

const directors = [
  {
    name: "Ramgulab Chaupal",
    role: "First Director",
    number: "01",
  },
  {
    name: "Laloo Choupal",
    role: "First Director",
    number: "02",
  },
];

const profile = [
  {
    label: "Legal Name",
    value: "Aman Mithila Seva Foundation",
    icon: Building2,
  },
  {
    label: "Organization Type",
    value:
      "Section 8 company limited by guarantee, without share capital",
    icon: Landmark,
  },
  {
    label: "Incorporation Date",
    value: "13 November 2026",
    icon: CalendarDays,
  },
  {
    label: "Corporate Identity Number",
    value: "U88900DL2026NPL472377",
    icon: ShieldCheck,
  },
  {
    label: "Registered Office",
    value:
      "C-1, Kalkaji, Nehru Place, South Delhi, New Delhi, Delhi 110019",
    icon: MapPin,
  },
  {
    label: "Area of Operation",
    value: "Whole of India",
    icon: Globe2,
  },
  {
    label: "Member Guarantee",
    value:
      "Up to INR 10,000 per member in the event of winding up",
    icon: ShieldCheck,
  },
];

const objectives = [
  "Promote healthcare services and awareness, including prevention, maternal and child health, nutrition and sanitation.",
  "Support education, literacy, scholarships, skills training and preservation of Mithila's language, art and culture.",
  "Promote children's welfare, protection, education and development, including action against child labour and child marriage.",
  "Promote women's equality and welfare through skills, livelihoods, self-help groups and awareness.",
  "Carry out social services excluding housing, including disaster relief and support for older people, people with disabilities and people in need.",
];

const container = "mx-auto w-[min(calc(100%-48px),1280px)] max-md:w-[calc(100%-32px)]";

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      transition={{ delay: reducedMotion ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <div
      className={`inline-flex items-center gap-3 text-[11px] font-bold tracking-[2.5px] ${
        light ? "text-[#F5BE3F]" : "text-[#772523]"
      }`}
    >
      <span className="h-[2px] w-8 bg-[#F5BE3F]" />
      {typeof children === "string" ? t(children) : children}
    </div>
  );
}

function SectionHeading({
  label,
  title,
  description,
  light = false,
  centered = false,
}: {
  label: string;
  title: React.ReactNode;
  description?: string;
  light?: boolean;
  centered?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <Reveal
      className={`max-w-[720px] ${
        centered ? "mx-auto text-center" : ""
      }`}
    >
      <SectionLabel light={light}>{label}</SectionLabel>

      <h2
        className={`mt-5 font-serif text-[clamp(36px,4.5vw,58px)] font-medium leading-[1.12] tracking-[-1.2px] ${
          light ? "text-white" : "text-[#321613]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 max-w-[580px] text-[14px] leading-[1.95] ${
            centered ? "mx-auto" : ""
          } ${
            light ? "text-white/65" : "text-[#735A53]"
          }`}
        >
          {t(description)}
        </p>
      )}
    </Reveal>
  );
}

function ImageReveal({
  src,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      initial={
        reducedMotion
          ? false
          : { clipPath: "inset(12% 8% 12% 8%)", opacity: 0.5 }
      }
      whileInView={{
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reducedMotion ? 0 : 1.15,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        className="absolute inset-0"
        initial={reducedMotion ? false : { scale: 1.2 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: reducedMotion ? 0 : 1.6,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Image
          src={src}
          alt={t(alt)}
          fill
          priority={priority}
          sizes={sizes}
          quality={85}
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  );
}

export default function AboutPage() {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  return (
    <main className="overflow-x-clip bg-[#FCF6E9] text-[#321613]">

      {/* =========================================
          01. HERO
      ========================================= */}

      <section className="relative isolate min-h-[720px] overflow-hidden bg-[#FCF6E9] py-20 md:min-h-[760px] md:py-24">

        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-44 h-[600px] w-[600px] rounded-full border border-[#F5BE3F]/20"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-28 h-[470px] w-[470px] rounded-full border border-[#F5BE3F]/20"
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle,#F5BE3F_0.8px,transparent_0.8px)] bg-[size:26px_26px] opacity-[0.13] [mask-image:linear-gradient(90deg,black,transparent_65%)]" />

        <div className={`${container} relative grid min-h-[600px] grid-cols-[1fr_0.95fr] items-center gap-12 max-lg:grid-cols-1 max-lg:gap-12`}>

          <motion.div
            variants={stagger}
            initial={reducedMotion ? false : "hidden"}
            animate="visible"
            className="relative z-10 py-8"
          >
            <motion.div variants={fadeUp}>
              <SectionLabel>ABOUT OUR FOUNDATION</SectionLabel>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-7 max-w-[680px] font-serif text-[clamp(48px,6.5vw,84px)] font-medium leading-[1.04] tracking-[-2px] text-[#321613] max-sm:text-[48px]"
            >
              {t("A purpose rooted in")}

              <span className="block italic text-[#772523]">
                {t("service and humanity.")}
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-[520px] text-[14px] leading-[2] text-[#735A53] md:text-[15px]"
            >
              {t("We believe in a society where every individual deserves dignity, opportunity and access to support. Our foundation is committed to working towards that vision through social welfare and community development.")}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap gap-4 max-sm:flex-col"
            >
              <Link
                href="/programmes"
                className="group inline-flex min-h-[52px] items-center justify-center gap-3 bg-[#772523] px-7 text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#772523]"
              >
                {t("Explore What We Do")}
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-[52px] items-center justify-center gap-3 border border-[#321613]/30 px-7 text-[13px] font-semibold text-[#321613] transition-all duration-300 hover:-translate-y-1 hover:border-[#321613] hover:bg-[#772523] hover:text-white"
              >
                {t("Contact Us")}
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-14 flex items-center gap-4"
            >
              <div className="h-px w-12 bg-[#F5BE3F]" />
              <span className="text-[10px] font-bold tracking-[2px] text-[#772523]">
                {t("ROOTED IN PURPOSE. DRIVEN BY SERVICE.")}
              </span>
            </motion.div>
          </motion.div>

          {/* Hero image composition */}
          <div className="relative mx-auto w-full max-w-[590px]">

            <div className="absolute -right-5 -top-5 h-full w-[85%] border border-[#F5BE3F]/50 max-sm:right-0" />

            <ImageReveal
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&q=90"
              alt="Community members connecting and supporting one another"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="relative h-[540px] w-full md:h-[600px] max-sm:h-[390px]"
            />

            <div className="absolute -bottom-8 left-[-25px] flex items-center gap-4 bg-[#772523] px-6 py-5 text-white shadow-xl max-sm:left-0">
              <div className="grid h-11 w-11 place-items-center rounded-full border border-[#F5BE3F]/50 text-[#F5BE3F]">
                <Heart size={21} />
              </div>
              <div>
                <p className="font-serif text-[19px]">
                  {t("Service with purpose")}
                </p>
                <p className="mt-1 text-[9px] tracking-[1.5px] text-white/60">
                  AMAN MITHILA SEVA FOUNDATION
                </p>
              </div>
            </div>

            <motion.div
              aria-hidden="true"
              animate={
                reducedMotion
                  ? undefined
                  : { y: [0, -10, 0], rotate: [0, 4, 0] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-9 bottom-24 hidden h-20 w-20 items-center justify-center rounded-full border border-[#F5BE3F] bg-[#FCF6E9] text-[#772523] lg:flex"
            >
              <Sparkles size={32} strokeWidth={1} />
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-[5px] w-full bg-gradient-to-r from-[#321613] via-[#F5BE3F] to-[#772523]" />
      </section>

      {/* =========================================
          02. STORY
      ========================================= */}

      <section className="relative overflow-hidden bg-white py-24 md:py-32">

        <div className={`${container} grid grid-cols-[0.95fr_1fr] items-center gap-20 max-lg:grid-cols-1 max-lg:gap-12`}>

          {/* Image composition */}
          <div className="relative min-h-[570px] max-sm:min-h-[430px]">

            <ImageReveal
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1000&q=85"
              alt="People coming together as a community"
              className="absolute left-0 top-0 h-[470px] w-[83%] max-sm:h-[350px]"
              sizes="(max-width: 768px) 85vw, 45vw"
            />

            <ImageReveal
              src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=700&q=85"
              alt="Volunteers participating in community support"
              className="absolute bottom-0 right-0 h-[240px] w-[49%] border-[8px] border-white max-sm:h-[170px]"
              sizes="(max-width: 768px) 50vw, 25vw"
            />

            <div className="absolute left-0 top-[420px] z-10 bg-[#FCF6E9] px-5 py-4 max-sm:top-[320px]">
              <p className="font-serif text-[25px] text-[#321613]">
                {t("Together, we grow.")}
              </p>
              <p className="mt-1 text-[9px] font-bold tracking-[1.5px] text-[#772523]">
                {t("COMMUNITY FIRST")}
              </p>
            </div>

            <motion.div
              animate={
                reducedMotion ? undefined : { rotate: 360 }
              }
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -right-2 top-5 hidden h-24 w-24 rounded-full border border-dashed border-[#F5BE3F]/70 lg:block"
            />
          </div>

          <div>
            <SectionLabel>OUR STORY</SectionLabel>

            <Reveal>
              <h2 className="mt-6 font-serif text-[clamp(38px,4.5vw,58px)] leading-[1.12] text-[#321613]">
                {t("Inspired by our roots.")}

                <span className="block italic text-[#772523]">
                  {t("Committed to society.")}
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-7 text-[14px] leading-[2] text-[#735A53]">
                {t("Aman Mithila Seva Foundation is a Section 8 non-profit organization based in New Delhi, India. Its identity reflects a commitment to social welfare and the development of communities.")}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-5 text-[14px] leading-[2] text-[#735A53]">
                {t("The foundation draws cultural inspiration from Mithila, a region known for its artistic heritage, traditions and strong sense of community.")}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-5 text-[14px] leading-[2] text-[#735A53]">
                {t("With a wider vision of serving communities across India, the foundation focuses on healthcare, education, child welfare, women's welfare and other social services.")}
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-9 border-l-[3px] border-[#F5BE3F] bg-[#FCF6E9] p-6">
                <Sparkles size={22} className="text-[#772523]" />
                <p className="mt-4 max-w-[460px] font-serif text-[23px] leading-[1.45] text-[#321613]">
                  {t("Meaningful progress begins with care, responsibility and collective effort.")}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================
          03. ORGANIZATION PROFILE
      ========================================= */}

      <section className="relative overflow-hidden bg-[#F4EDE1] py-24 md:py-28">

        <div className="pointer-events-none absolute -right-20 top-0 h-[400px] w-[400px] rounded-full border border-[#F5BE3F]/20" />

        <div className={container}>
          <SectionHeading
            label="ORGANIZATION PROFILE"
            title={
              <>
                {t("The foundation.")}
                <span className="italic text-[#772523]">
                  {" "}{t("By the details.")}
                </span>
              </>
            }
            description="An overview of the foundation's organizational identity and registered information."
          />

          <div className="mt-14 grid grid-cols-[0.65fr_1.35fr] gap-14 max-lg:grid-cols-1 max-lg:gap-8">

            <Reveal className="relative flex min-h-[350px] flex-col justify-between overflow-hidden bg-[#772523] p-9 text-white">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#F5BE3F]/30" />
              <div className="absolute -right-6 -top-6 h-44 w-44 rounded-full border border-[#F5BE3F]/30" />

              <div className="relative">
                <Landmark size={35} className="text-[#F5BE3F]" />
                <p className="mt-9 font-serif text-[35px] leading-[1.15]">
                  {t("Established with a purpose.")}
                </p>
              </div>

              <div className="relative mt-10 border-t border-white/20 pt-6">
                <p className="text-[10px] font-bold tracking-[2px] text-[#F5BE3F]">
                  INCORPORATED
                </p>
                <p className="mt-2 font-serif text-[30px]">
                  13 November 2026
                </p>
                <p className="mt-2 text-[12px] text-white/55">
                  New Delhi, India
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 gap-x-9 max-sm:grid-cols-1">
              {profile.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal key={item.label} delay={index * 0.055}>
                    <div className="group flex gap-4 border-b border-[#321613]/15 py-6 transition-colors hover:border-[#F5BE3F]">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white text-[#772523] transition-all duration-300 group-hover:bg-[#772523] group-hover:text-[#F5BE3F]">
                        <Icon size={21} strokeWidth={1.5} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[9px] font-bold tracking-[1.5px] text-[#772523]">
                          {t(item.label)}
                        </p>
                        <p className="mt-2 break-words text-[13px] font-semibold leading-[1.8] text-[#321613]">
                          {t(item.value)}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <p className="mt-8 max-w-[900px] text-[11px] leading-[1.9] text-[#735A53]">
            {t("Under its Memorandum of Association, the foundation's income and property must be applied solely towards its stated objects and may not be distributed to members as profit.")}
          </p>
        </div>
      </section>

      {/* =========================================
          04. VISION & MISSION
      ========================================= */}

      <section
        id="vision"
        className="relative isolate overflow-hidden bg-[#772523] py-24 text-white md:py-32"
      >
        <div className="pointer-events-none absolute -right-40 top-[-100px] h-[550px] w-[550px] rounded-full border border-[#F5BE3F]/20" />
        <div className="pointer-events-none absolute -right-20 top-[-50px] h-[400px] w-[400px] rounded-full border border-[#F5BE3F]/20" />

        <div className={`${container} relative`}>
          <SectionHeading
            label="OUR PURPOSE"
            light
            centered
            title={
              <>
                {t("A vision for tomorrow.")}
                <span className="block italic text-[#F5BE3F]">
                  {t("A mission for today.")}
                </span>
              </>
            }
            description="Our purpose is grounded in the belief that every individual deserves dignity, opportunity and support."
          />

          <div className="mt-16 grid grid-cols-2 gap-6 max-md:grid-cols-1">

            <Reveal>
              <article className="group relative min-h-[370px] overflow-hidden border border-white/15 bg-white/[0.045] p-10 transition-all duration-500 hover:-translate-y-2 hover:border-[#F5BE3F]/60 hover:bg-white/[0.08] max-sm:p-7">

                <span className="absolute right-7 top-0 font-serif text-[130px] leading-none text-white/[0.035]">
                  01
                </span>

                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F5BE3F]/50 text-[#F5BE3F] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <Eye size={29} strokeWidth={1.3} />
                </div>

                <p className="mt-9 text-[10px] font-bold tracking-[3px] text-[#F5BE3F]">
                  {t("OUR VISION")}
                </p>

                <h3 className="mt-4 max-w-[440px] font-serif text-[34px] leading-[1.2] max-sm:text-[29px]">
                  {t("A society where opportunity and dignity are accessible to all.")}
                </h3>

                <p className="mt-6 max-w-[450px] text-[13px] leading-[1.9] text-white/60">
                  {t("To work towards an inclusive and supportive society that values well-being, education, equal opportunity and social progress.")}
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.12}>
              <article className="group relative min-h-[370px] overflow-hidden border border-white/15 bg-white/[0.045] p-10 transition-all duration-500 hover:-translate-y-2 hover:border-[#F5BE3F]/60 hover:bg-white/[0.08] max-sm:p-7">

                <span className="absolute right-7 top-0 font-serif text-[130px] leading-none text-white/[0.035]">
                  02
                </span>

                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F5BE3F]/50 text-[#F5BE3F] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <Target size={29} strokeWidth={1.3} />
                </div>

                <p className="mt-9 text-[10px] font-bold tracking-[3px] text-[#F5BE3F]">
                  {t("OUR MISSION")}
                </p>

                <h3 className="mt-4 max-w-[440px] font-serif text-[34px] leading-[1.2] max-sm:text-[29px]">
                  {t("Working towards positive social development through service.")}
                </h3>

                <p className="mt-6 max-w-[450px] text-[13px] leading-[1.9] text-white/60">
                  {t("To pursue social welfare initiatives in healthcare, education, child welfare, women's welfare and other areas of community support.")}
                </p>
              </article>
            </Reveal>
          </div>

          {/* Objectives */}
          <div className="mt-24 grid grid-cols-[0.7fr_1.3fr] gap-16 max-lg:grid-cols-1 max-lg:gap-8">
            <Reveal>
              <SectionLabel light>OUR OBJECTIVES</SectionLabel>

              <h3 className="mt-6 max-w-[400px] font-serif text-[clamp(36px,4vw,51px)] leading-[1.15]">
                {t("Turning our purpose into meaningful action.")}
              </h3>

              <p className="mt-6 max-w-[380px] text-[13px] leading-[1.9] text-white/55">
                {t("The foundation's objectives cover several interconnected areas of social welfare and community development.")}
              </p>
            </Reveal>

            <motion.div
              variants={stagger}
              initial={reducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {objectives.map((objective, index) => (
                <motion.div
                  variants={fadeUp}
                  key={index}
                  className="group flex gap-6 border-b border-white/15 py-6"
                >
                  <span className="font-serif text-[25px] text-[#F5BE3F] transition-colors group-hover:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="max-w-[600px] text-[13px] leading-[1.9] text-white/65 transition-colors group-hover:text-white">
                    {t(objective)}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================
          05. FOCUS AREAS
      ========================================= */}

      <section className="relative bg-[#FCF6E9] py-24 md:py-32">
        <div className={container}>
          <div className="flex items-end justify-between gap-8 max-md:flex-col max-md:items-start">
            <SectionHeading
              label="OUR FOCUS AREAS"
              title={
                <>
                  {t("Where our purpose")}
                  <span className="block italic text-[#772523]">
                    {t("meets community needs.")}
                  </span>
                </>
              }
              description="Our areas of focus reflect important social priorities and the foundation's intended contribution to community welfare."
            />

            <Reveal>
              <p className="max-w-[220px] border-l border-[#F5BE3F] pl-5 text-[11px] leading-[1.9] text-[#735A53]">
                {t("Five areas of focus. One shared commitment to a better society.")}
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-12 gap-5 max-md:grid-cols-1">
            {focusAreas.map((area, index) => {
              const Icon = area.icon;
              const featured = index < 2;

              return (
                <Reveal
                  key={area.title}
                  delay={index * 0.07}
                  className={`${
                    featured ? "col-span-6" : "col-span-4"
                  } max-md:col-span-1`}
                >
                  <Link
                    href={area.href}
                    aria-label={`${t("Explore")} ${t(area.title)}`}
                    className={`group relative isolate block overflow-hidden rounded-[24px] bg-[#772523] shadow-[0_16px_40px_rgba(50,22,19,0.10)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(50,22,19,0.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#772523] ${
                      featured
                        ? "h-[410px] max-sm:h-[350px]"
                        : "h-[360px] max-sm:h-[340px]"
                    }`}
                  >

                    <Image
                      src={area.image}
                      alt={t(area.title)}
                      fill
                      sizes="(max-width: 768px) 100vw, 60vw"
                      className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#321613] via-[#321613]/30 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="absolute left-7 top-7 flex items-center gap-3">
                      <span className="font-serif text-[20px] text-[#F5BE3F]">
                        {area.number}
                      </span>
                      <span className="h-px w-8 bg-[#F5BE3F]/70" />
                      <span className="text-[9px] font-bold tracking-[1.5px] text-white/80">
                        {t(area.category)}
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-8 max-sm:p-6">
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/45 text-[#F5BE3F] backdrop-blur-sm transition-all duration-500 group-hover:border-[#F5BE3F] group-hover:bg-[#F5BE3F] group-hover:text-[#321613]">
                        <Icon size={23} strokeWidth={1.5} />
                      </div>

                      <h3 className="font-serif text-[36px] font-medium text-white max-sm:text-[30px]">
                        {t(area.title)}
                      </h3>

                      <p className="mt-3 max-w-[470px] text-[12px] leading-[1.85] text-white/75">
                        {t(area.description)}
                      </p>

                      <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[1.5px] text-[#F5BE3F] transition-all duration-300 group-hover:gap-3">
                        {t("Explore this area")}
                        <ArrowRight size={14} />
                      </span>
                    </div>

                    <span className="pointer-events-none absolute right-7 top-7 text-white/60 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                      <ArrowUpRight size={24} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================
          06. LEADERSHIP
      ========================================= */}

      <section
        id="leadership"
        className="relative overflow-hidden bg-white py-24 md:py-32"
      >
        <div className="pointer-events-none absolute -left-32 top-20 h-[400px] w-[400px] rounded-full border border-[#F5BE3F]/15" />

        <div className={container}>
          <SectionHeading
            label="OUR LEADERSHIP"
            title={
              <>
                {t("Guided by responsibility.")}
                <span className="block italic text-[#772523]">
                  {t("United by purpose.")}
                </span>
              </>
            }
            description="Meet the first directors named in the company's Articles of Association."
          />

          <div className="mt-16 grid grid-cols-2 gap-8 max-md:grid-cols-1">
            {directors.map((director, index) => (
              <Reveal key={director.name} delay={index * 0.12}>
                <article className="group relative flex min-h-[320px] items-center gap-8 overflow-hidden border border-[#321613]/10 bg-[#FCF6E9] p-9 transition-all duration-500 hover:border-[#F5BE3F]/70 hover:shadow-[0_20px_50px_rgba(50,22,19,0.08)] max-sm:flex-col max-sm:items-start">

                  <span className="absolute -right-2 -top-12 font-serif text-[170px] leading-none text-[#321613]/[0.035]">
                    {director.number}
                  </span>

                  <div className="relative grid h-[150px] w-[150px] shrink-0 place-items-center rounded-full border border-[#F5BE3F]/50 bg-[#F4EDE1] transition-transform duration-500 group-hover:scale-105">
                    <div className="grid h-[125px] w-[125px] place-items-center rounded-full border border-[#F5BE3F]/40 bg-[#FCF6E9] text-[#772523]">
                      <Users size={53} strokeWidth={1} />
                    </div>

                    <span className="absolute bottom-1 right-1 grid h-9 w-9 place-items-center rounded-full bg-[#772523] text-[#F5BE3F]">
                      <Check size={17} />
                    </span>
                  </div>

                  <div className="relative">
                    <p className="text-[10px] font-bold tracking-[2px] text-[#772523]">
                      {t(director.role)}
                    </p>

                    <h3 className="mt-4 font-serif text-[32px] leading-[1.15] text-[#321613]">
                      {director.name}
                    </h3>

                    <div className="mt-6 h-px w-14 bg-[#F5BE3F] transition-all duration-500 group-hover:w-24" />

                    <p className="mt-5 text-[11px] leading-[1.8] text-[#735A53]">
                      {t("Director of Aman Mithila Seva Foundation")}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-7 text-center text-[10px] leading-[1.8] text-[#735A53]">
            {t("Official photographs and biographies can be added after approval from the directors.")}
          </p>
        </div>
      </section>

      {/* =========================================
          07. VALUES
      ========================================= */}

      <section className="relative overflow-hidden bg-[#F4EDE1] py-24 md:py-32">
        <div className={container}>
          <SectionHeading
            label="OUR CORE VALUES"
            centered
            title={
              <>
                {t("What guides us.")}
                <span className="block italic text-[#772523]">
                  {t("What defines us.")}
                </span>
              </>
            }
            description="Our values shape the way we approach people, communities and our responsibility towards society."
          />

          <motion.div
            variants={stagger}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="mt-16 grid grid-cols-3 border-l border-t border-[#321613]/15 max-md:grid-cols-2 max-sm:grid-cols-1"
          >
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <motion.article
                  variants={fadeUp}
                  key={value.title}
                  className="group relative min-h-[250px] overflow-hidden border-b border-r border-[#321613]/15 p-8 transition-colors duration-500 hover:bg-[#772523] max-sm:min-h-[220px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-[17px] text-[#772523] transition-colors group-hover:text-[#F5BE3F]">
                      {value.number}
                    </span>

                    <Icon
                      size={27}
                      strokeWidth={1.4}
                      className="text-[#772523] transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-12 group-hover:text-[#F5BE3F]"
                    />
                  </div>

                  <h3 className="mt-9 font-serif text-[30px] text-[#321613] transition-colors group-hover:text-white">
                    {t(value.title)}
                  </h3>

                  <p className="mt-3 max-w-[270px] text-[12px] leading-[1.9] text-[#735A53] transition-colors group-hover:text-white/65">
                    {t(value.description)}
                  </p>

                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#F5BE3F] transition-all duration-700 group-hover:w-full" />
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* =========================================
          08. GEOGRAPHIC REACH
      ========================================= */}

      <section className="relative isolate overflow-hidden bg-[#772523] py-24 text-white md:py-28">

        <div className="absolute inset-0 bg-[radial-gradient(circle,#F5BE3F_0.7px,transparent_0.7px)] bg-[size:25px_25px] opacity-[0.09]" />

        <div className={`${container} relative grid grid-cols-[1fr_0.85fr] items-center gap-16 max-md:grid-cols-1`}>

          <div>
            <SectionLabel light>OUR GEOGRAPHIC SCOPE</SectionLabel>

            <Reveal>
              <h2 className="mt-6 max-w-[630px] font-serif text-[clamp(40px,5vw,65px)] leading-[1.1]">
                {t("A vision that reaches")}

                <span className="block italic text-[#F5BE3F]">
                  {t("across India.")}
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-[520px] text-[14px] leading-[2] text-white/65">
                {t("The foundation's stated area of operation is the whole of India. Its work is intended to contribute to social welfare and community development across the country.")}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-9 flex items-center gap-4 border-t border-white/20 pt-7">
                <div className="grid h-12 w-12 place-items-center rounded-full border border-[#F5BE3F]/60 text-[#F5BE3F]">
                  <Globe2 size={24} />
                </div>

                <div>
                  <p className="text-[9px] font-bold tracking-[2px] text-[#F5BE3F]">
                    {t("AREA OF OPERATION")}
                  </p>
                  <p className="mt-1 font-serif text-[23px]">
                    {t("Whole of India")}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Decorative globe composition */}
          <div className="relative mx-auto flex h-[390px] w-full max-w-[440px] items-center justify-center">

            <motion.div
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[330px] w-[330px] rounded-full border border-dashed border-[#F5BE3F]/40"
            />

            <div className="absolute h-[265px] w-[265px] rounded-full border border-[#F5BE3F]/30" />

            <div className="relative flex h-[210px] w-[210px] flex-col items-center justify-center rounded-full border border-[#F5BE3F]/60 bg-[#772523]/50 shadow-[0_0_80px_rgba(245,190,63,0.12)]">
              <Globe2
                size={85}
                strokeWidth={0.8}
                className="text-[#F5BE3F]"
              />

              <p className="mt-3 font-serif text-[24px] tracking-[4px]">
                {t("INDIA")}
              </p>
            </div>

            <div className="absolute right-3 top-14 grid h-12 w-12 place-items-center rounded-full border border-[#F5BE3F]/50 bg-[#772523] text-[#F5BE3F]">
              <Heart size={19} />
            </div>

            <div className="absolute bottom-9 left-5 grid h-12 w-12 place-items-center rounded-full border border-[#F5BE3F]/50 bg-[#772523] text-[#F5BE3F]">
              <Handshake size={19} />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          09. FINAL CTA
      ========================================= */}

      <section className="relative overflow-hidden bg-white py-24 md:py-32">

        <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-[#F5BE3F]/20" />

        <div className={container}>
          <div className="relative overflow-hidden bg-[#F4EDE1] px-12 py-16 md:px-20 md:py-20 max-sm:px-7 max-sm:py-12">

            <div className="pointer-events-none absolute -right-20 -top-24 h-[360px] w-[360px] rounded-full border border-[#F5BE3F]/40" />

            <div className="pointer-events-none absolute -right-5 -top-12 h-[260px] w-[260px] rounded-full border border-[#F5BE3F]/30" />

            <div className="relative z-10 max-w-[730px]">
              <SectionLabel>CONNECT WITH US</SectionLabel>

              <Reveal>
                <h2 className="mt-6 font-serif text-[clamp(40px,5vw,64px)] leading-[1.1] text-[#321613]">
                  {t("Be part of a journey")}

                  <span className="block italic text-[#772523]">
                    {t("built on service.")}
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-6 max-w-[530px] text-[14px] leading-[2] text-[#735A53]">
                  {t("Connect with Aman Mithila Seva Foundation to learn more about its purpose and explore opportunities for collaboration.")}
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-9 flex flex-wrap gap-4 max-sm:flex-col">
                  <Link
                    href="/contact"
                    className="group inline-flex min-h-[54px] items-center justify-center gap-3 bg-[#772523] px-8 text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#772523]"
                  >
                    {t("Contact the Foundation")}
                    <ArrowUpRight
                      size={18}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    href="/programmes"
                    className="inline-flex min-h-[54px] items-center justify-center gap-3 border border-[#321613]/30 px-8 text-[13px] font-semibold text-[#321613] transition-all duration-300 hover:-translate-y-1 hover:bg-[#772523] hover:text-white"
                  >
                    {t("Discover What We Do")}
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
