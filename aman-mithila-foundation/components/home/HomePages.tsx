"use client";

import Image from "next/image";
import Link from "next/link";
import {
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
    type KeyboardEvent,
} from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/lib/i18n";
import IntroductionSection from "@/components/home/IntroductionSection";
import InitiativesSection from "@/components/home/InitiativesSection";
import FocusAreasSection from "@/components/home/FocusAreasSection";
import ImpactNumbersSection from "@/components/home/ImpactNumbersSection";
import EducationImpactSection from "@/components/home/EducationImpactSection";
import VisionMissionSection from "@/components/home/VisionMissionSection";
import HopeCollageSection from "@/components/home/HopeCollageSection";
import ChangeStoriesSection from "@/components/home/ChangeStoriesSection";

type Story = {
    id: number;
    category: string;
    title: string;
    description: string;
    image: string;
    link: string;
    button: string;
    secondaryLink?: string;
    secondaryButton?: string;
};

const stories: Story[] = [
    {
        id: 1,
        category: "AMAN MITHILA SEVA FOUNDATION",
        title: "Creating hope, empowering lives.",
        description:
            "Building stronger communities through compassion, meaningful initiatives and opportunities for a better tomorrow.",
        image:
            "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=2200&q=90",
        link: "/get-involved/donate",
        button: "Donate",
        secondaryLink: "/our-work",
        secondaryButton: "Explore What We Do",
    },
    {
        id: 2,
        category: "EDUCATION & OPPORTUNITY",
        title: "Every child deserves a brighter future.",
        description:
            "Supporting educational opportunities, learning resources and the development of young minds.",
        image:
            "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=2200&q=90",
        link: "/our-work/education",
        button: "Explore Education",
    },
    {
        id: 3,
        category: "COMMUNITY WELFARE",
        title: "Stronger communities begin together.",
        description:
            "Working towards inclusive communities through care, participation and meaningful social support.",
        image:
            "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=2200&q=90",
        link: "/our-work/social-services",
        button: "Explore What We Do",
    },
    {
        id: 4,
        category: "MITHILA HERITAGE",
        title: "Preserving our roots, inspiring tomorrow.",
        description:
            "Recognising the importance of preserving and promoting the language, art, culture and heritage of Mithila.",
        image:
            "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=2200&q=90",
        link: "/mithila-heritage",
        button: "Discover Our Heritage",
    },
];

const useIsoLayoutEffect =
    typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Splits a headline into masked words so each can slide up on its own. */
function SplitWords({ text }: { text: string }) {
    const words = text.split(" ");
    return (
        <>
            {words.map((word, i) => (
                <span key={i}>
                    <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                        <span data-word className="inline-block will-change-transform">
                            {word}
                        </span>
                    </span>
                    {i < words.length - 1 ? " " : null}
                </span>
            ))}
        </>
    );
}

/** Grabs every animatable piece of a slide. */
function getParts(slide: HTMLElement) {
    return {
        bg: slide.querySelector<HTMLElement>("[data-bg]")!,
        dim: slide.querySelector<HTMLElement>("[data-dim]")!,
        content: slide.querySelector<HTMLElement>("[data-content]")!,
        eyebrow: slide.querySelector<HTMLElement>("[data-eyebrow]")!,
        line: slide.querySelector<HTMLElement>("[data-line]")!,
        words: gsap.utils.toArray<HTMLElement>("[data-word]", slide),
        fades: gsap.utils.toArray<HTMLElement>("[data-fade]", slide),
    };
}

/** Time-based entrance for one slide (first load on desktop, scroll-in on mobile). */
function playIntro(slide: HTMLElement, trigger?: ScrollTrigger.Vars) {
    const { bg, eyebrow, line, words, fades } = getParts(slide);
    const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: trigger,
    });

    tl.fromTo(bg, { scale: 1.18 }, { scale: 1, duration: 2.2, ease: "power3.out" }, 0)
        .fromTo(line, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.9 }, 0.15)
        .fromTo(eyebrow, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8 }, 0.15)
        .fromTo(words, { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.07 }, 0.3)
        .fromTo(fades, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, 0.7);

    return tl;
}

function StoriesSection() {
    const { t } = useLanguage();
    const sectionRef = useRef<HTMLElement>(null);
    const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
    const activeRef = useRef(0);
    const [activeIndex, setActiveIndex] = useState(0);

    const scrollToSlide = (index: number) => {
        const trigger = scrollTriggerRef.current;
        if (!trigger) return;

        const progress = index / (stories.length - 1);
        window.scrollTo({
            top: trigger.start + (trigger.end - trigger.start) * progress,
            behavior: "smooth",
        });
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
        if (event.target !== event.currentTarget || !scrollTriggerRef.current) {
            return;
        }

        if (event.key === "ArrowDown" && activeIndex < stories.length - 1) {
            event.preventDefault();
            scrollToSlide(activeIndex + 1);
        } else if (event.key === "ArrowUp" && activeIndex > 0) {
            event.preventDefault();
            scrollToSlide(activeIndex - 1);
        }
    };

    useIsoLayoutEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        gsap.registerPlugin(ScrollTrigger);
        const slides = gsap.utils.toArray<HTMLElement>("[data-slide]", section);
        const total = slides.length - 1;
        const media = gsap.matchMedia();

        media.add("(prefers-reduced-motion: no-preference)", () => {
                /* ------------------------------------------------------------
                 * Pinned sequence: each new slide wipes up over the previous.
                 * One master timeline = one scrub. Every tween must finish
                 * inside its 1-unit window so timeline time === slide index.
                 * ---------------------------------------------------------- */
                const fill = section.querySelector<HTMLElement>("[data-rail-fill]");
                const cue = section.querySelector<HTMLElement>("[data-cue]");
                const cueLine = section.querySelector<HTMLElement>("[data-cue-line]");

                const setActive = (index: number) => {
                    slides.forEach((slide, i) =>
                        slide.toggleAttribute("inert", i !== index),
                    );
                    if (index !== activeRef.current) {
                        activeRef.current = index;
                        setActiveIndex(index);
                    }
                };

                gsap.set(fill, { scaleY: 0 });
                setActive(0);

                // 1. Load: hero headline builds itself (one-off).
                playIntro(slides[0]);

                // 2. Idle cue telling people to scroll.
                if (cueLine) {
                    gsap.fromTo(
                        cueLine,
                        { yPercent: -100 },
                        {
                            yPercent: 200,
                            duration: 1.5,
                            repeat: -1,
                            ease: "power1.inOut",
                    });
                }

                // 3. Scroll: master timeline.
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: section,
                        start: "top top",
                        end: () => `+=${total * window.innerHeight}`,
                        pin: true,
                        scrub: 0.8,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                        snap: {
                            snapTo: 1 / total,
                            duration: { min: 0.25, max: 0.7 },
                            delay: 0.1,
                            ease: "power2.inOut",
                        },
                        onUpdate: (self) => {
                            if (fill) gsap.set(fill, { scaleY: self.progress });
                            setActive(Math.round(self.progress * total));
                        },
                    },
                });

                if (cue) {
                    tl.to(cue, { opacity: 0, duration: 0.15, ease: "none" }, 0);
                }

                for (let i = 1; i <= total; i++) {
                    const t = i - 1;
                    const prev = getParts(slides[i - 1]);
                    const cur = getParts(slides[i]);

                    // Curtain wipe, bottom to top.
                    tl.fromTo(
                        slides[i],
                        { clipPath: "inset(100% 0% 0% 0%)" },
                        { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" },
                        t,
                    )
                        // New photo settles from a slight zoom.
                        .fromTo(cur.bg, { scale: 1.3 }, { scale: 1, duration: 1, ease: "none" }, t)
                        // Old photo drifts up and darkens as it is covered.
                        .fromTo(prev.bg, { yPercent: 0 }, { yPercent: -8, duration: 1, ease: "none" }, t)
                        .fromTo(prev.dim, { opacity: 0 }, { opacity: 0.7, duration: 1, ease: "none" }, t)
                        // Old text leaves first...
                        .fromTo(
                            prev.content,
                            { y: 0, opacity: 1 },
                            { y: -60, opacity: 0, duration: 0.4, ease: "power2.in", immediateRender: false },
                            t,
                        )
                        // ...then new text arrives in order: eyebrow, headline, copy, buttons.
                        .fromTo(cur.line, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.3, ease: "power2.out" }, t + 0.35)
                        .fromTo(cur.eyebrow, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, t + 0.35)
                        .fromTo(
                            cur.words,
                            { yPercent: 115 },
                            { yPercent: 0, duration: 0.4, stagger: { each: 0.03 }, ease: "power3.out" },
                            t + 0.4,
                        )
                        .fromTo(
                            cur.fades,
                            { opacity: 0, y: 28 },
                            { opacity: 1, y: 0, duration: 0.35, stagger: { each: 0.06 }, ease: "power2.out" },
                            t + 0.55,
                        );
                }

                // Pin the timeline length to exactly `total`.
                tl.set({}, {}, total);

                scrollTriggerRef.current = tl.scrollTrigger ?? null;

                return () => {
                    scrollTriggerRef.current = null;
                    slides.forEach((slide) => slide.removeAttribute("inert"));
                    activeRef.current = 0;
                    setActiveIndex(0);
                };
            },
        );

        return () => media.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            role="region"
            aria-label={t("Foundation stories and hero")}
            aria-roledescription="story slide sequence"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="relative isolate bg-home-plum text-home-ivory focus-visible:outline-[3px] focus-visible:outline-offset-[-4px] focus-visible:outline-home-gold md:motion-safe:h-[100svh] md:motion-safe:min-h-[560px] md:motion-safe:overflow-hidden max-md:motion-safe:h-[100svh] max-md:motion-safe:overflow-hidden"
        >
            {stories.map((story, index) => {
                const Heading = (index === 0 ? "h1" : "h2") as "h1" | "h2";

                return (
                    <article
                        key={story.id}
                        data-slide
                        aria-labelledby={`story-slide-${story.id}`}
                        className={`relative isolate flex min-h-[90svh] w-full items-center overflow-hidden md:motion-safe:absolute md:motion-safe:inset-0 md:motion-safe:h-full md:motion-safe:min-h-0 max-md:motion-safe:absolute max-md:motion-safe:inset-0 max-md:motion-safe:h-full max-md:motion-safe:min-h-0 ${
                            index > 0
                                ? "md:motion-safe:[clip-path:inset(100%_0%_0%_0%)] max-md:motion-safe:[clip-path:inset(100%_0%_0%_0%)]"
                                : ""
                        }`}
                    >
                        {/* Photo (oversized vertically so it can drift) */}
                        <div
                            data-bg
                            className="absolute inset-x-0 -inset-y-[10%] will-change-transform"
                        >
                            <Image
                                src={story.image}
                                alt=""
                                fill
                                priority={index === 0}
                                sizes="100vw"
                                quality={80}
                                className="object-cover"
                            />
                        </div>
                        <div className="absolute inset-0 bg-home-plum/55" />
                        <div className="absolute inset-0 bg-gradient-to-r from-home-plum/95 via-home-plum/65 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-t from-home-plum/70 via-transparent to-home-plum/20" />
                        {/* Darkens as the next slide covers this one */}
                        <div
                            data-dim
                            aria-hidden="true"
                            className="absolute inset-0 bg-home-plum opacity-0"
                        />

                        <div className="relative mx-auto flex h-full min-h-[90svh] w-full max-w-[1400px] items-center px-6 py-16 sm:px-10 lg:px-20">
                            <div data-content className="max-w-[690px]">
                                <div
                                    data-eyebrow
                                    className="mb-7 flex items-center gap-3 text-[11px] font-bold tracking-[3px] text-home-gold"
                                >
                                    <span data-line className="h-[2px] w-9 bg-home-gold" />
                                    {t(story.category)}
                                </div>

                                <Heading
                                    id={`story-slide-${story.id}`}
                                    className="max-w-[680px] font-serif text-[clamp(42px,6.5vw,76px)] font-medium leading-[1.12] tracking-[-1px] text-white"
                                >
                                    <SplitWords text={t(story.title)} />
                                </Heading>

                                <p
                                    data-fade
                                    className="mt-7 max-w-[510px] text-[14px] leading-[2] text-white/80 md:text-[15px]"
                                >
                                    {t(story.description)}
                                </p>

                                <div data-fade className="mt-9 flex flex-wrap items-center gap-3">
                                    <Link href={story.link} className="home-button-primary group">
                                        {t(story.button)}
                                        <ArrowUpRight
                                            size={18}
                                            className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                                        />
                                    </Link>
                                    {story.secondaryLink && story.secondaryButton && (
                                        <Link
                                            href={story.secondaryLink}
                                            className="home-button-secondary"
                                        >
                                            {t(story.secondaryButton)}
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    </article>
                );
            })}

            {/* Scroll cue fades once scrolling starts */}
            <div
                data-cue
                aria-hidden="true"
                className="pointer-events-none absolute bottom-8 left-6 z-20 hidden items-center gap-3 text-sm text-white/80 sm:left-10 lg:left-20 md:motion-safe:flex max-md:motion-safe:flex"
            >
                <span className="relative h-10 w-px overflow-hidden bg-white/30">
                    <span
                        data-cue-line
                        className="absolute inset-x-0 top-0 h-1/2 bg-home-gold"
                    />
                </span>
                {t("Scroll")}
            </div>

            {/* Progress rail */}
            <nav
                aria-label={t("Story slide navigation")}
                className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 md:motion-safe:block"
            >
                <div className="relative flex flex-col items-center">
                    <span
                        aria-hidden="true"
                        className="absolute inset-y-5 left-1/2 w-px -translate-x-1/2 bg-white/25"
                    />
                    <span
                        data-rail-fill
                        aria-hidden="true"
                        style={{ transform: "scaleY(0)", transformOrigin: "top" }}
                        className="absolute inset-y-5 left-1/2 w-px bg-home-gold"
                    />
                    {stories.map((story, index) => (
                        <button
                            key={story.id}
                            type="button"
                            aria-label={`${t("Go to slide")} ${index + 1}: ${t(story.title)}`}
                            aria-controls={`story-slide-${story.id}`}
                            aria-current={activeIndex === index ? "step" : undefined}
                            onClick={() => scrollToSlide(index)}
                            className="group relative flex min-h-10 min-w-10 items-center justify-center rounded-full focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-home-gold"
                        >
                            <span
                                aria-hidden="true"
                                className={`block h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                                    activeIndex === index
                                        ? "scale-125 bg-home-gold"
                                        : index < activeIndex
                                          ? "bg-home-gold/70"
                                          : "bg-white/60 group-hover:scale-125 group-hover:bg-home-gold"
                                }`}
                            />
                        </button>
                    ))}
                </div>
            </nav>

            {/* Counter */}
            <p
                aria-hidden="true"
                className="absolute bottom-8 right-6 z-20 hidden font-serif text-sm tabular-nums text-white/80 md:motion-safe:block"
            >
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(stories.length).padStart(2, "0")}
            </p>

            <span
                className="sr-only max-md:hidden motion-reduce:hidden"
                aria-live="polite"
                aria-atomic="true"
            >
                {t("Slide")} {activeIndex + 1} {t("of")} {stories.length}:{" "}
                {t(stories[activeIndex].title)}
            </span>
        </section>
    );
}

export default function HomePages() {
    return (
        <div className="overflow-x-clip bg-home-ivory text-home-charcoal">
            <StoriesSection />
            <IntroductionSection />
            <InitiativesSection />
            <FocusAreasSection />
            <ImpactNumbersSection />
            <EducationImpactSection />
            <VisionMissionSection />
            <HopeCollageSection />
            <ChangeStoriesSection />
        </div>
    );
}