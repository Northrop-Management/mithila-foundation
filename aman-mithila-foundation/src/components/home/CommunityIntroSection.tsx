import Image from "next/image";

const features = [
  "Building stronger communities",
  "Creating meaningful opportunities",
  "Working towards a better tomorrow",
];

export default function CommunityIntroSection() {
  return (
    <section
      aria-labelledby="community-intro-heading"
      className="relative isolate min-h-[680px] overflow-hidden bg-[#F8F5EF] text-[#302A2B]"
    >
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[600px] rounded-full bg-[#E8DDCE]/40" />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-24 lg:py-24">
        <div className="relative z-10 max-w-[600px]">
          <div className="hero-reveal mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[2px] text-[#74816C]">
            <span className="h-[2px] w-8 bg-[#C49A52]" />
            Aman Mithila Seva Foundation
          </div>

          <h2
            id="community-intro-heading"
            className="hero-reveal delay-100 font-[family-name:var(--font-cormorant)] text-[clamp(3.5rem,6vw,5.5rem)] font-semibold leading-[0.99] tracking-tight text-[#351D32]"
          >
            Creating Hope,
            <br />
            Empowering
            <br />
            <span className="relative inline-block text-[#692D49]">
              Lives.
              <span className="absolute -bottom-1 left-0 h-[6px] w-full -rotate-2 rounded-full bg-[#C49A52]/80" />
            </span>
          </h2>

          <p className="hero-reveal delay-200 mt-7 max-w-[490px] text-[15px] leading-[1.9] text-[#77706D] sm:text-base">
            Building stronger communities through compassion, meaningful
            initiatives and opportunities for a better tomorrow.
          </p>

          <div className="hero-reveal delay-300 mt-7 flex flex-col gap-3">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 text-sm text-[#351D32]"
              >
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#74816C]/15 font-bold text-[#74816C]">
                  ✓
                </span>
                {feature}
              </div>
            ))}
          </div>

          <div className="hero-reveal delay-400 mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="/programmes"
              className="group inline-flex items-center justify-center gap-5 rounded-full bg-[#351D32] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#692D49] hover:shadow-xl"
            >
              Explore What We Do
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>

            <a
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-[#CFC1B2] px-7 py-4 text-sm font-semibold text-[#351D32] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8DDCE]"
            >
              Discover Our Mission
            </a>
          </div>

          <div className="hero-reveal delay-500 mt-12 flex items-center gap-3 text-xs text-[#77706D]">
            <span className="size-2 rounded-full bg-[#74816C]" />
            Together, creating a positive difference.
          </div>
        </div>

        <div className="relative mx-auto flex min-h-[460px] w-full max-w-[550px] items-center justify-center sm:min-h-[530px]">
          <svg
            viewBox="0 0 180 120"
            className="pointer-events-none absolute left-0 top-0 z-10 w-32 -rotate-6 sm:w-44"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 105C45 105 35 25 95 35C125 40 130 5 170 8"
              stroke="#74816C"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="7 10"
            />
          </svg>

          <div
            aria-hidden="true"
            className="animate-[float_5s_ease-in-out_infinite] absolute right-[8%] top-0 z-20 w-14 rotate-12 sm:w-20"
          >
            <svg viewBox="0 0 80 80" fill="none">
              <path d="M9 36L69 8L48 71L36 44L9 36Z" fill="#C49A52" />
              <path d="M36 44L69 8" stroke="#F8F5EF" strokeWidth="2" />
            </svg>
          </div>

          <div className="hero-image-reveal relative z-10 h-[360px] w-[275px] overflow-hidden rounded-[47%_53%_42%_58%/39%_43%_57%_61%] border-[8px] border-white shadow-[0_25px_60px_rgba(53,29,50,0.10)] sm:h-[460px] sm:w-[390px]">
            <Image
              src="/images/hero-community.jpg"
              alt="Community members coming together"
              fill
              priority
              sizes="(max-width: 768px) 85vw, 45vw"
              className="animate-[kenburns_18s_ease-in-out_infinite_alternate] object-cover"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-0 h-[380px] w-[295px] rotate-[7deg] rounded-[47%_53%_42%_58%/39%_43%_57%_61%] border border-[#C49A52] sm:h-[480px] sm:w-[420px]"
          />

          <div className="absolute bottom-3 left-0 z-20 h-28 w-28 -rotate-6 overflow-hidden rounded-[25px] border-[5px] border-white shadow-xl transition-transform duration-500 hover:-translate-y-2 hover:rotate-0 sm:h-44 sm:w-44">
            <Image
              src="/images/hero-children.jpg"
              alt="Children participating in community activities"
              fill
              sizes="180px"
              className="object-cover"
            />
          </div>

          <div className="absolute bottom-0 right-0 z-20 h-28 w-28 rotate-6 overflow-hidden rounded-[25px] border-[5px] border-white shadow-xl transition-transform duration-500 hover:-translate-y-2 hover:rotate-0 sm:h-44 sm:w-44">
            <Image
              src="/images/hero-volunteers.jpg"
              alt="Volunteers working together"
              fill
              sizes="180px"
              className="object-cover"
            />
          </div>

          <div className="animate-[float_6s_ease-in-out_infinite] absolute right-0 top-[65%] z-30 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_12px_40px_rgba(53,29,50,0.12)] sm:-right-2">
            <span aria-hidden="true" className="text-3xl text-[#C49A52]">
              ✳
            </span>
            <div>
              <p className="text-xs font-bold text-[#351D32]">Small actions.</p>
              <p className="text-xs text-[#77706D]">Meaningful change.</p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute left-0 top-[20%] flex -rotate-12 gap-2"
          >
            <span className="h-7 w-1.5 rotate-12 rounded-full bg-[#C49A52]" />
            <span className="h-7 w-1.5 rotate-12 rounded-full bg-[#74816C]" />
            <span className="h-7 w-1.5 rotate-12 rounded-full bg-[#692D49]" />
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-6 hidden items-center gap-3 text-[9px] font-semibold tracking-[2px] text-[#77706D] focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#C49A52] sm:flex lg:left-24"
      >
        SCROLL TO EXPLORE
        <span className="h-px w-10 bg-[#C49A52]" />
      </a>
    </section>
  );
}
