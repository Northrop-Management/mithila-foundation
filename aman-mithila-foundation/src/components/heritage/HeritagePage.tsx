
"use client";

"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Palette,
  Flower2,
  BookOpen,
  Landmark,
  Heart,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const traditions = [
  {
    icon: Palette,
    title: "Madhubani Painting",
    description:
      "A celebrated visual art tradition associated with the Mithila region, known for its intricate lines, expressive figures and decorative compositions.",
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5",
  },
  {
    icon: Flower2,
    title: "Nature-Inspired Motifs",
    description:
      "Flowers, plants, animals and natural forms are recurring inspirations in traditional Mithila artistic expression.",
    image:
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342",
  },
  {
    icon: BookOpen,
    title: "Stories and Traditions",
    description:
      "Regional stories, customs, celebrations and shared knowledge contribute to the cultural identity of Mithila.",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f",
  },
];

const values = [
  {
    icon: Heart,
    title: "Cultural Identity",
    description:
      "Respecting the heritage and traditions that connect communities to their roots.",
  },
  {
    icon: Sparkles,
    title: "Creative Expression",
    description:
      "Recognising the value of traditional art, creativity and cultural storytelling.",
  },
  {
    icon: Landmark,
    title: "Heritage Awareness",
    description:
      "Encouraging interest in regional history, cultural knowledge and preservation.",
  },
];

export default function HeritagePage() {
  const { t } = useLanguage();

  return (
    <main className="heritage-page">
      <section className='heritage-hero [&_h1]:[color:#402039] [&_h1]:[font-family:Georgia,_serif] [&_h1]:[font-size:clamp(3rem,_5.5vw,_5rem)] [&_h1]:[line-height:1.1] [&_h1]:[margin:20px_0] [&_h1_span]:[display:block] [&_h1_span]:[color:#a77b38] [position:relative] [padding:90px_0] [background:#f6f0e8] [overflow:hidden] max-[768px]:[padding:60px_0] max-[480px]:[&_h1]:[font-size:2.6rem]'>
        <div className='heritage-pattern heritage-pattern-left [position:absolute] [width:180px] [height:180px] [border:1px_solid_rgba(167,_123,_56,_0.25)] [border-radius:50%] [pointer-events:none] [&::before]:[content:""] [&::before]:[position:absolute] [&::before]:[inset:18px] [&::before]:[border:1px_dashed_rgba(167,_123,_56,_0.35)] [&::before]:[border-radius:50%] [&::after]:[content:""] [&::after]:[position:absolute] [&::after]:[inset:18px] [&::after]:[border:1px_dashed_rgba(167,_123,_56,_0.35)] [&::after]:[border-radius:50%] [&::after]:[inset:38px] [&::after]:[border-style:solid] [top:-60px] [left:-65px]' />
        <div className='heritage-pattern heritage-pattern-right [position:absolute] [width:180px] [height:180px] [border:1px_solid_rgba(167,_123,_56,_0.25)] [border-radius:50%] [pointer-events:none] [&::before]:[content:""] [&::before]:[position:absolute] [&::before]:[inset:18px] [&::before]:[border:1px_dashed_rgba(167,_123,_56,_0.35)] [&::before]:[border-radius:50%] [&::after]:[content:""] [&::after]:[position:absolute] [&::after]:[inset:18px] [&::after]:[border:1px_dashed_rgba(167,_123,_56,_0.35)] [&::after]:[border-radius:50%] [&::after]:[inset:38px] [&::after]:[border-style:solid] [bottom:-65px] [right:-55px]' />

        <div className='container heritage-hero-inner [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [display:grid] [grid-template-columns:1fr_0.9fr] [gap:70px] [align-items:center] [position:relative] [z-index:1] max-[1000px]:[gap:35px] max-[768px]:[grid-template-columns:1fr]'>
          <motion.div
            className='heritage-hero-content [&_p]:[max-width:620px] [&_p]:[color:#756970] [&_p]:[font-size:1.05rem] [&_p]:[line-height:1.9] [&_p]:[margin-bottom:27px] [position:relative] [z-index:2] [&_h1]:[font-size:clamp(3rem,_5vw,_4.6rem)]'
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className='section-label heritage-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f] [color:#a77b38]'>
              {t("Our Cultural Roots")}
            </span>

            <h1>
              {t("The Living Heritage")}
              <span> {t("of Mithila")}</span>
            </h1>

            <p>
              {t("Rooted in the cultural identity of Mithila, we recognise the importance of preserving traditions, celebrating creativity and passing cultural knowledge to future generations.")}
            </p>

            <a href="#mithila-story" className='btn btn-primary [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [background:var(--primary)] [color:white] [&:hover]:[background:var(--primary-dark)] [&:hover]:[transform:translateY(-2px)]'>
              {t("Explore Our Heritage")} <ArrowRight size={18} />
            </a>
          </motion.div>

          <motion.div
            className='heritage-hero-art [position:relative] [padding:20px] [background:#fff] [box-shadow:0_20px_60px_rgba(64,_32,_57,_0.12)] [border-radius:5px]'
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className='heritage-art-frame [height:420px] [position:relative] [overflow:hidden] [&_img]:[object-fit:cover] max-[768px]:[height:340px]'>
              <Image
                src="https://images.unsplash.com/photo-1577083552431-6e5fd01aa342"
                alt={t("Decorative artwork representing artistic expression")}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className='heritage-art-caption [display:flex] [align-items:center] [justify-content:center] [flex-wrap:wrap] [gap:12px] [padding:20px_5px_5px] [color:#5d3d51] [font-family:Georgia,_serif] [font-size:0.95rem]'>
              <span>{t("Tradition")}</span>
              <span className='heritage-caption-dot [color:#b18b4d]'>✦</span>
              <span>{t("Creativity")}</span>
              <span className='heritage-caption-dot [color:#b18b4d]'>✦</span>
              <span>{t("Identity")}</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className='section heritage-story [padding-block:100px] max-[768px]:[padding-block:65px]' id="mithila-story">
        <div className='container heritage-story-grid [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [display:grid] [grid-template-columns:0.9fr_1.1fr] [gap:75px] [align-items:center] max-[1000px]:[gap:35px] max-[768px]:[grid-template-columns:1fr]'>
          <div className='heritage-story-image [position:relative] [height:490px] [border-radius:5px_70px_5px_5px] [overflow:hidden] [&_img]:[object-fit:cover] max-[768px]:[height:350px]'>
            <Image
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f"
              alt={t("Artistic creative work")}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className='heritage-image-decoration [position:absolute] [bottom:20px] [left:20px] [min-width:115px] [min-height:100px] [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [background:#f1e2c8] [color:#4a2d43] [border:1px_solid_#b38b4b] [z-index:1] [&_span]:[font-size:1.5rem] [&_span]:[font-weight:700] [&_small]:[font-family:Georgia,_serif] [&_small]:[font-style:italic]'>
              <span>मिथिला</span>
              <small>              {t("Mithila")}</small>
            </div>
          </div>

          <div className='heritage-story-content [&_h2]:[margin:15px_0_23px] [&_>_p]:[color:#756970] [&_>_p]:[line-height:1.9] [&_>_p]:[margin-bottom:16px]'>
            <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>{t("A Cultural Legacy")}</span>
            <h2 className='heading-lg [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>
              {t("A Heritage of Art, Stories and Shared Traditions")}
            </h2>

            <p>
              {t("Mithila is a culturally distinctive region associated with northern Bihar and adjoining parts of Nepal. Its identity is reflected in its languages, literature, festivals, customs, traditional knowledge and artistic practices.")}
            </p>

            <p>
              {t("The region is especially recognised for Madhubani painting, a traditional art form with distinctive patterns, detailed compositions and themes drawn from nature, daily life and cultural narratives.")}
            </p>

            <p>
              {t("Aman Mithila Seva Foundation acknowledges these cultural roots as an important part of its identity and seeks to encourage awareness and appreciation of Mithila's heritage.")}
            </p>

            <Link href="/about" className='programme-link [display:inline-flex] [align-items:center] [gap:9px] [color:#80542f] [font-size:0.9rem] [font-weight:700] [margin-top:23px] [text-decoration:none] [transition:gap_0.2s_ease] [&:hover]:[gap:15px]'>
              {t("About Our Foundation")} <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className='section heritage-traditions [padding-block:100px] max-[768px]:[padding-block:65px] [background:#faf7f2]'>
        <div className='container [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column]'>
          <div className='section-heading-centered [text-align:center] [max-width:720px] [margin:0_auto_50px] [&_>_p]:[line-height:1.8]'>
            <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>{t("Cultural Expressions")}</span>
            <h2 className='heading-lg [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>
              {t("Celebrating the Traditions of Mithila")}
            </h2>
            <p className='text-muted [color:var(--text-secondary)]'>
              {t("An introduction to selected artistic and cultural expressions associated with the region.")}
            </p>
          </div>

          <div className='heritage-traditions-grid [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:26px] max-[1000px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:1fr]'>
            {traditions.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className='heritage-tradition-card [background:#fff] [box-shadow:0_10px_30px_rgba(64,_32,_57,_0.06)]'
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className='heritage-tradition-image [position:relative] [height:245px] [overflow:hidden] [&_img]:[object-fit:cover] [&_img]:[transition:transform_0.5s_ease] [.heritage-tradition-card:hover_&_img]:[transform:scale(1.05)]'>
                    <Image
                      src={item.image}
                      alt={t(item.title)}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>

                  <div className='heritage-tradition-content [padding:28px] [&_h3]:[color:#4a2d43] [&_h3]:[font-family:Georgia,_serif] [&_h3]:[font-size:1.35rem] [&_h3]:[margin-bottom:12px] [&_p]:[color:#756970] [&_p]:[font-size:0.92rem] [&_p]:[line-height:1.8]'>
                    <span className='heritage-tradition-icon [display:flex] [align-items:center] [justify-content:center] [width:48px] [height:48px] [border-radius:50%] [background:#f4ebdf] [color:#966b37] [margin-bottom:17px]'>
                      <Icon size={23} />
                    </span>
                    <h3>{t(item.title)}</h3>
                    <p>{t(item.description)}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <p className='heritage-image-disclaimer [text-align:center] [color:#857980] [font-size:0.8rem] [margin-top:30px] [line-height:1.6]'>
            {t("The photographs on this page are illustrative stock imagery, not verified photographs of traditional Mithila artwork.")}
          </p>
        </div>
      </section>

      <section className='section heritage-values [padding-block:100px] max-[768px]:[padding-block:65px] [background:#fff]'>
        <div className='container [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column]'>
          <div className='section-heading-centered [text-align:center] [max-width:720px] [margin:0_auto_50px] [&_>_p]:[line-height:1.8]'>
            <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>{t("What Heritage Means to Us")}</span>
            <h2 className='heading-lg [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>
              {t("Keeping Cultural Identity Meaningful")}
            </h2>
          </div>

          <div className='heritage-values-grid [display:grid] [grid-template-columns:repeat(3,_1fr)] [gap:25px] max-[1000px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:1fr]'>
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className='heritage-value-card [text-align:center] [padding:35px_28px] [border:1px_solid_#eee4d9] [background:#fffdf9] [&_h3]:[color:#492c40] [&_h3]:[font-family:Georgia,_serif] [&_h3]:[font-size:1.3rem] [&_h3]:[margin-bottom:12px] [&_p]:[color:#786d71] [&_p]:[line-height:1.8] [&_p]:[font-size:0.92rem]'
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className='heritage-value-icon [width:65px] [height:65px] [margin:0_auto_20px] [display:flex] [justify-content:center] [align-items:center] [color:#936e43] [background:#f3eadd] [border-radius:50%]'>
                    <Icon size={28} />
                  </div>
                  <h3>{t(item.title)}</h3>
                  <p>{t(item.description)}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className='heritage-quote-section [position:relative] [padding:90px_0] [background:#4a2d43] [overflow:hidden]'>
        <div className='heritage-quote-pattern [position:absolute] [inset:0] [opacity:0.12] [background-image:radial-gradient(circle_at_center,_transparent_25px,_#e5c58e_26px,_transparent_28px),_radial-gradient(circle_at_center,_transparent_45px,_#e5c58e_46px,_transparent_48px)] [background-size:100px_100px]' />
        <div className='container heritage-quote-content [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [position:relative] [z-index:1] [max-width:850px] [text-align:center] [color:#fff] [&_h2]:[font-family:Georgia,_serif] [&_h2]:[font-size:clamp(1.8rem,_3.5vw,_3rem)] [&_h2]:[font-weight:400] [&_h2]:[line-height:1.45] [&_h2]:[margin:20px_0] [&_p]:[color:#e1bd7d] [&_p]:[font-size:0.85rem] [&_p]:[letter-spacing:1.5px] [&_p]:[text-transform:uppercase]'>
          <span className='heritage-quote-mark [display:block] [color:#e1bd7d] [font-family:Georgia,_serif] [font-size:6rem] [line-height:0.8]'>“</span>
          <h2>
            {t("Our roots connect us to our past, while our values guide the future we hope to build.")}
          </h2>
          <span className='heritage-quote-divider [width:70px] [height:2px] [display:block] [margin:25px_auto] [background:#d5ad6c]' />
          <p>{t("Aman Mithila Seva Foundation")}</p>
        </div>
      </section>

      <section className='heritage-cta [background:#f3e9dc] [padding:70px_0] [&_h2]:[color:#492c40] [&_h2]:[font-family:Georgia,_serif] [&_h2]:[font-size:clamp(2rem,_3.5vw,_3rem)] [&_h2]:[margin:12px_0] [&_p]:[color:#756970] [&_p]:[line-height:1.8] [&_p]:[max-width:650px]'>
        <div className='container heritage-cta-inner [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [display:flex] [align-items:center] [justify-content:space-between] [gap:35px] max-[768px]:[flex-direction:column] max-[768px]:[align-items:flex-start]'>
          <div>
            <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>{t("Explore More")}</span>
            <h2>{t("Discover Our Purpose and Work")}</h2>
            <p>
              {t("Learn more about the foundation, its objectives and its proposed areas of social development.")}
            </p>
          </div>

          <div className='heritage-cta-actions [display:flex] [flex-wrap:wrap] [gap:12px] [flex-shrink:0] max-[480px]:[width:100%]'>
            <Link href="/about" className='btn btn-outline [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [border-color:var(--primary)] [color:var(--primary)] [background:transparent] [&:hover]:[background:var(--primary)] [&:hover]:[color:white]'>
              {t("Who We Are")}
            </Link>
            <Link href="/programmes" className='btn btn-primary [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [background:var(--primary)] [color:white] [&:hover]:[background:var(--primary-dark)] [&:hover]:[transform:translateY(-2px)]'>
              {t("What We Do")} <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
