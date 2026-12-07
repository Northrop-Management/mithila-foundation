
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Search,
  BookOpen,
} from "lucide-react";
import {
  blogCategories,
  blogPosts,
} from "@/data/blog";
import { useLanguage } from "@/lib/i18n";

export default function BlogPage() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = blogPosts.filter(
    (post) => post.slug !== featuredPost?.slug
  );

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return regularPosts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" ||
        post.category === activeCategory;

      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        t(post.title).toLowerCase().includes(query) ||
        t(post.excerpt).toLowerCase().includes(query) ||
        t(post.category).toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, regularPosts, t]);

  return (
    <div className='blog-page [background:var(--color-ivory,_#faf7f0)]'>
      <section className='blog-hero [position:relative] [overflow:hidden] [padding:88px_0] [color:#fff] [background:radial-gradient(_circle_at_85%_20%,_rgba(190,_151,_87,_0.2),_transparent_32%_),_linear-gradient(120deg,_#351426,_#51213a)] [&::after]:[content:""] [&::after]:[position:absolute] [&::after]:[right:-100px] [&::after]:[bottom:-220px] [&::after]:[width:500px] [&::after]:[height:500px] [&::after]:[border:1px_solid_rgba(255,_255,_255,_0.12)] [&::after]:[border-radius:50%] [&::after]:[box-shadow:0_0_0_35px_rgba(255,_255,_255,_0.025),_0_0_0_70px_rgba(255,_255,_255,_0.025)] [&::after]:[pointer-events:none] [&_h1]:[margin:20px_0] [&_h1]:[color:#fff] [&_h1]:[font-family:Georgia,_"Times New Roman",_serif] [&_h1]:[font-size:clamp(3rem,_6vw,_5rem)] [&_h1]:[font-weight:500] [&_h1]:[line-height:1.05] [&_h1_span]:[color:#d7b778] [&_p]:[max-width:650px] [&_p]:[color:rgba(255,_255,_255,_0.82)] [&_p]:[font-size:1.05rem] [&_p]:[line-height:1.85] max-[760px]:[padding:65px_0]'>
        <div className='container blog-hero-inner [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [position:relative] [z-index:1] [display:grid] [grid-template-columns:1.05fr_0.95fr] [align-items:center] [gap:clamp(32px,_6vw,_80px)] max-[760px]:[grid-template-columns:1fr]'>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className='blog-hero-label [display:inline-flex] [align-items:center] [gap:9px] [border:1px_solid_rgba(255,_255,_255,_0.24)] [border-radius:999px] [background:rgba(255,_255,_255,_0.1)] [padding:8px_13px] [color:#fff0c9] [font-size:0.72rem] [font-weight:700] [letter-spacing:0.14em] [text-transform:uppercase]'>
              <BookOpen size={15} />
              {t("Stories, Ideas & Perspectives")}
            </span>

            <h1 className='heading-xl [font-family:var(--font-heading)] [font-size:clamp(42px,_6vw,_76px)] [font-weight:600] [line-height:1.08] [letter-spacing:-1.5px] max-[768px]:[letter-spacing:-0.5px]'>
              {t("Blog")} <span>&</span> {t("News")}
            </h1>

            <p>
              {t("Explore perspectives on social welfare, education, healthcare, women's welfare and the cultural heritage of Mithila.")}
            </p>

            <div className='blog-hero-meta [display:flex] [flex-wrap:wrap] [gap:25px] [margin-top:30px] [&_span]:[display:inline-flex] [&_span]:[align-items:center] [&_span]:[gap:9px] [&_span]:[color:#e8d9c0] [&_span]:[font-size:0.9rem] max-[520px]:[flex-direction:column] max-[520px]:[gap:12px]'>
              <span>
                <BookOpen size={16} />
                {t("Knowledge & awareness")}
              </span>
              <span>
                <CalendarDays size={16} />
                {t("Foundation perspectives")}
              </span>
            </div>
          </motion.div>

          <div className='blog-hero-visual [position:relative] [min-height:400px] [overflow:hidden] [border:1px_solid_rgba(255,_255,_255,_0.18)] [border-radius:18px] [box-shadow:0_24px_65px_rgba(17,_8,_18,_0.3)] max-[760px]:[min-height:300px] max-[480px]:[min-height:250px]'>
            <Image
              src="/images/homepage/herosection/HeroSection3.jpg"
              alt={t("Community members gathered outdoors for a discussion")}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 45vw"
              className="[object-fit:cover]"
            />
            <div
              aria-hidden="true"
              className='[position:absolute] [inset:0] [background:linear-gradient(_to_top,_rgba(35,_15,_31,_0.82),_transparent_58%_)]'
            />
            <div className='[position:absolute] [right:20px] [bottom:20px] [left:20px] [&_span]:[display:block] [&_span]:[color:#f3d9a5] [&_span]:[font-size:0.72rem] [&_span]:[font-weight:700] [&_span]:[letter-spacing:0.14em] [&_span]:[text-transform:uppercase] [&_strong]:[display:block] [&_strong]:[margin-top:5px] [&_strong]:[color:#fff] [&_strong]:[font-family:Georgia,_serif] [&_strong]:[font-size:1.45rem]'>
              <span>{t("Community perspectives")}</span>
              <strong>{t("Ideas for a stronger tomorrow")}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className='section blog-content-section [padding-block:100px] max-[768px]:[padding-block:65px] [padding-top:85px] [padding-bottom:95px] max-[760px]:[padding-top:55px] max-[760px]:[padding-bottom:65px]'>
        <div className='container [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column]'>
          {featuredPost && (
            <div className='blog-featured [display:grid] [grid-template-columns:1.1fr_0.9fr] [overflow:hidden] [margin-bottom:76px] [background:#fff] [border:1px_solid_#eee6d9] [border-radius:16px] [box-shadow:0_18px_50px_rgba(48,_27,_35,_0.08)] max-[760px]:[grid-template-columns:1fr] max-[760px]:[margin-bottom:58px]'>
              <div className='blog-featured-image [position:relative] [min-height:420px] [&_img]:[object-fit:cover] [&_img]:[transition:transform_0.6s_ease] [.blog-featured:hover_&_img]:[transform:scale(1.04)] max-[760px]:[min-height:280px]'>
                <Image
                  src={featuredPost.image}
                  alt={t(featuredPost.title)}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
                <span className='blog-featured-tag [position:absolute] [top:22px] [left:22px] [z-index:1] [padding:9px_15px] [color:#fff] [background:#51213a] [border-radius:30px] [font-size:0.78rem] [letter-spacing:0.04em]'>
                  {t("Featured Article")}
                </span>
              </div>

              <div className='blog-featured-content [display:flex] [flex-direction:column] [align-items:flex-start] [justify-content:center] [padding:48px] [&_h2]:[margin:17px_0] [&_h2]:[color:#38172a] [&_h2]:[font-family:Georgia,_"Times New Roman",_serif] [&_h2]:[font-size:clamp(1.8rem,_3vw,_2.5rem)] [&_h2]:[font-weight:500] [&_h2]:[line-height:1.25] [&_>_p]:[color:#746c68] [&_>_p]:[line-height:1.85] max-[1000px]:[padding:32px] max-[760px]:[padding:28px]'>
                <span className='blog-category [display:inline-block] [color:#a67c3f] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.12em] [text-transform:uppercase]'>
                  {t(featuredPost.category)}
                </span>

                <h2>{t(featuredPost.title)}</h2>

                <p>{t(featuredPost.excerpt)}</p>

                <div className='blog-post-meta [display:flex] [flex-wrap:wrap] [gap:20px] [margin:22px_0_28px] [color:#827872] [font-size:0.83rem] [&_span]:[display:inline-flex] [&_span]:[align-items:center] [&_span]:[gap:7px] [.blog-article-heading_&]:[justify-content:center]'>
                  <span>{t(featuredPost.author)}</span>
                  <span>
                    <Clock3 size={15} />
                    {t(featuredPost.readTime)}
                  </span>
                </div>

                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className='btn btn-primary [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [background:var(--primary)] [color:white] [&:hover]:[background:var(--primary-dark)] [&:hover]:[transform:translateY(-2px)]'
                >
                  {t("Read Article")} <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          )}

          <div className='blog-toolbar [display:flex] [align-items:flex-end] [justify-content:space-between] [gap:25px] [margin-bottom:32px] [&_h2]:[margin-top:10px] [&_h2]:[color:#38172a] max-[760px]:[align-items:stretch] max-[760px]:[flex-direction:column]'>
            <div>
              <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>{t("Explore Our Articles")}</span>
              <h2 className='heading-lg [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>{t("Latest from the Blog")}</h2>
            </div>

            <div className='blog-search [display:flex] [align-items:center] [gap:10px] [width:min(100%,_310px)] [padding:12px_16px] [background:#fff] [border:1px_solid_#e9dfd1] [border-radius:8px] [color:#8b796f] [&:focus-within]:[border-color:#a67c3f] [&:focus-within]:[box-shadow:0_0_0_3px_rgba(166,_124,_63,_0.1)] [&_input]:[width:100%] [&_input]:[min-width:0] [&_input]:[border:0] [&_input]:[outline:0] [&_input]:[background:transparent] [&_input]:[color:#38172a] [&_input]:[font:inherit] [&_input::placeholder]:[color:#a69a91] max-[760px]:[width:100%]'>
              <Search size={18} />
              <input
                type="search"
                placeholder={t("Search articles...")}
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                aria-label={t("Search articles")}
              />
            </div>
          </div>

          <div className='blog-filters [display:flex] [flex-wrap:wrap] [gap:10px] [margin-bottom:35px]' aria-label={t("Article categories")}>
            {blogCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category
                    ? "blog-filter active [padding:10px_17px] [color:#65534d] [background:#fff] [border:1px_solid_#e8ded1] [border-radius:30px] [cursor:pointer] [font:inherit] [font-size:0.85rem] [transition:0.25s_ease] [&:hover]:[color:#fff] [&:hover]:[background:#51213a] [&:hover]:[border-color:#51213a] [.gallery-filter&]:[background:#4a2d43] [.gallery-filter&]:[color:#fff] [.gallery-filter&]:[border-color:#4a2d43] [.blog-filter&]:[color:#fff] [.blog-filter&]:[background:#51213a] [.blog-filter&]:[border-color:#51213a]"
                    : "blog-filter [padding:10px_17px] [color:#65534d] [background:#fff] [border:1px_solid_#e8ded1] [border-radius:30px] [cursor:pointer] [font:inherit] [font-size:0.85rem] [transition:0.25s_ease] [&:hover]:[color:#fff] [&:hover]:[background:#51213a] [&:hover]:[border-color:#51213a]"
                }
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {t(category)}
              </button>
            ))}
          </div>

          {filteredPosts.length > 0 ? (
            <div className='blog-grid [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:28px] max-[1000px]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] max-[760px]:[gap:20px] max-[520px]:[grid-template-columns:1fr]'>
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.slug}
                  className='blog-card [overflow:hidden] [background:#fff] [border:1px_solid_#eee6dc] [border-radius:12px] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] [&:hover]:[transform:translateY(-6px)] [&:hover]:[box-shadow:0_18px_40px_rgba(48,_27,_35,_0.09)]'
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.08,
                  }}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className='blog-card-image [&_img]:[object-fit:cover] [&_img]:[transition:transform_0.6s_ease] [.blog-card:hover_&_img]:[transform:scale(1.04)] [position:relative] [display:block] [height:235px] [overflow:hidden] max-[760px]:[height:200px] max-[520px]:[height:230px]'
                    aria-label={`${t("Read")} ${t(post.title)}`}
                  >
                    <Image
                      src={post.image}
                      alt={t(post.title)}
                      fill
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    />
                    <span className='blog-card-category [position:absolute] [bottom:15px] [left:15px] [padding:7px_12px] [color:#fff] [background:rgba(64,_26,_45,_0.92)] [border-radius:30px] [font-size:0.72rem]'>
                      {t(post.category)}
                    </span>
                  </Link>

                  <div className='blog-card-content [padding:24px] [&_h3]:[margin-bottom:12px] [&_h3]:[color:#38172a] [&_h3]:[font-family:Georgia,_"Times New Roman",_serif] [&_h3]:[font-size:1.3rem] [&_h3]:[font-weight:500] [&_h3]:[line-height:1.4] [&_h3_a]:[color:inherit] [&_h3_a]:[text-decoration:none] [&_h3_a:hover]:[color:#a67c3f] [&_>_p]:[min-height:78px] [&_>_p]:[color:#796f68] [&_>_p]:[font-size:0.9rem] [&_>_p]:[line-height:1.8] max-[760px]:[padding:19px]'>
                    <div className='blog-card-meta [display:flex] [align-items:center] [gap:8px] [margin-bottom:13px] [color:#988a7f] [font-size:0.8rem] [&_span]:[display:inline-flex] [&_span]:[align-items:center] [&_span]:[gap:7px]'>
                      <span>
                        <Clock3 size={14} />
                        {t(post.readTime)}
                      </span>
                    </div>

                    <h3>
                      <Link href={`/blog/${post.slug}`}>
                        {t(post.title)}
                      </Link>
                    </h3>

                    <p>{t(post.excerpt)}</p>

                    <Link
                      href={`/blog/${post.slug}`}
                      className='blog-read-link [display:inline-flex] [align-items:center] [gap:8px] [margin-top:18px] [color:#8e6334] [font-size:0.9rem] [font-weight:700] [text-decoration:none] [&:hover]:[color:#51213a] [.blog-related-card_&]:[margin-top:12px]'
                    >
                      {t("Read More")} <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className='blog-empty [padding:65px_20px] [text-align:center] [background:#fff] [border:1px_solid_#eee6dc] [border-radius:12px] [&_>_svg]:[color:#a67c3f] [&_h3]:[margin:16px_0_8px] [&_h3]:[color:#38172a] [&_p]:[margin-bottom:22px] [&_p]:[color:#796f68]'>
              <Search size={30} />
              <h3>{t("No articles found")}</h3>
              <p>
                {t("Try another search term or select a different category.")}
              </p>
              <button
                className='btn btn-outline [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [border-color:var(--primary)] [color:var(--primary)] [background:transparent] [&:hover]:[background:var(--primary)] [&:hover]:[color:white]'
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
              >
                {t("Clear Filters")}
              </button>
            </div>
          )}
        </div>
      </section>

      <section className='blog-subscribe-section [padding:70px_0] [color:#fff] [background:#401b30]'>
        <div className='container blog-subscribe-inner [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [display:flex] [align-items:center] [justify-content:space-between] [gap:35px] [&_h2]:[max-width:650px] [&_h2]:[margin:12px_0] [&_h2]:[color:#fff] [&_p]:[color:rgba(255,_255,_255,_0.72)] max-[760px]:[align-items:flex-start] max-[760px]:[flex-direction:column]'>
          <div>
            <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>{t("Stay Connected")}</span>
            <h2 className='heading-lg [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>
              {t("Stories that inspire positive change.")}
            </h2>
            <p>
              {t("Visit our website for future articles and verified foundation updates.")}
            </p>
          </div>

          <Link href="/contact" className='btn btn-primary [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [background:var(--primary)] [color:white] [&:hover]:[background:var(--primary-dark)] [&:hover]:[transform:translateY(-2px)]'>
            {t("Contact the Foundation")} <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
