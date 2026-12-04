"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  HeartPulse,
  GraduationCap,
  Baby,
  UsersRound,
  HandHeart,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

type FocusArea = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  featured?: boolean;
  /** Mobile-first grid placement */
  layout: string;
};

const focusAreas: FocusArea[] = [
  {
    id: "healthcare",
    title: "Healthcare",
    tagline: "Healthier communities, stronger futures.",
    description:
      "Our proposed work focuses on health awareness, wellbeing and helping communities connect with reliable information.",
    href: "/our-work/healthcare",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1400&q=85",
    imageAlt: "Healthcare and community wellbeing",
    icon: HeartPulse,
    featured: true,
    layout: "min-h-[420px] md:col-span-6 lg:col-span-7 lg:row-span-2",
  },
  {
    id: "education",
    title: "Education",
    tagline: "Opening doors through learning.",
    description:
      "Encouraging learning opportunities and educational awareness that can help individuals grow.",
    href: "/our-work/education",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1000&q=85",
    imageAlt: "Children learning in a classroom",
    icon: GraduationCap,
    layout: "md:col-span-3 lg:col-span-5",
  },
  {
    id: "women-welfare",
    title: "Women's Welfare",
    tagline: "Building opportunity and confidence.",
    description:
      "Promoting women's welfare, awareness, dignity and opportunities for participation.",
    href: "/our-work/women-welfare",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1000&q=85",
    imageAlt: "Women participating in a community initiative",
    icon: UsersRound,
    layout: "md:col-span-3 lg:col-span-5",
  },
  {
    id: "child-welfare",
    title: "Child Welfare",
    tagline: "Every child deserves a chance.",
    description:
      "Supporting proposed initiatives focused on children's wellbeing, care, protection and development.",
    href: "/our-work/child-welfare",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1000&q=85",
    imageAlt: "Children spending time together",
    icon: Baby,
    layout: "md:col-span-3 lg:col-span-6",
  },
  {
    id: "social-services",
    title: "Social Services",
    tagline: "Compassion translated into action.",
    description:
      "Working towards inclusive social welfare and community-oriented support initiatives.",
    href: "/our-work/social-services",
    image:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=1000&q=85",
    imageAlt: "People connecting at a community gathering",
    icon: HandHeart,
    layout: "md:col-span-3 lg:col-span-6",
  },
];

/* One orchestrated entrance for the grid; nothing else animates on load. */
const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function FocusCard({ area }: { area: FocusArea }) {
  const { t } = useLanguage();
  const Icon = area.icon;
  const featured = Boolean(area.featured);

  return (
    <motion.article
      variants={cardVariants}
      className={`group relative isolate flex min-h-[300px] min-w-0 flex-col justify-between overflow-hidden rounded-xl bg-home-plum shadow-[0_1px_2px_rgba(53,29,50,0.12)] transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(53,29,50,0.2)] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-home-gold has-[:focus-visible]:ring-offset-4 has-[:focus-visible]:ring-offset-home-ivory lg:min-h-[280px] ${area.layout}`}
    >
      {/* Photo */}
      <Image
        src={area.image}
        alt={t(area.imageAlt)}
        fill
        sizes={
          featured
            ? "(max-width: 1024px) 100vw, 58vw"
            : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
        }
        className="-z-20 object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.04]"
      />

      {/* Scrim: guarantees readable text on any photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#241624]/95 via-[#241624]/50 to-[#241624]/5"
      />

      {/* Top row: category icon + "go" affordance */}
      <div className="flex items-start justify-between p-5 md:p-6">
        <span
          aria-hidden="true"
          className="flex size-11 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/40 backdrop-blur-md"
        >
          <Icon size={20} strokeWidth={1.6} />
        </span>

        <span
          aria-hidden="true"
          className="flex size-11 items-center justify-center rounded-full bg-white text-home-plum shadow-md transition-colors duration-300 group-hover:bg-home-gold"
        >
          <ArrowUpRight
            size={20}
            className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
        </span>
      </div>

      {/* Text */}
      <div className="p-5 pt-0 md:p-6 md:pt-0">
        {featured && (
          <p className="mb-2 font-serif text-lg italic text-home-gold">
            {t(area.tagline)}
          </p>
        )}

        <h3
          className={`mb-2 font-serif font-medium leading-[1.1] text-white ${
            featured
              ? "text-[clamp(34px,4vw,52px)]"
              : "text-[clamp(26px,2.6vw,32px)]"
          }`}
        >
          {/* Stretched link: whole card is clickable, accessible name = title */}
          <Link
            href={area.href}
            className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-xl"
          >
            {t(area.title)}
          </Link>
        </h3>

        <p
          className={`max-w-[46ch] leading-relaxed text-white/90 ${
            featured ? "text-base" : "text-[15px]"
          }`}
        >
          {t(area.description)}
        </p>
      </div>
    </motion.article>
  );
}

export default function FocusAreasSection() {
  const reducedMotion = useReducedMotion();
  const { t } = useLanguage();

  return (
    <section
      id="focus-areas"
      aria-labelledby="focus-areas-heading"
      className="relative isolate overflow-hidden bg-home-ivory px-[max(6%,calc((100%-1320px)/2))] py-20 md:py-28"
    >
      {/* Single quiet brand accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-16 -z-10 size-[440px] rounded-full border border-home-gold/25"
      />

      <div className="mx-auto w-full max-w-[1240px]">
        {/* Heading */}
        <div className="mb-10 grid items-end gap-6 md:mb-14 lg:grid-cols-[1fr_0.7fr] lg:gap-16">
          <h2
            id="focus-areas-heading"
            className="font-serif text-[clamp(38px,5vw,64px)] leading-[1.06] tracking-[-0.03em] text-home-plum"
          >
            {t("Our commitment begins with people.")}
          </h2>

          <div className="max-w-[44ch]">
            <p className="mb-5 text-base leading-[1.75] text-home-muted">
              {t("We believe stronger communities grow when people have access to opportunity, care and support. Our work is centred around five areas of social welfare.")}
            </p>

            <Link
              href="/programmes"
              className="group inline-flex items-center gap-2 border-b-2 border-home-gold pb-1.5 text-sm font-semibold text-home-burgundy transition-[gap] duration-300 hover:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-home-gold"
            >
              {t("See all programmes")}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Bento grid: 1 col mobile, 6 col tablet, 12 col desktop */}
        <motion.div
          variants={gridVariants}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-5 lg:grid-cols-12 lg:auto-rows-[minmax(280px,auto)]"
        >
          {focusAreas.map((area) => (
            <FocusCard key={area.id} area={area} />
          ))}
        </motion.div>

        {/* Closing line */}
        <p className="mx-auto mt-12 max-w-[52ch] text-center font-serif text-[clamp(16px,1.6vw,19px)] italic leading-relaxed text-home-muted">
          Five focus areas. One shared purpose: a more inclusive and
          compassionate society.
        </p>
      </div>
    </section>
  );
}
