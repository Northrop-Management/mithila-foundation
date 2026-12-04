
// // "use client";

// // import Image from "next/image";
// // import Link from "next/link";
// // import { motion } from "framer-motion";
// // import {
// //   ArrowRight,
// //   Heart,
// //   HeartHandshake,
// //   BookOpen,
// //   Stethoscope,
// //   Users,
// //   HandHeart,
// //   Leaf,
// //   Sparkles,
// //   Target,
// //   Eye,
// //   Landmark,
// // } from "lucide-react";

// // const focusAreas = [
// //   {
// //     number: "01",
// //     title: "Healthcare",
// //     description:
// //       "Encouraging healthcare awareness and working towards better access to essential health support.",
// //     icon: Stethoscope,
// //   },
// //   {
// //     number: "02",
// //     title: "Education",
// //     description:
// //       "Supporting educational opportunities, learning resources and the development of young minds.",
// //     icon: BookOpen,
// //   },
// //   {
// //     number: "03",
// //     title: "Child Welfare",
// //     description:
// //       "Promoting the care, safety, development and well-being of children in our communities.",
// //     icon: Heart,
// //   },
// //   {
// //     number: "04",
// //     title: "Women's Welfare",
// //     description:
// //       "Supporting women's well-being, participation, opportunities and empowerment.",
// //     icon: Users,
// //   },
// //   {
// //     number: "05",
// //     title: "Social Services",
// //     description:
// //       "Encouraging inclusive community support and initiatives that address social needs.",
// //     icon: HandHeart,
// //   },
// // ];

// // const initiatives = [
// //   {
// //     category: "HEALTHCARE",
// //     title: "Health Awareness & Community Support",
// //     description:
// //       "An area of planned work focused on health awareness and connecting communities with relevant support.",
// //     image:
// //       "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=85",
// //   },
// //   {
// //     category: "EDUCATION",
// //     title: "Learning & Educational Development",
// //     description:
// //       "An area of planned work focused on learning opportunities and educational development.",
// //     image:
// //       "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&q=85",
// //   },
// //   {
// //     category: "COMMUNITY",
// //     title: "Women's & Child Welfare",
// //     description:
// //       "An area of planned work focused on well-being, participation and community support.",
// //     image:
// //       "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900&q=85",
// //   },
// // ];

// // const fadeUp = {
// //   hidden: { opacity: 0, y: 28 },
// //   visible: { opacity: 1, y: 0 },
// // };

// // export default function HomePage() {
// //   return (
// //     <div className='homepage [overflow:hidden]'>

// //       {/* HERO SECTION */}
// //       <section className='hero-section [position:relative] [padding:85px_0_105px] [background:linear-gradient(110deg,_#faf7f0_0%,_#f4ecdf_100%)] max-[768px]:[padding:55px_0_75px]'>
// //         <div className='hero-decoration hero-decoration-one [position:absolute] [pointer-events:none] [border:1px_solid_rgba(196,_154,_80,_0.2)] [border-radius:50%] [width:250px] [height:250px] [top:-130px] [left:-120px]' />
// //         <div className='hero-decoration hero-decoration-two [position:absolute] [pointer-events:none] [border:1px_solid_rgba(196,_154,_80,_0.2)] [border-radius:50%] [width:180px] [height:180px] [bottom:20px] [right:-90px]' />

// //         <div className='container hero-container [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [position:relative] [z-index:2] [display:grid] [grid-template-columns:1fr_0.95fr] [align-items:center] [gap:65px] max-[1000px]:[gap:35px] max-[768px]:[grid-template-columns:1fr] max-[768px]:[gap:45px]'>
// //           <motion.div
// //             className='hero-content [max-width:650px] max-[768px]:[max-width:100%]'
// //             initial="hidden"
// //             animate="visible"
// //             variants={{
// //               hidden: {},
// //               visible: {
// //                 transition: { staggerChildren: 0.15 },
// //               },
// //             }}
// //           >
// //             <motion.span
// //               className='section-label hero-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f] [margin-bottom:25px]'
// //               variants={fadeUp}
// //             >
// //               A journey of care, dignity and service
// //             </motion.span>

// //             <motion.h1
// //               className='hero-title [max-width:650px] [color:var(--primary-dark)] [font-family:var(--font-heading)] [font-size:clamp(48px,_6vw,_79px)] [font-weight:600] [line-height:1.04] [letter-spacing:-1.5px] [&_span]:[display:block] [&_span]:[color:#986b45] max-[768px]:[font-size:clamp(45px,_10vw,_65px)]'
// //               variants={fadeUp}
// //             >
// //               Together, We Can
// //               <span> Make a Difference.</span>
// //             </motion.h1>

// //             <motion.p
// //               className='hero-description [max-width:550px] [margin-top:27px] [color:var(--text-secondary)] [font-size:15px] [line-height:1.9]'
// //               variants={fadeUp}
// //             >
// //               Aman Mithila Seva Foundation is committed to
// //               supporting communities through healthcare,
// //               education, child welfare, women's welfare and
// //               social development.
// //             </motion.p>

// //             <motion.div
// //               className='hero-actions [display:flex] [flex-wrap:wrap] [gap:14px] [margin-top:32px] max-[520px]:[align-items:stretch] max-[520px]:[flex-direction:column]'
// //               variants={fadeUp}
// //             >
// //               <Link href="/about" className='btn btn-primary [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [background:var(--primary)] [color:white] [&:hover]:[background:var(--primary-dark)] [&:hover]:[transform:translateY(-2px)]'>
// //                 Discover Our Foundation
// //                 <ArrowRight size={17} />
// //               </Link>

// //               <Link href="/get-involved" className='btn btn-outline [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [border-color:var(--primary)] [color:var(--primary)] [background:transparent] [&:hover]:[background:var(--primary)] [&:hover]:[color:white]'>
// //                 Get Involved
// //               </Link>
// //             </motion.div>

// //             <motion.div
// //               className='hero-note [display:flex] [align-items:center] [gap:12px] [margin-top:35px] [color:var(--text-secondary)] [font-size:12px]'
// //               variants={fadeUp}
// //             >
// //               <span className='hero-note-icon [width:34px] [height:34px] [display:grid] [place-items:center] [border:1px_solid_var(--accent)] [border-radius:50%] [color:var(--primary)]'>
// //                 <Heart size={17} />
// //               </span>
// //               <span>
// //                 Rooted in Mithila. Working towards a better India.
// //               </span>
// //             </motion.div>
// //           </motion.div>

// //           <motion.div
// //             className='hero-visual [position:relative] [padding:15px_15px_35px_35px] max-[768px]:[max-width:560px] max-[768px]:[margin-inline:auto] max-[520px]:[padding-left:10px]'
// //             initial={{ opacity: 0, scale: 0.94 }}
// //             animate={{ opacity: 1, scale: 1 }}
// //             transition={{ duration: 0.9 }}
// //           >
// //             <div className='hero-image-frame [position:relative] [width:100%] [min-height:460px] [aspect-ratio:4_/_4.5] [overflow:hidden] [border-radius:48%_48%_5px_5px] [border:8px_solid_rgba(255,_255,_255,_0.75)] [box-shadow:0_20px_55px_rgba(53,_22,_41,_0.14)] max-[768px]:[min-height:350px] max-[520px]:[min-height:300px]'>
// //               <Image
// //                 src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=1200&q=90"
// //                 alt="Community members working together"
// //                 fill
// //                 priority
// //                 sizes="(max-width: 900px) 100vw, 50vw"
// //                 className='hero-image [object-fit:cover]'
// //               />
// //             </div>

// //             <div className='hero-image-caption [position:absolute] [bottom:4px] [left:0] [display:flex] [align-items:center] [gap:10px] [max-width:300px] [padding:17px_20px] [background:white] [color:var(--primary)] [font-size:12px] [font-weight:600] [box-shadow:0_10px_30px_rgba(53,_22,_41,_0.1)]'>
// //               <Sparkles size={17} />
// //               <span>Care that brings communities together</span>
// //             </div>

// //             <div className='hero-image-decoration [position:absolute] [top:-5px] [right:-5px] [width:70px] [height:70px] [display:grid] [place-items:center] [border:1px_solid_var(--accent)] [border-radius:50%] [background:var(--background)] [color:var(--primary)] [font-family:var(--font-heading)] [font-size:39px]'>
// //               अ
// //             </div>
// //           </motion.div>
// //         </div>

// //         <div className='hero-bottom-pattern [position:absolute] [right:0] [bottom:0] [left:0] [height:7px] [background:repeating-linear-gradient(_90deg,_var(--primary)_0_12px,_var(--accent)_12px_24px,_#f2ece1_24px_36px_)]' />
// //       </section>

// //       {/* INTRODUCTION */}
// //       <section className='section about-preview [padding-block:100px] max-[768px]:[padding-block:65px] [background:white]'>
// //         <div className='container about-grid [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [display:grid] [grid-template-columns:0.95fr_1fr] [align-items:center] [gap:85px] max-[768px]:[grid-template-columns:1fr] max-[768px]:[gap:45px] max-[768px]:[gap:55px]'>
// //           <motion.div
// //             className='about-image-wrapper [position:relative] [padding:0_25px_30px_0]'
// //             initial={{ opacity: 0, x: -35 }}
// //             whileInView={{ opacity: 1, x: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ duration: 0.7 }}
// //           >
// //             <div className='about-image [position:relative] [width:100%] [min-height:420px] [overflow:hidden] [border-radius:3px] [background:var(--surface-soft)] [&_img]:[object-fit:cover] max-[768px]:[min-height:340px] max-[520px]:[min-height:290px]'>
// //               <Image
// //                 src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1000&q=85"
// //                 alt="People coming together as a community"
// //                 fill
// //                 sizes="(max-width: 768px) 100vw, 50vw"
// //               />
// //             </div>

// //             <div className='about-image-badge [position:absolute] [right:0] [bottom:0] [display:flex] [align-items:center] [gap:14px] [padding:20px_25px] [background:var(--primary)] [color:white] [&_>_span]:[display:flex] [&_>_span]:[flex-direction:column] [&_>_span]:[line-height:1.5] [&_strong]:[font-family:var(--font-heading)] [&_strong]:[font-size:23px] [&_small]:[color:var(--accent-light)] [&_small]:[font-size:10px] [&_small]:[letter-spacing:1px] [&_small]:[text-transform:uppercase]'>
// //               <Landmark size={23} />
// //               <span>
// //                 <strong>Section 8</strong>
// //                 <small>Non-profit organization</small>
// //               </span>
// //             </div>
// //           </motion.div>

// //           <motion.div
// //             className='about-content [max-width:590px]'
// //             initial={{ opacity: 0, x: 35 }}
// //             whileInView={{ opacity: 1, x: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ duration: 0.7 }}
// //           >
// //             <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>Who We Are</span>

// //             <h2 className='heading-lg mt-4 [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>
// //               Service with purpose.
// //               <span className="text-[#8B5B42]">
// //                 {" "}Progress with compassion.
// //               </span>
// //             </h2>

// //             <p className='about-paragraph [margin-top:20px] [color:var(--text-secondary)] [font-size:14px] [line-height:1.95]'>
// //               Aman Mithila Seva Foundation is an Indian
// //               Section 8 non-profit organization established
// //               with a commitment to social welfare and
// //               community development.
// //             </p>

// //             <p className='about-paragraph [margin-top:20px] [color:var(--text-secondary)] [font-size:14px] [line-height:1.95]'>
// //               With cultural roots in Mithila, the foundation
// //               aims to contribute to a society where people
// //               have greater opportunities, dignity and access
// //               to support across important areas of life.
// //             </p>

// //             <Link href="/about" className='text-link [display:inline-flex] [align-items:center] [gap:10px] [margin-top:27px] [color:var(--primary)] [font-size:13px] [font-weight:700] [&_svg]:[transition:transform_0.2s_ease] [&:hover_svg]:[transform:translateX(5px)]'>
// //               Learn More About Us
// //               <ArrowRight size={17} />
// //             </Link>
// //           </motion.div>
// //         </div>
// //       </section>

// //       {/* VISION AND MISSION */}
// //       <section className='vision-section [padding:90px_0] [background:var(--primary-dark)] [color:white]'>
// //         <div className='container vision-grid [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [display:grid] [grid-template-columns:1.1fr_1fr_1fr] [align-items:stretch] [gap:25px] max-[1000px]:[grid-template-columns:repeat(2,_1fr)] max-[520px]:[grid-template-columns:1fr]'>
// //           <motion.div
// //             className='vision-heading [align-self:center] [padding-right:25px] [&_h2]:[color:white] [&_p]:[margin-top:20px] [&_p]:[color:rgba(255,_255,_255,_0.7)] [&_p]:[font-size:14px] [&_p]:[line-height:1.9] max-[1000px]:[grid-column:1_/_-1] max-[1000px]:[max-width:650px] max-[1000px]:[padding-right:0] max-[1000px]:[margin-bottom:15px]'
// //             initial={{ opacity: 0, y: 25 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //           >
// //             <span className='section-label light-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f] [color:var(--accent-light)]'>
// //               Our Direction
// //             </span>
// //             <h2 className='heading-lg mt-4 [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>
// //               A shared purpose for a stronger society.
// //             </h2>
// //             <p>
// //               Our values guide the way we think about
// //               community support, inclusion and development.
// //             </p>
// //           </motion.div>

// //           <motion.article
// //             className='vision-card [padding:34px_28px] [border:1px_solid_rgba(255,_255,_255,_0.18)] [background:rgba(255,_255,_255,_0.045)] [&_h3]:[margin-top:15px] [&_h3]:[color:white] [&_h3]:[font-family:var(--font-heading)] [&_h3]:[font-size:27px] [&_h3]:[line-height:1.25] [&_p]:[margin-top:15px] [&_p]:[color:rgba(255,_255,_255,_0.7)] [&_p]:[font-size:13px] [&_p]:[line-height:1.9] max-[520px]:[padding:28px_23px]'
// //             initial={{ opacity: 0, y: 25 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //           >
// //             <div className='vision-icon [width:52px] [height:52px] [display:grid] [place-items:center] [margin-bottom:27px] [border:1px_solid_var(--accent)] [border-radius:50%] [color:var(--accent-light)]'>
// //               <Eye size={27} />
// //             </div>
// //             <span className='vision-card-label [color:var(--accent-light)] [font-size:10px] [font-weight:700] [letter-spacing:2px]'>OUR VISION</span>
// //             <h3>A society with opportunity and dignity for all.</h3>
// //             <p>
// //               To work towards an inclusive society where
// //               communities can access opportunities for
// //               education, well-being and social progress.
// //             </p>
// //           </motion.article>

// //           <motion.article
// //             className='vision-card [padding:34px_28px] [border:1px_solid_rgba(255,_255,_255,_0.18)] [background:rgba(255,_255,_255,_0.045)] [&_h3]:[margin-top:15px] [&_h3]:[color:white] [&_h3]:[font-family:var(--font-heading)] [&_h3]:[font-size:27px] [&_h3]:[line-height:1.25] [&_p]:[margin-top:15px] [&_p]:[color:rgba(255,_255,_255,_0.7)] [&_p]:[font-size:13px] [&_p]:[line-height:1.9] max-[520px]:[padding:28px_23px]'
// //             initial={{ opacity: 0, y: 25 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ delay: 0.15 }}
// //           >
// //             <div className='vision-icon [width:52px] [height:52px] [display:grid] [place-items:center] [margin-bottom:27px] [border:1px_solid_var(--accent)] [border-radius:50%] [color:var(--accent-light)]'>
// //               <Target size={27} />
// //             </div>
// //             <span className='vision-card-label [color:var(--accent-light)] [font-size:10px] [font-weight:700] [letter-spacing:2px]'>OUR MISSION</span>
// //             <h3>Contribute through service and meaningful action.</h3>
// //             <p>
// //               To develop and support social welfare initiatives
// //               in healthcare, education, child welfare, women's
// //               welfare and other areas of community development.
// //             </p>
// //           </motion.article>
// //         </div>
// //       </section>

// //       {/* FOCUS AREAS */}
// //       <section className='section focus-section [padding-block:100px] max-[768px]:[padding-block:65px] [background:var(--background)]'>
// //         <div className='container [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column]'>
// //           <motion.div
// //             className='section-heading focus-heading [max-width:720px] [margin-bottom:48px] max-[768px]:[margin-bottom:32px] [max-width:650px] [&_>_p]:[max-width:580px] [&_>_p]:[font-size:14px] [&_>_p]:[line-height:1.9]'
// //             initial={{ opacity: 0, y: 25 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //           >
// //             <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>What We Stand For</span>
// //             <h2 className='heading-lg mt-4 [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>
// //               Our areas of focus
// //             </h2>
// //             <p className='text-muted mt-4 [color:var(--text-secondary)]'>
// //               Our work is centered on important areas that
// //               contribute to individual well-being and stronger
// //               communities.
// //             </p>
// //           </motion.div>

// //           <div className='focus-grid [display:grid] [grid-template-columns:repeat(3,_1fr)] [gap:22px] max-[768px]:[grid-template-columns:repeat(2,_1fr)] max-[520px]:[grid-template-columns:1fr]'>
// //             {focusAreas.map((area, index) => {
// //               const Icon = area.icon;

// //               return (
// //                 <motion.article
// //                   key={area.number}
// //                   className='focus-card [position:relative] [min-height:245px] [padding:27px] [border:1px_solid_var(--border)] [background:white] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] [&:hover]:[transform:translateY(-6px)] [&:hover]:[box-shadow:0_15px_35px_rgba(53,_22,_41,_0.08)] [&_h3]:[margin-top:25px] [&_h3]:[color:var(--primary-dark)] [&_h3]:[font-family:var(--font-heading)] [&_h3]:[font-size:29px] [&_h3]:[font-weight:600] [&_p]:[margin-top:10px] [&_p]:[color:var(--text-secondary)] [&_p]:[font-size:13px] [&_p]:[line-height:1.8]'
// //                   initial={{ opacity: 0, y: 30 }}
// //                   whileInView={{ opacity: 1, y: 0 }}
// //                   viewport={{ once: true }}
// //                   transition={{ delay: index * 0.08 }}
// //                 >
// //                   <div className='focus-card-top [display:flex] [align-items:center] [justify-content:space-between] [color:var(--primary)] [&_span]:[color:var(--accent)] [&_span]:[font-family:var(--font-heading)] [&_span]:[font-size:23px]'>
// //                     <span>{area.number}</span>
// //                     <Icon size={27} />
// //                   </div>

// //                   <h3>{area.title}</h3>
// //                   <p>{area.description}</p>

// //                   <div className='focus-card-line [width:36px] [height:2px] [margin-top:20px] [background:var(--accent)]' />
// //                 </motion.article>
// //               );
// //             })}
// //           </div>
// //         </div>
// //       </section>

// //       {/* INITIATIVES */}
// //       <section className='section initiatives-section [padding-block:100px] max-[768px]:[padding-block:65px] [background:#f1eadd]'>
// //         <div className='container [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column]'>
// //           <div className='initiatives-heading [display:flex] [align-items:flex-end] [justify-content:space-between] [gap:25px] [margin-bottom:45px] max-[520px]:[align-items:flex-start] max-[520px]:[flex-direction:column]'>
// //             <div>
// //               <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>
// //                 Our Areas of Action
// //               </span>
// //               <h2 className='heading-lg mt-4 [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>
// //                 Where we hope to make a difference.
// //               </h2>
// //             </div>

// //             <Link href="/programmes" className='text-link [display:inline-flex] [align-items:center] [gap:10px] [margin-top:27px] [color:var(--primary)] [font-size:13px] [font-weight:700] [&_svg]:[transition:transform_0.2s_ease] [&:hover_svg]:[transform:translateX(5px)]'>
// //               Explore Programmes
// //               <ArrowRight size={17} />
// //             </Link>
// //           </div>

// //           <div className='initiatives-grid [display:grid] [grid-template-columns:repeat(3,_1fr)] [gap:25px] max-[768px]:[grid-template-columns:1fr] max-[768px]:[max-width:550px]'>
// //             {initiatives.map((item, index) => (
// //               <motion.article
// //                 key={item.title}
// //                 className='initiative-card [overflow:hidden] [background:white] [box-shadow:0_8px_25px_rgba(53,_22,_41,_0.05)]'
// //                 initial={{ opacity: 0, y: 25 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 viewport={{ once: true }}
// //                 transition={{ delay: index * 0.12 }}
// //               >
// //                 <div className='initiative-image [position:relative] [height:245px] [overflow:hidden] [background:#ddd2c1] [&_img]:[object-fit:cover] [&_img]:[transition:transform_0.6s_ease] [.initiative-card:hover_&_img]:[transform:scale(1.05)] max-[768px]:[height:280px]'>
// //                   <Image
// //                     src={item.image}
// //                     alt={item.title}
// //                     fill
// //                     sizes="(max-width: 768px) 100vw, 33vw"
// //                   />
// //                   <span className='initiative-category [position:absolute] [bottom:15px] [left:15px] [padding:8px_12px] [background:var(--primary)] [color:white] [font-size:10px] [font-weight:700] [letter-spacing:1px]'>
// //                     {item.category}
// //                   </span>
// //                 </div>

// //                 <div className='initiative-content [padding:24px] [&_h3]:[margin-top:10px] [&_h3]:[color:var(--primary-dark)] [&_h3]:[font-family:var(--font-heading)] [&_h3]:[font-size:26px] [&_h3]:[line-height:1.25] [&_p]:[margin-top:12px] [&_p]:[color:var(--text-secondary)] [&_p]:[font-size:13px] [&_p]:[line-height:1.8]'>
// //                   <span className='planned-label [color:#946b38] [font-size:10px] [font-weight:700] [letter-spacing:1px] [text-transform:uppercase] [display:inline-block] [margin-top:16px] [background:#f5efe5] [color:#8a6330] [padding:7px_11px] [border-radius:3px] [font-size:0.73rem] [font-weight:600]'>
// //                     Planned area of work
// //                   </span>
// //                   <h3>{item.title}</h3>
// //                   <p>{item.description}</p>
// //                 </div>
// //               </motion.article>
// //             ))}
// //           </div>

// //           <p className='initiatives-disclaimer [margin-top:25px] [color:var(--text-secondary)] [font-size:11px]'>
// //             These describe intended areas of work, not completed
// //             programmes or verified impact.
// //           </p>
// //         </div>
// //       </section>

// //       {/* MITHILA CULTURE */}
// //       <section className='mithila-section [position:relative] [overflow:hidden] [padding:95px_0] [background:var(--primary)] [color:white]'>
// //         <div className='mithila-pattern [position:absolute] [inset:0] [opacity:0.08] [pointer-events:none] [background-image:radial-gradient(circle,_#e7d2a6_1px,_transparent_1px)] [background-size:22px_22px]' />

// //         <div className='container mithila-grid [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [position:relative] [display:grid] [grid-template-columns:1fr_0.8fr] [align-items:center] [gap:80px] max-[1000px]:[gap:40px] max-[768px]:[grid-template-columns:1fr] max-[768px]:[gap:45px]'>
// //           <motion.div
// //             className='mithila-content [&_h2]:[color:white] [&_p]:[max-width:600px] [&_p]:[margin-top:22px] [&_p]:[color:rgba(255,_255,_255,_0.75)] [&_p]:[font-size:14px] [&_p]:[line-height:1.95]'
// //             initial={{ opacity: 0, x: -30 }}
// //             whileInView={{ opacity: 1, x: 0 }}
// //             viewport={{ once: true }}
// //           >
// //             <span className='section-label light-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f] [color:var(--accent-light)]'>
// //               Our Cultural Roots
// //             </span>

// //             <h2 className='heading-lg mt-4 [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>
// //               Inspired by the spirit and heritage of Mithila.
// //             </h2>

// //             <p>
// //               Mithila carries a rich tradition of art, knowledge,
// //               culture and community values. These roots inspire
// //               our identity and our commitment to social service.
// //             </p>

// //             <p>
// //               We aim to carry this spirit of togetherness forward
// //               while working towards the welfare of communities
// //               across India.
// //             </p>

// //             <Link href="/about" className='mithila-link [display:inline-flex] [align-items:center] [gap:10px] [margin-top:27px] [color:var(--primary)] [font-size:13px] [font-weight:700] [&_svg]:[transition:transform_0.2s_ease] [&:hover_svg]:[transform:translateX(5px)] [color:var(--accent-light)]'>
// //               Discover Our Story
// //               <ArrowRight size={17} />
// //             </Link>
// //           </motion.div>

// //           <motion.div
// //             className='mithila-art [display:grid] [place-items:center] [min-height:340px] [padding:25px] [border:1px_solid_rgba(231,_210,_166,_0.6)] [background:radial-gradient(_circle_at_center,_rgba(196,_154,_80,_0.17),_transparent_65%_)] max-[768px]:[min-height:280px] max-[520px]:[padding:15px]'
// //             initial={{ opacity: 0, scale: 0.92 }}
// //             whileInView={{ opacity: 1, scale: 1 }}
// //             viewport={{ once: true }}
// //           >
// //             <div className='mithila-art-inner [width:100%] [min-height:270px] [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [border:1px_solid_rgba(231,_210,_166,_0.4)] [outline:1px_solid_rgba(231,_210,_166,_0.25)] [outline-offset:-12px] [text-align:center]'>
// //               <span className='mithila-art-symbol [color:var(--accent-light)] [font-family:var(--font-heading)] [font-size:clamp(50px,_7vw,_85px)] [font-weight:600]'>मिथिला</span>
// //               <span className='mithila-art-caption [margin-top:15px] [color:rgba(255,_255,_255,_0.75)] [font-size:10px] [letter-spacing:2px] [text-transform:uppercase]'>
// //                 Culture · Compassion · Community
// //               </span>
// //             </div>
// //           </motion.div>
// //         </div>
// //       </section>

// //       {/* GET INVOLVED */}
// //       <section className='section involvement-section [padding-block:100px] max-[768px]:[padding-block:65px] [background:white]'>
// //         <div className='container involvement-container [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [max-width:820px] [display:flex] [align-items:center] [flex-direction:column] [text-align:center] [&_h2]:[color:var(--primary-dark)] [&_>_p]:[max-width:650px] [&_>_p]:[margin-top:20px] [&_>_p]:[color:var(--text-secondary)] [&_>_p]:[font-size:14px] [&_>_p]:[line-height:1.9]'>
// //           <div className='involvement-icon [width:68px] [height:68px] [display:grid] [place-items:center] [margin-bottom:25px] [border:1px_solid_var(--accent)] [border-radius:50%] [color:var(--primary)]'>
// //             <HeartHandshake size={35} />
// //           </div>

// //           <span className='section-label [display:inline-flex] [align-items:center] [gap:10px] [color:var(--primary)] [font-size:12px] [font-weight:700] [letter-spacing:2px] [text-transform:uppercase] [&::before]:[content:""] [&::before]:[width:28px] [&::before]:[height:2px] [&::before]:[background:var(--accent)] [.beneficiaries-visual_&]:[color:#e1bd7d] [.programmes-cta_&]:[color:#e1bd7d] [.gallery-heritage-banner_&]:[color:#e1bd7d] [.blog-subscribe-inner_&]:[color:#d7b778] [.blog-sidebar-card_&]:[color:#a67c3f]'>Be Part of the Journey</span>

// //           <h2 className='heading-lg mt-4 [font-family:var(--font-heading)] [font-size:clamp(34px,_4vw,_54px)] [font-weight:600] [line-height:1.15] [.section-heading-centered_&]:[margin:14px_0] [.other-programmes-heading_&]:[margin-top:12px]'>
// //             Meaningful change begins when we come together.
// //           </h2>

// //           <p>
// //             Connect with Aman Mithila Seva Foundation to explore
// //             opportunities for volunteering, collaboration and
// //             community support.
// //           </p>

// //           <div className='involvement-actions [display:flex] [flex-wrap:wrap] [justify-content:center] [gap:15px] [margin-top:30px] max-[520px]:[align-items:stretch] max-[520px]:[flex-direction:column]'>
// //             <Link href="/get-involved" className='btn btn-primary [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [background:var(--primary)] [color:white] [&:hover]:[background:var(--primary-dark)] [&:hover]:[transform:translateY(-2px)]'>
// //               Get Involved
// //               <ArrowRight size={17} />
// //             </Link>

// //             <Link href="/contact" className='btn btn-outline [display:inline-flex] [align-items:center] [justify-content:center] [gap:10px] [min-height:50px] [padding:12px_25px] [border:1px_solid_transparent] [border-radius:3px] [font-size:14px] [font-weight:600] [transition:all_0.3s_ease] max-[520px]:[.hero-actions_&]:[width:100%] max-[520px]:[.involvement-actions_&]:[width:100%] max-[520px]:[.about-hero-actions_&]:[width:100%] [.programmes-cta_&]:[flex-shrink:0] max-[480px]:[.programmes-hero-actions_&]:[width:100%] max-[480px]:[.programmes-hero-actions_&]:[justify-content:center] max-[480px]:[.programme-detail-actions_&]:[width:100%] max-[480px]:[.programme-detail-actions_&]:[justify-content:center] max-[480px]:[.heritage-cta-actions_&]:[flex:1] max-[480px]:[.heritage-cta-actions_&]:[justify-content:center] [.blog-featured-content_&]:[display:inline-flex] [.blog-featured-content_&]:[align-items:center] [.blog-featured-content_&]:[gap:10px] [.blog-subscribe-inner_&]:[display:inline-flex] [.blog-subscribe-inner_&]:[flex-shrink:0] [.blog-subscribe-inner_&]:[align-items:center] [.blog-subscribe-inner_&]:[gap:10px] [.blog-sidebar-plum_&]:[display:inline-flex] [.blog-sidebar-plum_&]:[margin-top:14px] [.involved-hero-actions_&]:[display:inline-flex] [.involved-hero-actions_&]:[align-items:center] [.involved-hero-actions_&]:[gap:9px] [.involved-focus-content_&]:[display:inline-flex] [.involved-focus-content_&]:[align-items:center] [.involved-focus-content_&]:[gap:9px] [.participation-hero-grid_&]:[display:inline-flex] [.participation-hero-grid_&]:[align-items:center] [.participation-hero-grid_&]:[gap:9px] [.donate-hero-grid_&]:[display:inline-flex] [.donate-hero-grid_&]:[align-items:center] [.donate-hero-grid_&]:[gap:9px] [.donate-cta-actions_&]:[display:inline-flex] [.donate-cta-actions_&]:[align-items:center] [.donate-cta-actions_&]:[gap:8px] max-[480px]:[.involved-hero-actions_&]:[justify-content:center] max-[480px]:[.donate-cta-actions_&]:[justify-content:center] [.contact-hero-actions_&]:[display:inline-flex] [.contact-hero-actions_&]:[align-items:center] [.contact-hero-actions_&]:[gap:9px] max-[480px]:[.contact-hero-actions_&]:[justify-content:center] [border-color:var(--primary)] [color:var(--primary)] [background:transparent] [&:hover]:[background:var(--primary)] [&:hover]:[color:white]'>
// //               Contact Us
// //             </Link>
// //           </div>
// //         </div>
// //       </section>

// //       {/* FINAL CTA */}
// //       <section className='home-cta [padding:55px_0] [background:#e8dcc8] max-[520px]:[padding:40px_0]'>
// //         <div className='container home-cta-inner [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [display:flex] [align-items:center] [justify-content:space-between] [gap:30px] [&_>_div_>_span]:[color:var(--primary)] [&_>_div_>_span]:[font-size:10px] [&_>_div_>_span]:[font-weight:700] [&_>_div_>_span]:[letter-spacing:2px] [&_h2]:[max-width:650px] [&_h2]:[margin-top:10px] [&_h2]:[color:var(--primary-dark)] [&_h2]:[font-family:var(--font-heading)] [&_h2]:[font-size:clamp(28px,_4vw,_42px)] [&_h2]:[line-height:1.2] max-[768px]:[align-items:flex-start] max-[768px]:[flex-direction:column]'>
// //           <div>
// //             <span>AMAN MITHILA SEVA FOUNDATION</span>
// //             <h2>Let us work towards a better tomorrow.</h2>
// //           </div>

// //           <Link href="/contact" className='home-cta-button [display:inline-flex] [align-items:center] [gap:12px] [padding:16px_23px] [background:var(--primary)] [color:white] [font-size:13px] [font-weight:600] [white-space:nowrap] [transition:background_0.2s_ease] [&:hover]:[background:var(--primary-dark)] max-[520px]:[width:100%] max-[520px]:[justify-content:center]'>
// //             Connect With Us
// //             <ArrowRight size={18} />
// //           </Link>
// //         </div>
// //       </section>
// //     </div>
// //   );
// // }




// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   ArrowDown,
//   ArrowRight,
//   ArrowUpRight,
//   HeartHandshake,
//   Stethoscope,
//   GraduationCap,
//   Baby,
//   UsersRound,
//   HandHeart,
//   Sparkles,
//   Flower2,
// } from "lucide-react";

// const focusAreas = [
//   {
//     number: "01",
//     title: "Healthcare",
//     description:
//       "Promoting access to healthcare services for poor, disadvantaged and underserved communities.",
//     href: "/our-work/healthcare",
//     icon: Stethoscope,
//     image:
//       "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85",
//   },
//   {
//     number: "02",
//     title: "Education",
//     description:
//       "Encouraging learning, literacy, scholarships, digital education and skill development.",
//     href: "/our-work/education",
//     icon: GraduationCap,
//     image:
//       "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=85",
//   },
//   {
//     number: "03",
//     title: "Child Welfare",
//     description:
//       "Supporting children's protection, education, nutrition and overall development.",
//     href: "/our-work/child-welfare",
//     icon: Baby,
//     image:
//       "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85",
//   },
//   {
//     number: "04",
//     title: "Women's Welfare",
//     description:
//       "Promoting equality, empowerment, livelihood opportunities and skills for women.",
//     href: "/our-work/women-welfare",
//     icon: UsersRound,
//     image:
//       "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=85",
//   },
//   {
//     number: "05",
//     title: "Social Services",
//     description:
//       "Supporting disaster relief, senior citizens, persons with disabilities and community development.",
//     href: "/our-work/social-services",
//     icon: HandHeart,
//     image:
//       "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1000&q=85",
//   },
// ];

// const reveal = {
//   hidden: { opacity: 0, y: 35 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.75, ease: "easeOut" as const },
//   },
// };

// export default function HomePage() {
//   const shouldReduceMotion = useReducedMotion();

//   const motionProps = shouldReduceMotion
//     ? {}
//     : {
//         initial: "hidden" as const,
//         whileInView: "visible" as const,
//         viewport: { once: true, amount: 0.15 },
//         variants: reveal,
//       };

//   return (
//     <div className="premium-home">
//       {/* HERO */}
//       <section className="home-hero">
//         <div className="home-hero-image">
//           <Image
//             src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=2200&q=90"
//             alt="Community members coming together"
//             fill
//             priority
//             sizes="100vw"
//             className="hero-background-image"
//           />
//         </div>

//         <div className="home-hero-overlay" />
//         <div className="hero-pattern hero-pattern-one" />
//         <div className="hero-pattern hero-pattern-two" />

//         <div className="home-hero-content">
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="hero-eyebrow"
//           >
//             <span className="eyebrow-line" />
//             <Sparkles size={15} />
//             <span>AMAN MITHILA SEVA FOUNDATION</span>
//           </motion.div>

//           <motion.h1
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.9, delay: 0.15 }}
//           >
//             Together, building
//             <br />
//             a future of <em>hope,</em>
//             <br />
//             dignity & opportunity.
//           </motion.h1>

//           <motion.p
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.3 }}
//           >
//             Working towards inclusive social development through healthcare,
//             education, child welfare, women's welfare and community services
//             across India.
//           </motion.p>

//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.45 }}
//             className="hero-actions"
//           >
//             <Link href="/our-work" className="home-btn home-btn-gold">
//               Explore our work <ArrowUpRight size={18} />
//             </Link>
//             <Link href="/about" className="home-btn home-btn-glass">
//               Discover our foundation <ArrowRight size={17} />
//             </Link>
//           </motion.div>
//         </div>

//         <div className="hero-bottom">
//           <span>ROOTED IN MITHILA. COMMITTED TO SOCIAL DEVELOPMENT.</span>
//           <a href="#who-we-are" aria-label="Scroll to introduction">
//             <span>SCROLL TO EXPLORE</span>
//             <ArrowDown size={17} />
//           </a>
//         </div>

//         <div className="hero-side-label">SERVICE · DIGNITY · INCLUSION</div>
//       </section>

//       {/* INTRODUCTION */}
//       <section className="home-intro section" id="who-we-are">
//         <motion.div className="intro-image-wrap" {...motionProps}>
//           <div className="intro-image-main">
//             <Image
//               src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=85"
//               alt="People connecting and supporting one another"
//               fill
//               sizes="(max-width: 768px) 100vw, 48vw"
//             />
//           </div>
//           <div className="intro-image-accent">
//             <Flower2 size={42} strokeWidth={1} />
//             <span>Rooted in values</span>
//             <strong>Driven by purpose</strong>
//           </div>
//           <span className="intro-image-number">01 / OUR STORY</span>
//         </motion.div>

//         <motion.div className="intro-copy" {...motionProps}>
//           <span className="home-label">WHO WE ARE</span>
//           <h2 className="home-heading">
//             A purpose that begins with <em>people.</em>
//           </h2>
//           <p>
//             Aman Mithila Seva Foundation is a Section 8 company established
//             under the Companies Act, 2013, with objectives focused on social
//             welfare and inclusive development.
//           </p>
//           <p>
//             Our objectives span healthcare, education, child welfare, women's
//             welfare and other social services. We also recognise the importance
//             of preserving the language, art, culture and heritage of Mithila.
//           </p>
//           <Link href="/about" className="home-text-link">
//             Discover our story <ArrowUpRight size={18} />
//           </Link>

//           <div className="intro-note">
//             <span className="intro-note-line" />
//             <span>Our objectives extend across the whole of India.</span>
//           </div>
//         </motion.div>
//       </section>

//       {/* PURPOSE STRIP */}
//       <section className="purpose-strip">
//         <div className="purpose-strip-inner">
//           <div>
//             <span>OUR PURPOSE</span>
//             <strong>Inclusive development for communities across India.</strong>
//           </div>
//           <Flower2 size={42} strokeWidth={1} />
//           <div>
//             <span>OUR FOUNDATION</span>
//             <strong>Rooted in compassion. Guided by social objectives.</strong>
//           </div>
//         </div>
//       </section>

//       {/* FOCUS AREAS */}
//       <section className="home-focus section" id="our-focus">
//         <div className="focus-heading-row">
//           <motion.div {...motionProps}>
//             <span className="home-label">WHAT WE STAND FOR</span>
//             <h2 className="home-heading">
//               Five areas. <em>One purpose.</em>
//             </h2>
//           </motion.div>
//           <motion.p {...motionProps}>
//             Our Memorandum of Association identifies five key areas through
//             which the Foundation seeks to contribute to social welfare.
//           </motion.p>
//         </div>

//         <div className="focus-grid">
//           {focusAreas.map((area, index) => {
//             const Icon = area.icon;

//             return (
//               <motion.article
//                 key={area.number}
//                 className={`focus-card focus-card-${index + 1}`}
//                 initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.12 }}
//                 transition={{
//                   duration: 0.65,
//                   delay: shouldReduceMotion ? 0 : index * 0.1,
//                 }}
//               >
//                 <Link href={area.href} className="focus-card-link">
//                   <div className="focus-card-image">
//                     <Image
//                       src={area.image}
//                       alt={area.title}
//                       fill
//                       sizes="(max-width: 768px) 100vw, 33vw"
//                     />
//                     <span className="focus-number">{area.number}</span>
//                     <span className="focus-icon">
//                       <Icon size={22} strokeWidth={1.5} />
//                     </span>
//                   </div>

//                   <div className="focus-card-content">
//                     <h3>{area.title}</h3>
//                     <p>{area.description}</p>
//                     <span className="focus-explore">
//                       Explore focus area <ArrowUpRight size={17} />
//                     </span>
//                   </div>
//                 </Link>
//               </motion.article>
//             );
//           })}
//         </div>

//         <div className="focus-footer">
//           <span>Our official objectives are the foundation of our work.</span>
//           <Link href="/our-work" className="home-text-link">
//             View all objectives <ArrowRight size={17} />
//           </Link>
//         </div>
//       </section>

//       {/* VISION / MISSION */}
//       <section className="home-belief">
//         <div className="belief-pattern" />
//         <div className="belief-inner">
//           <motion.div className="belief-intro" {...motionProps}>
//             <span className="home-label home-label-light">OUR GUIDING PRINCIPLES</span>
//             <h2>
//               Change begins with a <em>shared belief.</em>
//             </h2>
//             <p>
//               Our proposed vision and mission express the values that guide
//               the Foundation's stated social objectives.
//             </p>
//           </motion.div>

//           <div className="belief-cards">
//             <motion.article {...motionProps} className="belief-card">
//               <span>01 / OUR VISION</span>
//               <h3>A more inclusive tomorrow.</h3>
//               <p>
//                 To contribute towards an inclusive and equitable society where
//                 people and communities have opportunities to access healthcare,
//                 education, protection and social support.
//               </p>
//               <Flower2 size={30} strokeWidth={1} />
//             </motion.article>

//             <motion.article {...motionProps} className="belief-card">
//               <span>02 / OUR MISSION</span>
//               <h3>Service with purpose.</h3>
//               <p>
//                 To promote healthcare, education, child protection, women's
//                 empowerment, community welfare and the preservation of Mithila
//                 heritage through our objectives.
//               </p>
//               <HeartHandshake size={30} strokeWidth={1} />
//             </motion.article>
//           </div>

//           <p className="belief-disclaimer">
//             Vision and mission statements are proposed website wording based
//             on the Foundation's Memorandum of Association.
//           </p>
//         </div>
//       </section>

//       {/* MITHILA HERITAGE */}
//       <section className="home-heritage section">
//         <motion.div className="heritage-copy" {...motionProps}>
//           <span className="home-label">OUR CULTURAL ROOTS</span>
//           <h2 className="home-heading">
//             A heritage worth <em>preserving.</em>
//           </h2>
//           <p>
//             Mithila's language, art, culture and heritage are an important part
//             of its identity. The Foundation's educational objectives include
//             supporting their preservation and promotion.
//           </p>
//           <Link href="/mithila-heritage" className="home-btn home-btn-plum">
//             Explore Mithila heritage <ArrowUpRight size={18} />
//           </Link>
//         </motion.div>

//         <motion.div className="heritage-visual" {...motionProps}>
//           <div className="heritage-main-image">
//             <Image
//               src="https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1200&q=85"
//               alt="Traditional Indian folk art"
//               fill
//               sizes="(max-width: 768px) 100vw, 50vw"
//             />
//           </div>
//           <div className="heritage-stamp">
//             <Flower2 size={34} strokeWidth={1} />
//             <span>MITHILA</span>
//             <strong>ART · CULTURE · HERITAGE</strong>
//           </div>
//         </motion.div>
//       </section>

//       {/* GET INVOLVED */}
//       <section className="home-cta">
//         <div className="cta-pattern" />
//         <motion.div className="cta-content" {...motionProps}>
//           <span className="home-label home-label-light">
//             BE PART OF THE JOURNEY
//           </span>
//           <h2>
//             Together, we can work towards a more <em>hopeful future.</em>
//           </h2>
//           <p>
//             Explore opportunities to connect, collaborate and contribute
//             towards the Foundation's social objectives.
//           </p>
//           <div className="cta-actions">
//             <Link href="/get-involved" className="home-btn home-btn-gold">
//               Get involved <ArrowUpRight size={18} />
//             </Link>
//             <Link href="/contact" className="home-btn home-btn-outline-light">
//               Contact us <ArrowRight size={17} />
//             </Link>
//           </div>
//         </motion.div>
//         <div className="cta-flower">
//           <Flower2 size={190} strokeWidth={0.55} />
//         </div>
//       </section>

//       {/* LEGAL IDENTITY */}
//       <section className="home-identity">
//         <div className="identity-inner">
//           <div>
//             <span className="home-label">OUR IDENTITY</span>
//             <h2>A foundation established for social welfare.</h2>
//           </div>
//           <div className="identity-details">
//             <span>SECTION 8 COMPANY</span>
//             <span>INCORPORATED 13 NOVEMBER 2026</span>
//             <span>CIN: U88900DL2026NPL472377</span>
//           </div>
//           <Link href="/about" aria-label="View organization profile">
//             <ArrowUpRight size={22} />
//           </Link>
//         </div>
//       </section>
//     </div>
//   );
// }



import HeroSection from "@/components/home/HeroSection";
import CommunityIntroSection from "@/components/home/CommunityIntroSection";
import IntroductionSection from "@/components/home/IntroductionSection";
import InitiativesSection from "@/components/home/InitiativesSection";
import FocusAreasSection from "@/components/home/FocusAreasSection";
import VisionMissionSection from "@/components/home/VisionMissionSection";
import EducationImpactSection from "@/components/home/EducationImpactSection";
import ImpactNumbersSection from "@/components/home/ImpactNumbersSection";
import HopeCollageSection from "@/components/home/HopeCollageSection";
import ChangeStoriesSection from "@/components/home/ChangeStoriesSection";


export default function HomePage() {
  return (
    <div className="overflow-x-clip bg-home-ivory text-home-charcoal">
      <HeroSection />
      <CommunityIntroSection />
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
