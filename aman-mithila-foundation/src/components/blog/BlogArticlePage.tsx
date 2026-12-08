
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  BookOpen,
} from "lucide-react";
import type { BlogPost } from "@/data/blog";
import { getRelatedPosts } from "@/data/blog";
import { useLanguage } from "@/lib/i18n";

type Props = {
  post: BlogPost;
};

export default function BlogArticlePage({ post }: Props) {
  const { t } = useLanguage();
  const relatedPosts = getRelatedPosts(
    post.slug,
    post.category
  );

  return (
    <main className='blog-article-page [background:var(--color-ivory,_#faf7f0)]'>
      <section className='blog-article-hero [padding:55px_0_75px] [background:#f2eadf] max-[760px]:[padding:35px_0_55px]'>
        <div className='container [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column]'>
          <Link href="/blog" className='blog-back-link [display:inline-flex] [align-items:center] [gap:9px] [color:#76542f] [font-size:0.9rem] [font-weight:600] [text-decoration:none] [&:hover]:[color:#51213a]'>
            <ArrowLeft size={17} />
            {t("Back to Blog")}
          </Link>

          <div className='blog-article-heading [max-width:850px] [margin:55px_auto_0] [text-align:center] [&_h1]:[margin:20px_0] [&_h1]:[color:#38172a] [&_h1]:[font-family:Georgia,_"Times New Roman",_serif] [&_h1]:[font-size:clamp(2.3rem,_5vw,_4rem)] [&_h1]:[font-weight:500] [&_h1]:[line-height:1.2] max-[760px]:[margin-top:40px] max-[520px]:[&_h1]:[font-size:2.2rem]'>
            <span className='blog-category [display:inline-block] [color:#a67c3f] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.12em] [text-transform:uppercase]'>
              {t(post.category)}
            </span>

            <h1>{t(post.title)}</h1>

            <p className='blog-article-excerpt [max-width:720px] [margin:0_auto] [color:#746c68] [font-size:1.05rem] [line-height:1.9]'>
              {t(post.excerpt)}
            </p>

            <div className='blog-post-meta [display:flex] [flex-wrap:wrap] [gap:20px] [margin:22px_0_28px] [color:#827872] [font-size:0.83rem] [&_span]:[display:inline-flex] [&_span]:[align-items:center] [&_span]:[gap:7px] [.blog-article-heading_&]:[justify-content:center]'>
              <span>{t(post.author)}</span>
              <span>
                <Clock3 size={15} />
                {t(post.readTime)}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className='container blog-article-main [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [padding-top:55px] [padding-bottom:100px] max-[760px]:[padding-top:35px] max-[760px]:[padding-bottom:65px]'>
        <div className='blog-article-image [&_img]:[object-fit:cover] [&_img]:[transition:transform_0.6s_ease] [position:relative] [width:100%] [height:min(55vw,_520px)] [min-height:280px] [overflow:hidden] [border-radius:14px] max-[520px]:[height:280px]'>
          <Image
            src={post.image}
            alt={t(post.title)}
            fill
            priority
            sizes="100vw"
          />
        </div>

        <div className='blog-article-layout [display:grid] [grid-template-columns:minmax(0,_1fr)_300px] [align-items:start] [gap:70px] [max-width:1100px] [margin:65px_auto_0] max-[1000px]:[grid-template-columns:minmax(0,_1fr)_260px] max-[1000px]:[gap:35px] max-[760px]:[grid-template-columns:1fr] max-[760px]:[gap:45px] max-[760px]:[margin-top:40px]'>
          <article className='blog-article-body [min-width:0]'>
            <div className='blog-article-intro [display:flex] [align-items:flex-start] [gap:16px] [margin-bottom:40px] [padding:24px] [background:#f3ebdf] [border-left:3px_solid_#b28a4e] [border-radius:4px] [&_svg]:[flex-shrink:0] [&_svg]:[margin-top:4px] [&_svg]:[color:#9b713a] [&_p]:[margin:0] [&_p]:[color:#57443d] [&_p]:[font-size:1rem] [&_p]:[line-height:1.85] max-[520px]:[padding:18px]'>
              <BookOpen size={22} />
              <p>{t(post.excerpt)}</p>
            </div>

            {post.sections.map((section, index) => (
              <section
                key={`${post.slug}-section-${index}`}
                className='blog-article-section [margin-bottom:38px] [&_h2]:[margin-bottom:16px] [&_h2]:[color:#38172a] [&_h2]:[font-family:Georgia,_"Times New Roman",_serif] [&_h2]:[font-size:1.8rem] [&_h2]:[font-weight:500] [&_h2]:[line-height:1.35] [&_p]:[margin-bottom:16px] [&_p]:[color:#6e6560] [&_p]:[font-size:1rem] [&_p]:[line-height:1.95] max-[520px]:[&_h2]:[font-size:1.5rem]'
              >
                <h2>{t(section.heading)}</h2>

                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{t(paragraph)}</p>
                ))}
              </section>
            ))}

            <div className='blog-article-note [margin:45px_0] [padding:23px] [background:#fff] [border:1px_solid_#e9dfd1] [border-radius:9px] [&_strong]:[display:block] [&_strong]:[margin-bottom:8px] [&_strong]:[color:#51213a] [&_p]:[margin:0] [&_p]:[color:#766b64] [&_p]:[font-size:0.9rem] [&_p]:[line-height:1.8]'>
              <strong>{t("About this article")}</strong>
              <p>
                {t("This article shares general information and the foundation's stated areas of interest. Proposed activities should not be interpreted as completed projects or verified impact.")}
              </p>
            </div>

            <Link href="/blog" className='blog-back-link [display:inline-flex] [align-items:center] [gap:9px] [color:#76542f] [font-size:0.9rem] [font-weight:600] [text-decoration:none] [&:hover]:[color:#51213a]'>
              <ArrowLeft size={17} />
              {t("Explore More Articles")}
            </Link>
          </article>

          <aside className='blog-article-sidebar [display:grid] [gap:20px] max-[760px]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] max-[520px]:[grid-template-columns:1fr]'>
            <div className='blog-sidebar-card [padding:27px] [background:#fff] [border:1px_solid_#eee5da] [border-radius:10px] [&_h3]:[margin:13px_0] [&_h3]:[color:#38172a] [&_h3]:[font-family:Georgia,_"Times New Roman",_serif] [&_h3]:[font-size:1.5rem] [&_h3]:[font-weight:500] [&_h3]:[line-height:1.4] [&_p]:[color:#766b64] [&_p]:[font-size:0.9rem] [&_p]:[line-height:1.8]'>
              <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>{t("Our Foundation")}</span>
              <h3>{t("Working towards a more inclusive society.")}</h3>
              <p>
                {t("Learn about our vision, mission and focus areas for social welfare.")}
              </p>
              <Link href="/about" className='blog-read-link [display:inline-flex] [align-items:center] [gap:8px] [margin-top:18px] [color:#8e6334] [font-size:0.9rem] [font-weight:700] [text-decoration:none] [&:hover]:[color:#51213a] [.blog-related-card_&]:[margin-top:12px]'>
                {t("Who We Are")} <ArrowRight size={16} />
              </Link>
            </div>

            <div className='blog-sidebar-card blog-sidebar-plum [padding:27px] [background:#fff] [border:1px_solid_#eee5da] [border-radius:10px] [&_h3]:[margin:13px_0] [&_h3]:[color:#38172a] [&_h3]:[font-family:Georgia,_"Times New Roman",_serif] [&_h3]:[font-size:1.5rem] [&_h3]:[font-weight:500] [&_h3]:[line-height:1.4] [&_p]:[color:#766b64] [&_p]:[font-size:0.9rem] [&_p]:[line-height:1.8] [background:#401b30] [border-color:#401b30] [&_h3]:[color:#fff] [&_p]:[color:rgba(255,_255,_255,_0.75)]'>
              <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>{t("Connect With Us")}</span>
              <h3>{t("Interested in our work?")}</h3>
              <p>
                {t("Contact the foundation to learn more about its objectives and proposed initiatives.")}
              </p>
              <Link href="/contact" className='btn btn-primary [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [background:var(--primary)] [color:white] [&:hover]:[background:var(--primary-dark)] [&:hover]:[transform:translateY(-2px)]'>
                {t("Contact Us")}
              </Link>
            </div>
          </aside>
        </div>

        {relatedPosts.length > 0 && (
          <section className='blog-related [margin-top:100px] [padding-top:65px] [border-top:1px_solid_#e8ded1] [&_h2]:[margin-top:10px] [&_h2]:[color:#38172a] max-[760px]:[margin-top:65px] max-[760px]:[padding-top:45px]'>
            <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>{t("Keep Reading")}</span>
            <h2 className='heading-lg [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>{t("Related Articles")}</h2>

            <div className='blog-related-grid [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:22px] [margin-top:30px] max-[760px]:[grid-template-columns:1fr]'>
              {relatedPosts.map((related) => (
                <Link
                  href={`/blog/${related.slug}`}
                  key={related.slug}
                  className='blog-related-card [display:block] [padding:25px] [background:#fff] [border:1px_solid_#eee5da] [border-radius:10px] [text-decoration:none] [transition:0.25s_ease] [&:hover]:[transform:translateY(-4px)] [&:hover]:[border-color:#c7a879] [&_>_span:first-child]:[color:#a67c3f] [&_>_span:first-child]:[font-size:0.75rem] [&_>_span:first-child]:[font-weight:700] [&_>_span:first-child]:[letter-spacing:0.08em] [&_>_span:first-child]:[text-transform:uppercase] [&_h3]:[margin:12px_0] [&_h3]:[color:#38172a] [&_h3]:[font-family:Georgia,_"Times New Roman",_serif] [&_h3]:[font-size:1.3rem] [&_h3]:[font-weight:500] [&_h3]:[line-height:1.4] [&_p]:[color:#796f68] [&_p]:[font-size:0.88rem] [&_p]:[line-height:1.8]'
                >
                  <span>{t(related.category)}</span>
                  <h3>{t(related.title)}</h3>
                  <p>{t(related.excerpt)}</p>
                  <span className='blog-read-link [display:inline-flex] [align-items:center] [gap:8px] [margin-top:18px] [color:#8e6334] [font-size:0.9rem] [font-weight:700] [text-decoration:none] [&:hover]:[color:#51213a] [.blog-related-card_&]:[margin-top:12px]'>
                    {t("Read Article")} <ArrowUpRightIcon />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={16} />;
}
