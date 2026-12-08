
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Images,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import {
  galleryCategories,
  galleryImages,
  type GalleryCategory,
  type GalleryImage,
} from "@/data/gallery";

export default function GalleryPage() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>("All");

  const [selectedImage, setSelectedImage] =
    useState<GalleryImage | null>(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter(
          (image) => image.category === activeCategory
        );

  const selectedIndex = selectedImage
    ? filteredImages.findIndex(
        (image) => image.id === selectedImage.id
      )
    : -1;

  function showPrevious() {
    if (selectedIndex < 0 || filteredImages.length === 0) return;

    const previousIndex =
      (selectedIndex - 1 + filteredImages.length) %
      filteredImages.length;

    setSelectedImage(filteredImages[previousIndex]);
  }

  function showNext() {
    if (selectedIndex < 0 || filteredImages.length === 0) return;

    const nextIndex = (selectedIndex + 1) % filteredImages.length;
    setSelectedImage(filteredImages[nextIndex]);
  }

  return (
    <div className="gallery-page">
      <section className='gallery-hero [overflow:hidden] [padding:82px_0] [background:linear-gradient(120deg,_#f8f2e8_0%,_#f4e9d8_100%)] max-[768px]:[padding:56px_0] [&_h1]:[color:#402039] [&_h1]:[font-family:Georgia,_serif] [&_h1]:[font-size:clamp(3rem,_5.5vw,_5rem)] [&_h1]:[line-height:1.04] [&_h1]:[margin:20px_0] [&_h1_span]:[display:block] [&_h1_span]:[color:#a77b38] max-[480px]:[&_h1]:[font-size:2.6rem]'>
        <div className='container gallery-hero-content [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [display:grid] [grid-template-columns:1.05fr_0.95fr] [align-items:center] [gap:clamp(32px,_6vw,_84px)] max-[768px]:[grid-template-columns:1fr]'>
          <div className="gallery-hero-copy">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className='section-label gallery-hero-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f] [color:#a77b38]'>
              {t("Our Gallery")}
            </span>

            <h1>
              {t("Stories, Culture")}
              <span> {t("& Community")}</span>
            </h1>

            <p>
              {t("A visual space celebrating community, learning, well-being and the cultural roots that inspire our foundation.")}
            </p>

            <a href="#gallery-collection" className='btn btn-primary [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [background:var(--primary)] [color:white] [&:hover]:[background:var(--primary-dark)] [&:hover]:[transform:translateY(-2px)]'>
              {t("Explore Gallery")} <ArrowRight size={18} />
            </a>
          </motion.div>

          <div className='gallery-hero-decoration [display:flex] [align-items:center] [gap:24px] [margin-top:55px] [color:#806b72] [font-family:Georgia,_serif] [font-style:italic] max-[480px]:[gap:12px] max-[480px]:[flex-wrap:wrap] max-[480px]:[font-size:0.8rem]'>
            <div className='gallery-decoration-circle [width:68px] [height:68px] [border:1px_solid_#b99762] [color:#a77b38] [border-radius:50%] [display:flex] [align-items:center] [justify-content:center] max-[480px]:[width:50px] max-[480px]:[height:50px]'>
              <Images size={58} strokeWidth={1.2} />
            </div>
            <span>{t("Culture")}</span>
            <span>{t("Community")}</span>
            <span>{t("Connection")}</span>
          </div>
          </div>

          <div className='gallery-hero-image [position:relative] [min-height:470px] [overflow:hidden] [border-radius:18px] [box-shadow:0_24px_65px_rgba(54,_28,_42,_0.2)] max-[768px]:[min-height:360px] max-[480px]:[min-height:290px]'>
            <Image
              src="/images/homepage/mithilla/4.jpg"
              alt={t("Mithila folk art depicting a community beneath a tree")}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 45vw"
              className="[object-fit:cover]"
            />
            <div
              aria-hidden="true"
              className='[position:absolute] [inset:0] [background:linear-gradient(_to_top,_rgba(44,_22,_39,_0.75),_transparent_55%_)]'
            />
            <span className='[position:absolute] [right:18px] [bottom:18px] [left:18px] [display:flex] [align-items:center] [gap:10px] [color:#fff] [font-family:Georgia,_serif] [font-size:1.15rem] [&_svg]:[color:#f1ce8e]'>
              <Images size={19} />
              {t("Art, culture and community")}
            </span>
          </div>
        </div>
      </section>

      <section className='gallery-notice-section [background:#fff] [padding:18px_0]'>
        <div className='container [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column]'>
          <div className='gallery-placeholder-notice [display:flex] [align-items:center] [gap:12px] [background:#f8f2e8] [border:1px_solid_#eadfcf] [border-radius:8px] [padding:13px_18px] [&_strong]:[display:block] [&_strong]:[color:#4a3044] [&_strong]:[margin-bottom:3px] [&_p]:[color:#756970] [&_p]:[font-size:0.84rem] [&_p]:[line-height:1.55] max-[480px]:[align-items:flex-start] max-[480px]:[padding:13px]'>
            <span className='gallery-notice-icon [color:#916a36] [flex-shrink:0]'>
              <Images size={21} />
            </span>
            <div>
              <strong>{t("About these photographs")}</strong>
              <p>
                {t("Images are illustrative and may not depict a specific completed foundation programme.")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className='section gallery-collection-section [padding-block:100px] max-[768px]:[padding-block:65px] [background:#faf7f2]'
        id="gallery-collection"
      >
        <div className='container [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column]'>
          <div className='gallery-section-heading [display:flex] [align-items:flex-end] [justify-content:space-between] [gap:20px] [margin-bottom:35px] [&_h2]:[margin:12px_0] [&_p]:[line-height:1.7] max-[768px]:[flex-direction:column] max-[768px]:[align-items:flex-start]'>
            <div>
              <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>{t("Visual Collection")}</span>
              <h2 className='heading-lg [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>{t("Explore Our Gallery")}</h2>
              <p className='text-muted [color:var(--text-secondary)]'>
                {t("Browse photographs by theme and category.")}
              </p>
            </div>

            <span className='gallery-count [color:#8c6636] [font-size:0.85rem] [font-weight:600] [white-space:nowrap]'>
              {filteredImages.length} {t("Images")}
            </span>
          </div>

          <div className='gallery-filters [display:flex] [align-items:center] [gap:11px] [flex-wrap:wrap] [margin-bottom:35px] max-[480px]:[gap:8px]' aria-label={t("Gallery categories")}>
            {galleryCategories.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`gallery-filter [padding:10px_19px] [border:1px_solid_#e4d9ca] [background:#fff] [color:#6f5d66] [border-radius:30px] [font-size:0.85rem] [cursor:pointer] [transition:all_0.2s_ease] [&:hover]:[background:#4a2d43] [&:hover]:[color:#fff] [&:hover]:[border-color:#4a2d43] max-[480px]:[padding:8px_13px] max-[480px]:[font-size:0.78rem] ${
                  activeCategory === category ? "active [.gallery-filter&]:[background:#4a2d43] [.gallery-filter&]:[color:#fff] [.gallery-filter&]:[border-color:#4a2d43] [.blog-filter&]:[color:#fff] [.blog-filter&]:[background:#51213a] [.blog-filter&]:[border-color:#51213a]" : ""
                }`}
                aria-pressed={activeCategory === category}
              >
                {t(category)}
              </button>
            ))}
          </div>

          <motion.div layout className='gallery-grid [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [grid-auto-rows:260px] [grid-auto-flow:dense] [gap:20px] max-[1000px]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] max-[768px]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] max-[768px]:[grid-auto-rows:210px] max-[768px]:[gap:12px] max-[480px]:[grid-auto-rows:180px]'>
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.button
                  type="button"
                  layout
                  key={image.id}
                  className={`gallery-card [border:0] [padding:0] [cursor:pointer] [background:transparent] [text-align:left] [overflow:hidden] [border-radius:5px] gallery-card-${(index % 6) + 1} ${
                    index % 6 === 0 || index % 6 === 4
                      ? "row-span-2 max-[768px]:row-span-1"
                      : ""
                  }`}
                  onClick={() => setSelectedImage(image)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  aria-label={`${t("View")} ${t(image.title)}`}
                >
                  <div className='gallery-card-image [position:relative] [width:100%] [height:100%] [min-height:240px] max-[480px]:[min-height:0] [overflow:hidden] [&_img]:[object-fit:cover] [&_img]:[transition:transform_0.55s_ease] [.gallery-card:hover_&_img]:[transform:scale(1.07)]'>
                    <Image
                      src={image.image}
                      alt={t(image.title)}
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                    />
                    <span className='gallery-card-overlay [position:absolute] [inset:0] [padding:25px] [display:flex] [flex-direction:column] [justify-content:flex-end] [background:linear-gradient(_to_top,_rgba(42,_24,_39,_0.88),_rgba(42,_24,_39,_0.03)_75%_)] [color:#fff] [opacity:0] [transition:opacity_0.3s_ease] [.gallery-card:hover_&]:[opacity:1] [.gallery-card:focus-visible_&]:[opacity:1] [&_strong]:[font-family:Georgia,_serif] [&_strong]:[font-size:1.3rem] max-[768px]:[opacity:1] max-[768px]:[padding:13px] max-[768px]:[&_strong]:[font-size:0.95rem]'>
                      <span className='gallery-card-category [color:#e8c58b] [font-size:0.7rem] [text-transform:uppercase] [letter-spacing:1.5px] [margin-bottom:8px]'>
                        {t(image.category)}
                      </span>
                      <strong>{t(image.title)}</strong>
                      <span className='gallery-view-label [display:flex] [align-items:center] [gap:8px] [font-size:0.8rem] [margin-top:13px] max-[768px]:[display:none]'>
                        {t("View Image")} <ArrowRight size={16} />
                      </span>
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredImages.length === 0 && (
            <div className='gallery-empty [padding:50px_20px] [text-align:center] [color:#756970]'>
              {t("No images are available in this category.")}
            </div>
          )}
        </div>
      </section>

      <section className='gallery-heritage-banner [background:#4a2d43] [padding:70px_0] [&_h2]:[color:#fff] [&_h2]:[font-family:Georgia,_serif] [&_h2]:[font-size:clamp(2rem,_3.5vw,_3rem)] [&_h2]:[margin:12px_0] [&_p]:[color:#e1d4dd] [&_p]:[line-height:1.8] [&_p]:[max-width:650px]'>
        <div className='container gallery-heritage-banner-inner [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [display:flex] [align-items:center] [justify-content:space-between] [gap:35px] max-[768px]:[flex-direction:column] max-[768px]:[align-items:flex-start]'>
          <div>
            <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>{t("Our Cultural Roots")}</span>
            <h2>{t("Discover the Beauty of Mithila Heritage")}</h2>
            <p>
              {t("Explore the artistic traditions, cultural expressions and heritage of the Mithila region.")}
            </p>
          </div>

          <Link href="/mithila-heritage" className='btn btn-primary [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [background:var(--primary)] [color:white] [&:hover]:[background:var(--primary-dark)] [&:hover]:[transform:translateY(-2px)]'>
            {t("Discover Mithila")} <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className='gallery-lightbox [position:fixed] [inset:0] [z-index:9999] [background:rgba(22,_15,_22,_0.96)] [display:flex] [align-items:center] [justify-content:center] [padding:60px_90px] max-[768px]:[padding:65px_15px_30px]'
            role="dialog"
            aria-modal="true"
            aria-label={t(selectedImage.title)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              type="button"
              className='lightbox-close [position:absolute] [z-index:2] [width:48px] [height:48px] [border:1px_solid_rgba(255,_255,_255,_0.3)] [background:rgba(255,_255,_255,_0.1)] [color:#fff] [display:flex] [align-items:center] [justify-content:center] [border-radius:50%] [cursor:pointer] [transition:background_0.2s_ease] [&:hover]:[background:#a77b38] [top:25px] [right:30px] max-[768px]:[top:12px] max-[768px]:[right:12px]'
              onClick={() => setSelectedImage(null)}
              aria-label={t("Close image viewer")}
            >
              <X size={25} />
            </button>

            <button
              type="button"
              className='lightbox-navigation lightbox-previous [position:absolute] [z-index:2] [width:48px] [height:48px] [border:1px_solid_rgba(255,_255,_255,_0.3)] [background:rgba(255,_255,_255,_0.1)] [color:#fff] [display:flex] [align-items:center] [justify-content:center] [border-radius:50%] [cursor:pointer] [transition:background_0.2s_ease] [&:hover]:[background:#a77b38] [top:50%] [transform:translateY(-50%)] max-[768px]:[width:40px] max-[768px]:[height:40px] [left:25px] max-[768px]:[left:10px]'
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label={t("Previous image")}
            >
              <ChevronLeft size={30} />
            </button>

            <div
              className='lightbox-content [width:min(900px,_100%)] [max-height:100%] [display:flex] [flex-direction:column] [align-items:center]'
              onClick={(event) => event.stopPropagation()}
            >
              <div className='lightbox-image [width:100%] [height:min(65vh,_620px)] [position:relative] [overflow:hidden] [border-radius:5px] [&_img]:[object-fit:contain] max-[768px]:[height:50vh]'>
                <Image
                  src={selectedImage.image}
                  alt={t(selectedImage.title)}
                  fill
                  sizes="90vw"
                  priority
                />
              </div>

              <div className='lightbox-caption [text-align:center] [padding-top:20px] [color:#fff] [&_>_span]:[color:#e1bd7d] [&_>_span]:[font-size:0.75rem] [&_>_span]:[text-transform:uppercase] [&_>_span]:[letter-spacing:1.5px] [&_h3]:[font-family:Georgia,_serif] [&_h3]:[font-size:1.5rem] [&_h3]:[margin:7px_0] [&_p]:[color:#d4c8d1] [&_p]:[font-size:0.9rem] [&_p]:[line-height:1.6]'>
                <span>{t(selectedImage.category)}</span>
                <h3>{t(selectedImage.title)}</h3>
                <p>{t(selectedImage.description)}</p>
              </div>
            </div>

            <button
              type="button"
              className='lightbox-navigation lightbox-next [position:absolute] [z-index:2] [width:48px] [height:48px] [border:1px_solid_rgba(255,_255,_255,_0.3)] [background:rgba(255,_255,_255,_0.1)] [color:#fff] [display:flex] [align-items:center] [justify-content:center] [border-radius:50%] [cursor:pointer] [transition:background_0.2s_ease] [&:hover]:[background:#a77b38] [top:50%] [transform:translateY(-50%)] max-[768px]:[width:40px] max-[768px]:[height:40px] [right:25px] max-[768px]:[right:10px]'
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label={t("Next image")}
            >
              <ChevronRight size={30} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
