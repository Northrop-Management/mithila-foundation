
"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import {
  ArrowRight,
//   Facebook,
//   Instagram,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const footerLinks = {
  organization: [
    { label: "Who We Are", href: "/about" },
    { label: "Our Story", href: "/about" },
    { label: "Our Leadership", href: "/about#leadership" },
    { label: "Contact Us", href: "/contact" },
  ],
  activities: [
    { label: "Healthcare", href: "/our-work/healthcare" },
    { label: "Education", href: "/our-work/education" },
    { label: "Child Welfare", href: "/our-work/child-welfare" },
    { label: "Women's Welfare", href: "/our-work/women-welfare" },
  ],
  participation: [
    { label: "Volunteer", href: "/get-involved/volunteer" },
    { label: "Partnerships", href: "/get-involved/partnerships" },
    { label: "Programmes", href: "/programmes" },
    { label: "Impact & Gallery", href: "/gallery" },
  ],
};

function FooterColumn({
  title,
  links,
  titleHref,
}: {
  title: string;
  links: { label: string; href: string }[];
  titleHref?: string;
}) {
  const { t } = useLanguage();

  return (
    <div className='footer-column [&_h3]:[margin-bottom:22px] [&_h3]:[color:var(--accent-light)] [&_h3]:[font-family:var(--font-heading)] [&_h3]:[font-size:23px] [&_h3]:[font-weight:600] [&_ul]:[display:grid] [&_ul]:[gap:13px] [&_ul]:[list-style:none] [&_li_a]:[display:flex] [&_li_a]:[align-items:center] [&_li_a]:[gap:8px] [&_li_a]:[color:rgba(255,_255,_255,_0.72)] [&_li_a]:[font-size:12px] [&_li_a]:[transition:color_0.2s_ease] [&_li_a:hover]:[color:var(--accent-light)]'>
      <h3>
        {titleHref ? (
          <Link href={titleHref}>{t(title)}</Link>
        ) : (
          t(title)
        )}
      </h3>

      <ul>
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href}>
              <ArrowRight size={13} />
              {t(link.label)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { language, t } = useLanguage();

  return (
    <footer className='site-footer [background:var(--primary-dark)] [color:#f8f3e9]'>
      <div className='footer-main [padding-block:75px_60px]'>
        <div className='container footer-grid [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [display:grid] [grid-template-columns:1.5fr_1fr_1fr_1fr_1.1fr] [gap:34px] max-[1150px]:[grid-template-columns:repeat(3,_1fr)] max-[650px]:[grid-template-columns:repeat(2,_1fr)] max-[650px]:[gap:35px_20px] max-[380px]:[grid-template-columns:1fr]'>
          <div className='footer-brand [&_>_p]:[max-width:310px] [&_>_p]:[color:rgba(255,_255,_255,_0.68)] [&_>_p]:[font-size:13px] [&_>_p]:[line-height:1.9] max-[650px]:[grid-column:1_/_-1] max-[380px]:[grid-column:auto]'>
            <Link href="/" className='footer-logo [display:inline-flex] [align-items:center] [gap:12px] [flex-shrink:0] [&_strong]:[color:#fff] [&_strong]:[font-family:var(--font-heading)] [&_strong]:[font-size:25px] [&_strong]:[font-weight:700] [&_small]:[display:block] [&_small]:[color:#fff] [&_small]:[font-size:11px] [&_small]:[font-weight:700] [&_small]:[letter-spacing:1.6px] [&_small]:[text-transform:uppercase] [margin-bottom:24px]'>
              <span className='footer-symbol [width:48px] [height:48px] [display:grid] [place-items:center] [border:1px_solid_var(--accent)] [border-radius:50%] [color:var(--primary)] [font-family:var(--font-heading)] [font-size:29px] [font-weight:700] [color:var(--accent-light)] [border-color:var(--accent)]'>{language === "en" ? "A" : "अ"}</span>
              <span>
                <strong lang={language} className="[font-family:var(--font-heading),_'Nirmala_UI',_sans-serif]">{language === "en" ? "Aman Mithila" : "अमन मिथिला"}</strong>
                <small lang={language} className="[font-family:var(--font-heading),_'Nirmala_UI',_sans-serif] [letter-spacing:0.03em]">{language === "en" ? "SEVA FOUNDATION" : "सेवा फाउंडेशन"}</small>
              </span>
            </Link>

            <p>
              {t(
                "Working towards a more inclusive society through initiatives focused on healthcare, education, child welfare, women's welfare and social development.",
              )}
            </p>

            {/* <div className="footer-socials">
              <a href="#" aria-label="Facebook — add verified link">
                <Facebook size={17} />
              </a>
              <a href="#" aria-label="Instagram — add verified link">
                <Instagram size={17} />
              </a>
            </div> */}
          </div>

          <FooterColumn
            title="Who We Are"
            links={footerLinks.organization}
          />

          <FooterColumn
            title="What We Do"
            titleHref="/programmes"
            links={footerLinks.activities}
          />

          <FooterColumn
            title="Get Involved"
            links={footerLinks.participation}
          />

          <div className='footer-contact [&_h3]:[margin-bottom:22px] [&_h3]:[color:var(--accent-light)] [&_h3]:[font-family:var(--font-heading)] [&_h3]:[font-size:23px] [&_h3]:[font-weight:600] [&_a:hover]:[color:var(--accent-light)] [&_p]:[display:flex] [&_p]:[align-items:flex-start] [&_p]:[gap:10px] [&_p]:[margin-bottom:17px] [&_p]:[color:rgba(255,_255,_255,_0.72)] [&_p]:[font-size:12px] [&_svg]:[flex-shrink:0] [&_svg]:[color:var(--accent)] max-[650px]:[grid-column:1_/_-1] max-[380px]:[grid-column:auto]'>
            <h3>{t("Contact")}</h3>

            <p>
              <MapPin size={17} />
              {t("New Delhi, India")}
            </p>

            <p>
              <Mail size={17} />
              <Link href="/contact">{t("Contact the foundation")}</Link>
            </p>

            <p>
              <Phone size={17} />
              <Link href="/contact">{t("Contact details")}</Link>
            </p>
          </div>
        </div>
      </div>

      <div className='footer-bottom [border-top:1px_solid_rgba(255,_255,_255,_0.14)] [&_a:hover]:[color:var(--accent-light)]'>
        <div className='container footer-bottom-inner [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [min-height:70px] [display:flex] [align-items:center] [justify-content:space-between] [gap:20px] [color:rgba(255,_255,_255,_0.62)] [font-size:11px] [&_>_div]:[display:flex] [&_>_div]:[gap:22px] max-[650px]:[align-items:flex-start] max-[650px]:[flex-direction:column] max-[650px]:[justify-content:center] max-[650px]:[padding-block:20px] max-[650px]:[&_>_div]:[flex-wrap:wrap]'>
          <p>
            © 2026{" "}
            <strong className="font-semibold text-white">
              {t("Aman Mithila Seva Foundation")}
            </strong>
            . {t("All rights reserved.")}
          </p>

          <div>
            <Link href="/privacy-policy">{t("Privacy Policy")}</Link>
            <Link href="/terms">{t("Terms & Conditions")}</Link>
            <span>{t("Designed & Developed by")}</span>
            <a
              href="https://northropindia.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Northrop
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
