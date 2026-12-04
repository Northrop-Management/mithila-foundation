"use client";

import { useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { OrganicFloat, Reveal } from "./MotionEffects";
import { useLanguage } from "@/lib/i18n";
import {
  ArrowUpRight,
  Heart,
  BookOpen,
  HeartPulse,
  ShieldCheck,
  UsersRound,
  HandHeart,
  IndianRupee,
  Sparkles,
  Info,
} from "lucide-react";

/* -------------------------------------------
   DATA
-------------------------------------------- */

const areas = [
  {
    number: "01",
    title: "Healthcare",
    description:
      "Promoting health awareness, nutrition and wellbeing for individuals and families.",
    color: "#244D26",
    accent: "#4D884F",
    light: "#FCF6E9",
    icon: HeartPulse,
    href: "/our-work/healthcare",
    illustration: "health",
  },
  {
    number: "02",
    title: "Education",
    description:
      "Supporting access to learning opportunities and helping children build a brighter future.",
    color: "#772523",
    accent: "#F5BE3F",
    light: "#F4EDE1",
    icon: BookOpen,
    href: "/our-work/education",
    illustration: "education",
  },
  {
    number: "03",
    title: "Child Welfare",
    description:
      "Encouraging safe environments, care and protection for children and vulnerable communities.",
    color: "#735A53",
    accent: "#E09175",
    light: "#F4EDE1",
    icon: ShieldCheck,
    href: "/our-work/child-welfare",
    illustration: "protection",
  },
  {
    number: "04",
    title: "Social Welfare",
    description:
      "Supporting community connection, inclusion and access to essential social services.",
    color: "#321613",
    accent: "#772523",
    light: "#FCF6E9",
    icon: HandHeart,
    href: "/our-work/social-services",
    illustration: "community",
  },
  {
    number: "05",
    title: "Women's Welfare",
    description:
      "Supporting dignity, inclusion and opportunities for women and stronger communities.",
    color: "#244D26",
    accent: "#4D884F",
    light: "#F4EDE1",
    icon: UsersRound,
    href: "/our-work/womens-welfare",
    illustration: "community",
  },
];

/* -------------------------------------------
   CARTOON ILLUSTRATIONS
-------------------------------------------- */

function CartoonIllustration({
  type,
}: {
  type: string;
}) {
  return (
    <svg
      viewBox="0 0 320 220"
      className="h-full w-full overflow-visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Background decoration */}
      <circle
        cx="160"
        cy="105"
        r="78"
        fill="#FCF6E9"
      />

      <circle
        cx="54"
        cy="54"
        r="13"
        fill="#F4EDE1"
        className="animate-pulse"
      />

      <circle
        cx="265"
        cy="52"
        r="9"
        fill="#F4EDE1"
        className="animate-pulse"
      />

      <path
        d="M55 175 Q160 155 265 175"
        stroke="#E09175"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {type === "education" && (
        <g>
          {/* Book */}
          <g className="origin-bottom animate-[bookFloat_3s_ease-in-out_infinite]">
            <path
              d="M72 106 Q115 88 160 111 V178 Q115 153 72 172 Z"
              fill="#F4EDE1"
            />
            <path
              d="M160 111 Q205 88 248 106 V172 Q205 153 160 178 Z"
              fill="#772523"
            />
            <path
              d="M160 111 V178"
              stroke="#FFFFFF"
              strokeWidth="4"
            />
            <path
              d="M88 121 Q120 112 143 124 M88 135 Q120 126 143 138"
              stroke="#E09175"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M178 124 Q208 112 231 121 M178 138 Q208 126 231 135"
              stroke="#E09175"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* Student */}
          <circle cx="117" cy="65" r="20" fill="#E9AE7C" />
          <path
            d="M97 63 Q99 34 125 42 Q143 48 137 69 Q127 54 113 55 Q107 65 97 63"
            fill="#321613"
          />
          <path
            d="M102 86 Q118 77 133 88 L140 111 L94 111 Z"
            fill="#F5BE3F"
          />
          <circle cx="111" cy="67" r="2" fill="#321613" />
          <circle cx="124" cy="67" r="2" fill="#321613" />
          <path
            d="M112 76 Q118 81 124 76"
            stroke="#321613"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Floating stars */}
          <path
            d="M220 45 L224 55 L234 59 L224 63 L220 73 L216 63 L206 59 L216 55 Z"
            fill="#F5BE3F"
            className="animate-pulse"
          />
        </g>
      )}

      {type === "health" && (
        <g>
          {/* Medical cross */}
          <g className="animate-[softFloat_3s_ease-in-out_infinite]">
            <rect
              x="212"
              y="45"
              width="42"
              height="42"
              rx="12"
              fill="#F4EDE1"
            />
            <path
              d="M233 54 V78 M221 66 H245"
              stroke="#244D26"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </g>

          {/* Doctor */}
          <circle cx="150" cy="75" r="25" fill="#E9AE7C" />
          <path
            d="M125 73 Q127 41 154 48 Q174 52 175 77 Q161 60 145 63 Q137 75 125 73"
            fill="#321613"
          />
          <path
            d="M119 109 Q150 92 181 109 L193 180 H107 Z"
            fill="#FFFFFF"
          />
          <path
            d="M137 107 L150 129 L164 107"
            stroke="#244D26"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M150 130 V171"
            stroke="#244D26"
            strokeWidth="4"
          />
          <rect
            x="174"
            y="130"
            width="12"
            height="24"
            rx="5"
            fill="#244D26"
          />
          <circle cx="142" cy="77" r="2" fill="#321613" />
          <circle cx="159" cy="77" r="2" fill="#321613" />
          <path
            d="M144 87 Q151 93 158 87"
            stroke="#321613"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Apple */}
          <path
            d="M82 144 Q67 128 77 116 Q88 104 99 118 Q112 103 122 117 Q133 137 107 158 Q95 169 82 144"
            fill="#E09175"
          />
          <path
            d="M99 116 Q101 105 111 103"
            stroke="#4D884F"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      )}

      {type === "protection" && (
        <g>
          {/* Umbrella */}
          <g className="origin-top animate-[umbrellaFloat_3s_ease-in-out_infinite]">
            <path
              d="M65 94 Q160 -2 255 94 Z"
              fill="#772523"
            />
            <path
              d="M160 20 Q113 44 103 94 H160 Z"
              fill="#E09175"
            />
            <path
              d="M160 20 Q207 44 217 94 H160 Z"
              fill="#321613"
            />
            <path
              d="M160 22 V166 Q160 185 176 179"
              stroke="#735A53"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>

          {/* Child */}
          <circle cx="155" cy="133" r="15" fill="#E9AE7C" />
          <path
            d="M140 130 Q141 109 159 113 Q174 116 171 136 Q160 124 149 128"
            fill="#321613"
          />
          <path
            d="M137 151 Q155 141 173 151 L182 192 H128 Z"
            fill="#4D884F"
          />
          <path
            d="M148 138 Q155 144 162 138"
            stroke="#321613"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Protective hand */}
          <path
            d="M225 129 Q239 113 251 122 L271 143 Q277 152 266 158 L240 149 L218 158"
            fill="#E9AE7C"
          />
        </g>
      )}

      {type === "community" && (
        <g>
          {/* Person one */}
          <circle cx="115" cy="86" r="21" fill="#E9AE7C" />
          <path
            d="M94 83 Q97 52 122 62 Q140 68 136 89 Q125 75 110 77 Q103 88 94 83"
            fill="#321613"
          />
          <path
            d="M87 112 Q115 99 141 113 L150 181 H78 Z"
            fill="#E09175"
          />
          <circle cx="108" cy="88" r="2" fill="#321613" />
          <circle cx="123" cy="88" r="2" fill="#321613" />
          <path
            d="M109 96 Q116 102 123 96"
            stroke="#321613"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Person two */}
          <circle cx="207" cy="81" r="22" fill="#D89B70" />
          <path
            d="M185 80 Q186 50 210 54 Q233 57 231 85 Q219 69 202 72 Q195 81 185 80"
            fill="#321613"
          />
          <path
            d="M179 109 Q207 96 234 110 L244 181 H170 Z"
            fill="#772523"
          />
          <circle cx="200" cy="83" r="2" fill="#321613" />
          <circle cx="215" cy="83" r="2" fill="#321613" />
          <path
            d="M201 92 Q207 98 214 92"
            stroke="#321613"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Heart */}
          <path
            d="M160 55 C145 40 125 62 160 87 C195 62 175 40 160 55"
            fill="#F5BE3F"
            className="animate-[heartBeat_2s_ease-in-out_infinite]"
          />
        </g>
      )}
    </svg>
  );
}

/* -------------------------------------------
   AREAS SECTION
-------------------------------------------- */

function AreasSection() {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#FCF6E9] px-5 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#F5BE3F]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#4D884F]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <Reveal className="mb-12 text-center md:mb-16">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E09175]/50 bg-[#F4EDE1] px-5 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#772523]">
            <Sparkles size={13} />
            {t("What we do")}
          </span>

          <h2 className="font-serif text-4xl font-semibold leading-tight text-[#321613] sm:text-5xl md:text-6xl">
            {t("Small steps.")}
            <span className="block italic text-[#772523]">
              {t("Meaningful change.")}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#735A53] md:text-base">
            {t("Our work focuses on areas that can help individuals, children and communities move towards a better future.")}
          </p>
        </Reveal>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-5">
          {areas.map((area, index) => {
            const Icon = area.icon;

            return (
              <Reveal
                key={area.number}
                delay={index * 0.12}
                className="h-full"
              >
                <motion.article
                  whileHover={
                    reducedMotion
                      ? undefined
                      : {
                          y: -12,
                          rotate: index % 2 === 0 ? -1 : 1,
                        }
                  }
                  whileTap={{ scale: 0.98 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 18,
                  }}
                  className="h-full"
                >
                  <Link
                    href={area.href}
                    aria-label={`${t("Learn about")} ${t(area.title)}`}
                    className="group relative flex h-full min-h-[390px] flex-col overflow-hidden rounded-[26px] border border-[#E09175]/30 bg-[#F4EDE1] p-5 pb-0 shadow-[0_12px_35px_rgba(50,22,19,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#772523]"
                  >
                  {/* Number + icon */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.2em] text-[#735A53]">
                      {area.number}
                    </span>

                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
                      style={{ backgroundColor: area.light }}
                    >
                      <Icon
                        size={19}
                        style={{ color: area.accent }}
                      />
                    </span>
                  </div>

                  {/* Cartoon */}
                  <div className="relative mx-auto mt-2 flex h-[205px] w-full items-center justify-center">
                    <motion.div
                      className="h-full w-full"
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        duration: reducedMotion ? 0 : 3 + index * 0.35,
                        repeat: reducedMotion ? 0 : Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <CartoonIllustration
                        type={area.illustration}
                      />
                    </motion.div>
                  </div>

                  {/* Card content */}
                  <div className="relative z-10 mt-auto pb-7 pt-2 text-center">
                    <h3 className="text-xl font-semibold tracking-tight text-[#321613]">
                      {t(area.title)}
                    </h3>

                    <span
                      className="mx-auto mt-4 block h-[3px] w-9 rounded-full transition-all duration-500 group-hover:w-16"
                      style={{ backgroundColor: area.accent }}
                    />
                  </div>

                  {/* Bottom to top hover reveal */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-full overflow-hidden rounded-[26px]">
                    <div
                      className="absolute inset-0 flex translate-y-full flex-col justify-end p-7 transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0"
                      style={{ backgroundColor: area.color }}
                    >
                      <div className="mb-auto flex justify-end">
                        <span className="rounded-full border border-white/30 bg-white/15 p-3 text-white">
                          <Icon size={21} />
                        </span>
                      </div>

                      <h3 className="text-2xl font-semibold text-white">
                        {t(area.title)}
                      </h3>

                      <p className="mt-3 text-sm leading-6 text-white/90">
                        {t(area.description)}
                      </p>

                      <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#FCF6E9] px-5 py-3 text-sm font-semibold text-[#321613] transition-all group-hover:gap-4">
                        {t("Know More")}
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </div>

                  {/* Bottom colour strip */}
                  <div
                    className="absolute bottom-0 left-0 h-[7px] w-full transition-all duration-500 group-hover:h-2"
                    style={{ backgroundColor: area.accent }}
                  />
                  </Link>
                </motion.article>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom note */}
        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center md:mt-16">
            <div className="flex items-center gap-2 text-[#772523]">
              <span className="h-px w-8 bg-[#E09175]" />
              <HandHeart size={19} />
              <span className="h-px w-8 bg-[#E09175]" />
            </div>

            <p className="max-w-lg text-sm leading-7 text-[#735A53]">
              Every area represents an opportunity to create
              positive change through care, compassion and action.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------
   DONATE PAGE
-------------------------------------------- */

export default function DonatePage() {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  const [amount, setAmount] = useState("1000");
  const [frequency, setFrequency] = useState("One-time");
  const [customAmount, setCustomAmount] = useState("");

  const amounts = ["500", "1000", "2500"];

  const selectedAmount =
    amount === "custom" ? customAmount : amount;

  return (
    <main className="overflow-hidden bg-[#FCF6E9] text-[#321613]">
      {/* -----------------------------------
          HERO
      ------------------------------------ */}

      <section className="relative isolate overflow-hidden bg-[#321613]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(245,190,63,0.22),transparent_35%),linear-gradient(120deg,#321613,#772523)]" />

        <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -right-20 top-20 h-[350px] w-[350px] rounded-full border border-white/10" />

        <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-10 md:py-28">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F5BE3F]/40 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#F5BE3F]">
              <Heart size={13} />
              {t("Be part of the change")}
            </span>

            <h1 className="mt-7 max-w-2xl font-serif text-5xl leading-[1.05] text-white sm:text-6xl md:text-7xl">
              {t("Every contribution")}
              <span className="block italic text-[#F5BE3F]">
                {t("deserves transparency.")}
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-white/70">
              {t("Meaningful change begins with compassion, commitment and collective effort. Explore the areas where Aman Mithila Seva Foundation aims to make a difference.")}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contribute"
                className="inline-flex items-center gap-3 rounded-full bg-[#F5BE3F] px-7 py-4 text-sm font-semibold text-[#321613] transition hover:bg-[#FCF6E9]"
              >
                {t("Explore contribution details")}
                <ArrowUpRight size={18} />
              </a>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-medium text-white transition hover:bg-white/10"
              >
                {t("Who We Are")}
              </Link>
            </div>
          </Reveal>

          {/* Organic image */}
          <Reveal delay={0.2}>
            <div className="relative mx-auto w-full max-w-[510px]">
              <OrganicFloat
                amplitude={12}
                duration={7}
                className="relative aspect-[4/4.2] overflow-hidden rounded-[48%_52%_42%_58%/45%_43%_57%_55%] border-[9px] border-white/10"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85')",
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#321613]/60 via-transparent to-transparent" />
              </OrganicFloat>

              <OrganicFloat
                amplitude={8}
                duration={4}
                className="absolute -bottom-4 -left-5 flex max-w-[240px] items-center gap-3 rounded-2xl border border-[#F5BE3F]/60 bg-[#FCF6E9] p-4 shadow-xl md:-left-12"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F4EDE1] text-[#772523]">
                  <HandHeart size={24} />
                </span>

                <div>
                  <p className="font-serif text-lg font-semibold text-[#321613]">
                    {t("Together for good")}
                  </p>
                  <p className="text-xs text-[#735A53]">
                    {t("Building stronger communities")}
                  </p>
                </div>
              </OrganicFloat>

              <div className="absolute -right-3 top-12 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5BE3F] text-[#321613] shadow-lg md:-right-8">
                <Heart size={25} fill="currentColor" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* -----------------------------------
          AREAS SECTION
      ------------------------------------ */}

      <AreasSection />

      {/* -----------------------------------
          CONTRIBUTION SECTION
      ------------------------------------ */}

      <section
        id="contribute"
        className="relative overflow-hidden bg-[#244D26] px-5 py-24 text-white md:px-10 md:py-32"
      >
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#F5BE3F]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#F5BE3F]">
              {t("Support with purpose")}
            </span>

            <h2 className="mt-5 max-w-xl font-serif text-5xl leading-tight md:text-6xl">
              {t("Help good work")}
              <span className="block italic text-[#F5BE3F]">
                {t("take root.")}
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-white/70">
              {t("We believe every meaningful effort starts with a shared intention to make life better for others. Learn about our focus areas and stay connected with our work.")}
            </p>

            <div className="mt-9 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[#F5BE3F]">
                <HandHeart size={24} />
              </span>
              <p className="max-w-xs text-sm leading-6 text-white/70">
                {t("Transparent communication and responsible engagement matter to us.")}
              </p>
            </div>
          </Reveal>

          {/* Donation preview panel */}
          <Reveal delay={0.15}>
            <div className="rounded-[30px] border border-[#F5BE3F]/30 bg-[#FCF6E9] p-6 text-[#321613] shadow-2xl md:p-9">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#772523]">
                    {t("Contribution preview")}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl text-[#321613]">
                    {t("Choose an amount")}
                  </h3>
                </div>

                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F4EDE1] text-[#772523]">
                  <Heart size={22} />
                </span>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {amounts.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setAmount(item);
                      setCustomAmount("");
                    }}
                    aria-pressed={amount === item}
                    className={`rounded-xl border px-2 py-4 text-sm font-semibold transition-all ${
                      amount === item
                        ? "border-[#772523] bg-[#772523] text-white shadow-lg shadow-[#321613]/15"
                        : "border-[#E09175]/50 bg-[#F4EDE1] text-[#321613] hover:border-[#772523]"
                    }`}
                  >
                    ₹{Number(item).toLocaleString("en-IN")}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setAmount("custom")}
                aria-pressed={amount === "custom"}
                className={`mt-3 w-full rounded-xl border px-4 py-4 text-sm font-semibold transition ${
                  amount === "custom"
                    ? "border-[#772523] bg-[#772523] text-white shadow-lg shadow-[#321613]/15"
                    : "border-[#E09175]/50 bg-[#FCF6E9] text-[#735A53] hover:border-[#772523]"
                }`}
              >
                {t("Enter a custom amount")}
              </button>

              <AnimatePresence>
                {amount === "custom" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    className="overflow-hidden"
                  >
                    <label
                      htmlFor="custom-amount"
                      className="mb-2 mt-4 block text-xs font-semibold text-[#735A53]"
                    >
                      {t("Custom amount (INR)")}
                    </label>

                    <div className="flex items-center rounded-xl border border-[#E09175]/60 bg-[#FCF6E9] px-4 focus-within:border-[#772523] focus-within:ring-2 focus-within:ring-[#772523]/15">
                      <IndianRupee
                        size={17}
                        className="text-[#772523]"
                      />
                      <input
                        id="custom-amount"
                        type="number"
                        min="1"
                        value={customAmount}
                        onChange={(event) =>
                          setCustomAmount(event.target.value)
                        }
                        placeholder={t("Enter amount")}
                        className="w-full bg-transparent px-3 py-4 text-sm text-[#321613] outline-none placeholder:text-[#735A53]/70"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#735A53]">
                  {t("Contribution frequency preview")}
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {["One-time", "Monthly"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setFrequency(item)}
                      aria-pressed={frequency === item}
                      className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                        frequency === item
                          ? "border-[#772523] bg-[#772523] text-white shadow-lg shadow-[#321613]/15"
                          : "border-[#E09175]/50 bg-[#FCF6E9] text-[#735A53] hover:border-[#772523]"
                      }`}
                    >
                      {t(item)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview summary */}
              <div className="mt-7 rounded-2xl border border-[#E09175]/30 bg-[#F4EDE1] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#735A53]">
                  {t("Your selection preview")}
                </p>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="text-sm text-[#735A53]">
                    {t("Selected amount")}
                  </span>

                  <span className="font-serif text-2xl font-semibold text-[#321613]">
                    {selectedAmount
                      ? `₹${Number(selectedAmount).toLocaleString("en-IN")}`
                      : "—"}
                  </span>
                </div>

                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-[#735A53]">{t("Frequency")}</span>
                  <span className="font-medium text-[#321613]">
                    {t(frequency)}
                  </span>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-[#E09175]/45 bg-[#FCF6E9] p-4">
                <div className="flex items-start gap-3">
                  <Info
                    size={19}
                    className="mt-0.5 shrink-0 text-[#772523]"
                  />

                  <p className="text-xs leading-6 text-[#735A53]">
                    {t("This is an illustrative selection only. Online donations are not currently enabled. Please do not transfer funds to unofficial accounts or payment links.")}
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled
                className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border border-[#E09175]/60 bg-[#F4EDE1] px-6 py-4 text-sm font-semibold text-[#735A53]"
              >
                {t("Donation facility coming soon")}
                <Heart size={17} />
              </button>
            </div>
          </Reveal>
        </div>
      </section>


      {/* -----------------------------------
          OTHER WAYS TO GET INVOLVED
      ------------------------------------ */}

      <section className="relative overflow-hidden bg-[#F4EDE1] px-5 py-24 md:px-10 md:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#F5BE3F]/15 blur-3xl"
        />
        <div className="mx-auto max-w-7xl">
          <Reveal className="relative mx-auto mb-14 max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#772523]">
              {t("More than financial support")}
            </span>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#321613] sm:text-5xl md:text-6xl">
              {t("Support can take")}
              <span className="block italic text-[#772523]">
                {t("more than one form.")}
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#735A53] md:text-base">
              {t("Online donations are not enabled yet. In the meantime, learn about the foundation, explore volunteering, or connect with the team about a partnership.")}
            </p>
          </Reveal>

          <div className="relative grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Learn about the mission",
                description:
                  "Understand the foundation's work and the communities it aims to support.",
                action: "Explore the foundation",
                href: "/about",
                icon: BookOpen,
              },
              {
                title: "Offer your time",
                description:
                  "Read about volunteering and consider sharing your time, skills, or experience.",
                action: "Volunteer with us",
                href: "/get-involved/volunteer",
                icon: HandHeart,
              },
              {
                title: "Explore a partnership",
                description:
                  "See how organisations and groups can connect with the foundation.",
                action: "View partnerships",
                href: "/get-involved/partnerships",
                icon: UsersRound,
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.08} className="h-full">
                  <Link
                    href={item.href}
                    className="group flex h-full min-h-[260px] flex-col rounded-2xl border border-[#E09175]/35 bg-[#FCF6E9] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#F5BE3F] hover:shadow-[0_18px_40px_rgba(50,22,19,0.10)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#772523]"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FCF6E9] text-[#772523] transition-colors group-hover:bg-[#772523] group-hover:text-[#FCF6E9]">
                      <Icon size={21} />
                    </span>
                    <h3 className="mt-6 font-serif text-xl font-semibold text-[#321613]">
                      {t(item.title)}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#735A53]">
                      {t(item.description)}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#772523] transition-colors group-hover:text-[#321613]">
                      {t(item.action)}
                      <ArrowUpRight
                        size={17}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* -----------------------------------
          TRANSPARENCY
      ------------------------------------ */}

      <section className="relative overflow-hidden bg-[#321613] px-5 py-24 text-white md:px-10 md:py-28">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#F5BE3F]">
              {t("Trust & transparency")}
            </span>

            <h2 className="mt-5 font-serif text-5xl leading-tight md:text-6xl">
              {t("Trust is built")}
              <span className="block italic text-[#F5BE3F]">
                {t("through clarity.")}
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-white/65 md:text-base">
              {t("We believe responsible community engagement begins with openness. We aim to communicate clearly about our work, objectives and official channels.")}
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#F5BE3F] px-7 py-4 text-sm font-semibold text-[#321613] transition hover:bg-[#FCF6E9]"
            >
              {t("Contact our team")}
              <ArrowUpRight size={18} />
            </Link>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="space-y-4">
              {[
                "Verify the organisation's official identity.",
                "Review relevant registrations and permissions.",
                "Use only officially confirmed communication channels.",
                "Request and retain appropriate transaction records.",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: reducedMotion ? 0 : index * 0.12,
                    duration: reducedMotion ? 0 : 0.6,
                  }}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5BE3F]/15 text-[#F5BE3F]">
                    <ShieldCheck size={20} />
                  </span>

                  <p className="text-sm leading-6 text-white/85">
                    {t(item)}
                  </p>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* -----------------------------------
          FINAL CTA
      ------------------------------------ */}

      <section className="bg-[#F4EDE1] px-5 py-20 md:px-10 md:py-28">
        <Reveal className="mx-auto max-w-4xl text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FCF6E9] text-[#772523] shadow-sm">
            <Heart size={25} />
          </span>

          <h2 className="mt-7 font-serif text-4xl leading-tight text-[#321613] sm:text-5xl md:text-6xl">
            {t("Change begins with")}
            <span className="block italic text-[#772523]">
              {t("coming together.")}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#735A53] md:text-base">
            {t("Discover our foundation, understand our objectives and connect with us to learn more about our work.")}
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-3 rounded-full bg-[#772523] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#321613]"
            >
              {t("Discover our foundation")}
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-[#772523]/40 px-7 py-4 text-sm font-semibold text-[#772523] transition hover:bg-[#FCF6E9]"
            >
              {t("Get in touch")}
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}