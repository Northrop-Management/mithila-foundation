
"use client";

"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  HeartHandshake,
  Users,
  Handshake,
  BookOpen,
  Heart,
  Lightbulb,
  Building2,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const opportunities = [
  {
    icon: Users,
    number: "01",
    title: "Volunteer With Us",
    description:
      "Explore ways to contribute your time, knowledge and skills to social welfare initiatives.",
    href: "/get-involved/volunteer",
    link: "Explore Volunteering",
  },
  {
    icon: Handshake,
    number: "02",
    title: "Build a Partnership",
    description:
      "Explore potential collaborations with organisations, institutions and community groups.",
    href: "/get-involved/partnerships",
    link: "Explore Partnerships",
  },
  {
    icon: Heart,
    number: "03",
    title: "Support Our Mission",
    description:
      "Learn about responsible ways to support the foundation and its proposed objectives.",
    href: "/get-involved/donate",
    link: "Donation Information",
  },
];

const values = [
  {
    icon: HeartHandshake,
    title: "Compassion",
    text: "Approach people and communities with dignity, empathy and respect.",
  },
  {
    icon: ShieldCheck,
    title: "Transparency",
    text: "Communicate clearly about plans, responsibilities and verified activities.",
  },
  {
    icon: Lightbulb,
    title: "Shared Responsibility",
    text: "Encourage meaningful participation and responsible collaboration.",
  },
];

export default function GetInvolvedPage() {
  const { t } = useLanguage();

  return (
    <main className='involved-page [background:#faf7f0]'>
      <section className='involved-hero [overflow:hidden] [padding:85px_0] [color:#fff] [background:radial-gradient(_circle_at_12%_80%,_rgba(188,_146,_78,_0.17),_transparent_30%_),_linear-gradient(120deg,_#351426,_#54223c)] [&_h1]:[margin:20px_0] [&_h1]:[color:#fff] [&_h1]:[font-family:Georgia,_"Times New Roman",_serif] [&_h1]:[font-size:clamp(2.8rem,_5vw,_4.7rem)] [&_h1]:[font-weight:500] [&_h1]:[line-height:1.15] max-[720px]:[padding:60px_0] max-[480px]:[&_h1]:[font-size:2.5rem]'>
        <div className='container involved-hero-grid [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [display:grid] [grid-template-columns:1.05fr_0.95fr] [align-items:center] [gap:65px] max-[950px]:[gap:35px] max-[720px]:[grid-template-columns:1fr]'>
          <motion.div
            className='involved-hero-content [position:relative] [z-index:1] [&_>_p]:[max-width:590px] [&_>_p]:[color:rgba(255,_255,_255,_0.77)] [&_>_p]:[font-size:1.03rem] [&_>_p]:[line-height:1.9]'
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className='section-label involved-light-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f] [color:#e0c18b]'>
              {t("Be Part of Positive Change")}
            </span>

            <h1 className='heading-xl [font-family:var(--font-heading)] [font-size:clamp(42px,_6vw,_76px)] [font-weight:600] [line-height:1.08] [letter-spacing:-1.5px] max-[768px]:[letter-spacing:-0.5px]'>
              {t("Together, We Can Build a More Inclusive Tomorrow")}
            </h1>

            <p>
              {t("Meaningful social change begins with people who care. Discover how you may be able to contribute to the objectives of Aman Mithila Seva Foundation.")}
            </p>

            <div className='involved-hero-actions [display:flex] [flex-wrap:wrap] [gap:14px] [margin-top:30px] max-[480px]:[align-items:stretch] max-[480px]:[flex-direction:column]'>
              <Link
                href="/get-involved/volunteer"
                className='btn btn-primary [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [background:var(--primary)] [color:white] [&:hover]:[background:var(--primary-dark)] [&:hover]:[transform:translateY(-2px)]'
              >
                {t("Become a Volunteer")} <ArrowRight size={17} />
              </Link>

              <Link
                href="/get-involved/partnerships"
                className='btn btn-outline involved-outline [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [border-color:var(--primary)] [color:var(--primary)] [background:transparent] [&:hover]:[background:var(--primary)] [&:hover]:[color:white] [color:#fff] [border-color:rgba(255,_255,_255,_0.55)] [&:hover]:[color:#38172a] [&:hover]:[background:#fff]'
              >
                {t("Explore Partnerships")}
              </Link>
            </div>
          </motion.div>

          <motion.div
            className='involved-hero-image [position:relative] [min-height:460px] [overflow:hidden] [border:7px_solid_rgba(255,_255,_255,_0.12)] [border-radius:15px] [&_img]:[object-fit:cover] max-[720px]:[min-height:320px]'
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a"
              alt={t("People working together in a community setting")}
              fill
              priority
              sizes="(max-width: 850px) 100vw, 48vw"
            />
            <div className='involved-image-caption [position:absolute] [right:18px] [bottom:18px] [left:18px] [display:flex] [align-items:center] [gap:12px] [padding:16px_19px] [color:#fff] [background:rgba(48,_20,_36,_0.88)] [border-radius:8px]'>
              <HeartHandshake size={22} />
              <span>{t("Participation. Partnership. Purpose.")}</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className='section involved-opportunities [padding-block:100px] max-[768px]:[padding-block:65px] [padding-top:95px] [padding-bottom:95px] max-[720px]:[padding-top:65px] max-[720px]:[padding-bottom:65px]'>
        <div className='container [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column]'>
          <div className='involved-section-heading [max-width:760px] [margin:0_auto_45px] [text-align:center] [&_h2]:[margin:12px_0] [&_h2]:[color:#38172a] [&_>_p]:[line-height:1.85]'>
            <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>{t("Ways to Participate")}</span>
            <h2 className='heading-lg [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>
              {t("Find Your Way to Make a Difference")}
            </h2>
            <p className='text-muted [color:var(--text-secondary)]'>
              {t("Whether you contribute your time, professional expertise or organisational support, every responsible contribution can help strengthen a shared mission.")}
            </p>
          </div>

          <div className='involved-opportunity-grid [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:25px] max-[950px]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] max-[720px]:[grid-template-columns:1fr]'>
            {opportunities.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className='involved-opportunity-card [padding:30px] [background:#fff] [border:1px_solid_#eee4d7] [border-radius:12px] [transition:0.3s_ease] [&:hover]:[transform:translateY(-6px)] [&:hover]:[border-color:#c6a36e] [&:hover]:[box-shadow:0_15px_38px_rgba(56,_23,_42,_0.08)] [&_h3]:[margin-bottom:12px] [&_h3]:[color:#38172a] [&_h3]:[font-family:Georgia,_"Times New Roman",_serif] [&_h3]:[font-size:1.45rem] [&_h3]:[font-weight:500] [&_>_p]:[color:#776c65] [&_>_p]:[font-size:0.93rem] [&_>_p]:[line-height:1.85]'
                  key={item.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className='involved-card-top [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:25px] [&_>_span]:[color:#b38c50] [&_>_span]:[font-family:Georgia,_"Times New Roman",_serif] [&_>_span]:[font-size:1.6rem] [&_svg]:[color:#8f6238]'>
                    <span>{item.number}</span>
                    <Icon size={29} />
                  </div>

                  <h3>{t(item.title)}</h3>
                  <p>{t(item.description)}</p>

                  <Link href={item.href} className='involved-card-link [display:inline-flex] [align-items:center] [gap:9px] [margin-top:22px] [color:#926b39] [font-size:0.9rem] [font-weight:700] [text-decoration:none] [&:hover]:[color:#51213a]'>
                    {t(item.link)} <ArrowRight size={17} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className='involved-focus-section [padding:85px_0] [background:#f0e8dc]'>
        <div className='container involved-focus-grid [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [display:grid] [grid-template-columns:1fr_1fr] [align-items:center] [gap:70px] max-[950px]:[gap:35px] max-[720px]:[grid-template-columns:1fr]'>
          <div className='involved-focus-image [&_img]:[object-fit:cover] [position:relative] [min-height:490px] [overflow:hidden] [border-radius:12px] max-[720px]:[min-height:330px]'>
            <Image
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c"
              alt={t("Children learning together")}
              fill
              sizes="(max-width: 850px) 100vw, 50vw"
            />
          </div>

          <div className='involved-focus-content [&_h2]:[margin:12px_0_20px] [&_h2]:[color:#38172a] [&_>_p]:[color:#766b64] [&_>_p]:[line-height:1.9]'>
            <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>{t("Our Areas of Focus")}</span>
            <h2 className='heading-lg [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>
              {t("Be Connected to Work That Matters")}
            </h2>
            <p>
              {t("The foundation's objectives include working towards social welfare across India, with cultural roots in the Mithila region.")}
            </p>

            <ul className='involved-focus-list [display:grid] [gap:17px] [margin:27px_0] [padding:0] [list-style:none] [&_li]:[display:flex] [&_li]:[align-items:center] [&_li]:[gap:12px] [&_li]:[color:#55473f] [&_li]:[font-size:0.95rem] [&_svg]:[flex-shrink:0] [&_svg]:[color:#a77c42]'>
              <li><BookOpen size={18} /> {t("Education and learning opportunities")}</li>
              <li><Heart size={18} /> {t("Healthcare and wellbeing")}</li>
              <li><Users size={18} /> {t("Child welfare")}</li>
              <li><HeartHandshake size={18} /> {t("Women's welfare")}</li>
              <li><Building2 size={18} /> {t("Other social services")}</li>
            </ul>

            <Link href="/programmes" className='btn btn-primary [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [background:var(--primary)] [color:white] [&:hover]:[background:var(--primary-dark)] [&:hover]:[transform:translateY(-2px)]'>
              {t("Explore What We Do")} <ArrowRight size={17} />
            </Link>

            <p className='involved-small-note [margin-top:18px] [color:#887c72] [font-size:0.78rem] [line-height:1.7]'>
              {t("These are focus areas and proposed objectives, not a representation of completed programmes.")}
            </p>
          </div>
        </div>
      </section>

      <section className='section involved-values-section [padding-block:100px] max-[768px]:[padding-block:65px] [padding-top:90px] [padding-bottom:90px] max-[720px]:[padding-top:65px] max-[720px]:[padding-bottom:65px]'>
        <div className='container [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column]'>
          <div className='involved-section-heading [max-width:760px] [margin:0_auto_45px] [text-align:center] [&_h2]:[margin:12px_0] [&_h2]:[color:#38172a] [&_>_p]:[line-height:1.85]'>
            <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>{t("How We Aim to Work")}</span>
            <h2 className='heading-lg [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>{t("Participation With Purpose")}</h2>
          </div>

          <div className='involved-values-grid [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:25px] max-[950px]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] max-[720px]:[grid-template-columns:1fr]'>
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div className='involved-value-card [&_h3]:[margin-bottom:12px] [&_h3]:[color:#38172a] [&_h3]:[font-family:Georgia,_"Times New Roman",_serif] [&_h3]:[font-size:1.45rem] [&_h3]:[font-weight:500] [&_>_p]:[color:#776c65] [&_>_p]:[font-size:0.93rem] [&_>_p]:[line-height:1.85] [padding:30px] [background:#fff] [border:1px_solid_#eee4d7] [border-radius:10px] [&_>_svg]:[margin-bottom:22px] [&_>_svg]:[color:#a77c42]' key={item.title}>
                  <Icon size={28} />
                  <h3>{t(item.title)}</h3>
                  <p>{t(item.text)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className='involved-bottom-cta [padding:80px_0] [color:#fff] [text-align:center] [background:#401b30] [&_h2]:[margin:12px_0] [&_h2]:[color:#fff] [&_h2]:[font-family:Georgia,_"Times New Roman",_serif] [&_h2]:[font-size:clamp(2rem,_4vw,_3rem)] [&_h2]:[font-weight:500] [&_p]:[max-width:650px] [&_p]:[margin:0_auto_25px] [&_p]:[color:rgba(255,_255,_255,_0.75)] [&_p]:[line-height:1.85]'>
        <div className='container [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column]'>
          <span className='section-label involved-light-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f] [color:#e0c18b]'>
            {t("Start a Conversation")}
          </span>
          <h2>{t("Have an Idea or Want to Collaborate?")}</h2>
          <p>
            {t("Explore the available participation routes and learn more about the foundation.")}
          </p>
          <Link href="/contact" className='btn btn-primary [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [background:var(--primary)] [color:white] [&:hover]:[background:var(--primary-dark)] [&:hover]:[transform:translateY(-2px)]'>
            {t("Visit Contact Page")} <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
