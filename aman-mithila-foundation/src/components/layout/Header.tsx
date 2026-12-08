
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  HeartHandshake,
  Languages,
  Menu,
  X,
} from "lucide-react";

import { navigation } from "@/lib/navigation";
import { useLanguage } from "@/lib/i18n";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  const isPathActive = (href: string) => {
    const path = href.split("#")[0];
    return pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
  };

  useEffect(() => {
    if (!mobileOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setActiveDropdown(null);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  return (
    <header className='site-header [position:sticky] [top:0] [z-index:50] [background:rgba(252,_246,_233,_0.97)] [border-bottom:1px_solid_var(--border)] [backdrop-filter:blur(14px)]'>
      <div className='container header-inner relative [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [min-height:88px] [display:flex] [align-items:center] [justify-content:space-between] [gap:16px] max-[1280px]:[min-height:76px] max-[1280px]:[gap:4px] max-[380px]:[gap:2px]'>
        <Link
          href="/"
          className='brand whitespace-nowrap [display:inline-flex] [align-items:center] [gap:12px] [flex-shrink:0] focus-visible:[outline:3px_solid_var(--accent)] focus-visible:[outline-offset:4px] max-[650px]:[gap:6px]'
          aria-label={t("Aman Mithila Seva Foundation home")}
          onClick={() => setMobileOpen(false)}
        >
          <span className='brand-symbol [width:48px] [height:48px] [display:grid] [place-items:center] [border:1px_solid_var(--accent)] [border-radius:50%] [color:var(--primary)] [font-family:var(--font-heading)] [font-size:29px] [font-weight:700] max-[650px]:[width:42px] max-[650px]:[height:42px] max-[420px]:[width:36px] max-[420px]:[height:36px] max-[380px]:[width:34px] max-[380px]:[height:34px]'>{language === "en" ? "A" : "अ"}</span>

          <span className='brand-copy [display:flex] [flex-direction:column] [line-height:1.15] [&_strong]:[color:var(--primary)] [&_strong]:[font-family:var(--font-heading)] [&_strong]:[font-size:25px] [&_strong]:[font-weight:700] [&_span]:[color:var(--text-secondary)] [&_span]:[font-size:10px] [&_span]:[font-weight:700] [&_span]:[letter-spacing:2px] [&_span]:[text-transform:uppercase] max-[650px]:[&_strong]:[font-size:22px] max-[420px]:[&_strong]:[font-size:18px] max-[420px]:[&_span]:[display:none] max-[380px]:[&_strong]:[font-size:16px] max-[340px]:[&_strong]:[font-size:14px]'>
            <strong lang={language} className="[font-family:var(--font-heading),_'Nirmala_UI',_sans-serif]">{language === "en" ? "Aman Mithila" : "अमन मिथिला"}</strong>
            <span lang={language} className="[font-family:var(--font-heading),_'Nirmala_UI',_sans-serif] [letter-spacing:0.03em]">{language === "en" ? "SEVA FOUNDATION" : "सेवा फाउंडेशन"}</span>
          </span>
        </Link>

        <button
          className='mobile-menu-button shrink-0 [display:none] [border:0] [border-radius:8px] [background:transparent] [color:var(--primary)] [transition:background-color_0.2s_ease] hover:[background:var(--surface-soft)] focus-visible:[outline:3px_solid_var(--accent)] focus-visible:[outline-offset:3px] max-[1280px]:[order:3] max-[1280px]:[display:grid] max-[1280px]:[place-items:center] max-[1280px]:[padding:6px] max-[380px]:[padding:4px]'
          aria-label={mobileOpen ? t("Close navigation") : t("Open navigation")}
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav
          id="primary-navigation"
          className={`main-navigation min-w-0 min-[1280px]:[position:absolute] min-[1280px]:[left:50%] min-[1280px]:[top:50%] min-[1280px]:[width:max-content] min-[1280px]:-translate-x-1/2 min-[1280px]:-translate-y-1/2 [display:flex] [align-items:center] [gap:10px] min-[1280px]:[gap:16px] max-[1280px]:[position:absolute] max-[1280px]:[top:100%] max-[1280px]:[left:0] max-[1280px]:[right:0] max-[1280px]:[display:none] max-[1280px]:[align-items:stretch] max-[1280px]:[flex-direction:column] max-[1280px]:[gap:0] max-[1280px]:[max-height:calc(100vh_-_110px)] max-[1280px]:[overflow-y:auto] max-[1280px]:[padding:15px_24px_25px] max-[1280px]:[border-bottom:1px_solid_var(--border)] max-[1280px]:[background:var(--background)] max-[1280px]:[box-shadow:0_15px_25px_rgba(53,_22,_41,_0.08)] ${mobileOpen ? "navigation-open max-[1280px]:[.main-navigation&]:[display:flex]" : ""}`}
          aria-label={t("Main navigation")}
        >
          {navigation.map((item) => {
            const current = isPathActive(item.href);
            const active =
              current || item.children?.some((child) => isPathActive(child.href));

            return (
            <div
              className={`nav-item shrink-0 [position:relative] ${
                activeDropdown === item.label ? "dropdown-open" : ""
              }`}
              key={item.label}
            >
              <div className='nav-link-row [display:flex] [align-items:center] [gap:2px] max-[1280px]:[justify-content:space-between]'>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={`nav-link whitespace-nowrap [padding-block:32px] [color:var(--text-primary)] [font-size:11px] [font-weight:600] [transition:color_0.2s_ease] [&:hover]:[color:var(--primary-light)] focus-visible:[outline:3px_solid_var(--accent)] focus-visible:[outline-offset:4px] max-[1280px]:[display:block] max-[1280px]:[padding:13px_0] max-[1280px]:[font-size:14px] ${active ? "[color:var(--primary)] [font-weight:700]" : ""}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {t(item.label)}
                </Link>

                {item.children && (
                  <button
                    className='dropdown-toggle [display:grid] [place-items:center] [width:23px] [height:32px] [border:0] [border-radius:6px] [background:transparent] [color:var(--text-secondary)] hover:[background:var(--surface-soft)] focus-visible:[outline:3px_solid_var(--accent)] focus-visible:[outline-offset:2px] max-[1280px]:[width:40px] max-[1280px]:[height:42px]'
                    aria-label={`${t("Toggle")} ${t(item.label)} ${t("submenu")}`}
                    aria-expanded={activeDropdown === item.label}
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === item.label
                          ? null
                          : item.label
                      )
                    }
                  >
                    <ChevronDown size={15} />
                  </button>
                )}
              </div>

              {item.children && (
                <div
                  className="nav-dropdown [position:absolute] [top:calc(100%_-_8px)] [left:0] [min-width:220px] [display:none] [padding:10px] [border:1px_solid_var(--border)] [background:white] [box-shadow:0_15px_35px_rgba(53,_22,_41,_0.12)] min-[1280px]:[.nav-item:hover_&]:[display:block] min-[1280px]:[.nav-item:focus-within_&]:[display:block] [&_a]:[display:block] [&_a]:[padding:11px_12px] [&_a]:[color:var(--text-primary)] [&_a]:[font-size:13px] [&_a]:[transition:background_0.2s_ease,_color_0.2s_ease] [&_a:hover]:[background:var(--surface-soft)] [&_a:hover]:[color:var(--primary)] [&_a+_a]:[margin-top:4px] max-[1280px]:[position:static] max-[1280px]:[min-width:0] max-[1280px]:[padding:0_0_8px_15px] max-[1280px]:[border:0] max-[1280px]:[background:transparent] max-[1280px]:[box-shadow:none] max-[1280px]:[.nav-item.dropdown-open_&]:[display:block] max-[1280px]:[&_a]:[padding:10px]"
                >
                  {item.children.map((child) => (
                    <Link
                      href={child.href}
                      key={child.href}
                      aria-current={isPathActive(child.href) ? "page" : undefined}
                      className="whitespace-nowrap focus-visible:[outline:3px_solid_var(--accent)] focus-visible:[outline-offset:3px]"
                      onClick={() => {
                        setMobileOpen(false);
                        setActiveDropdown(null);
                      }}
                    >
                      {t(child.label)}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            );
          })}
        </nav>

        <div className="relative ml-auto shrink-0 [order:2] max-[1280px]:[order:1]">
          <label className="sr-only" htmlFor="site-language-select">
            {t("Choose your language")}
          </label>
          <Languages
            aria-hidden="true"
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-[#735A53] max-[1280px]:hidden"
          />
          <select
            id="site-language-select"
            value={language}
            aria-label={t("Choose your language")}
            onChange={(event) => {
              const selectedLanguage = event.currentTarget.value;
              if (
                selectedLanguage === "en" ||
                selectedLanguage === "hi" ||
                selectedLanguage === "mai"
              ) {
                setLanguage(selectedLanguage);
              }
            }}
            className="h-11 w-[148px] cursor-pointer appearance-none rounded-full border border-[#E8DDCE] bg-white/90 pl-10 pr-9 text-sm font-semibold text-[#321613] shadow-[0_3px_12px_rgba(50,22,19,0.06)] outline-none transition-[border-color,box-shadow,background-color] hover:border-[#C49A52] hover:bg-white hover:shadow-[0_5px_16px_rgba(50,22,19,0.1)] focus-visible:border-[#C49A52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5BE3F] max-[1280px]:h-10 max-[1280px]:w-[118px] max-[1280px]:pl-3 max-[1280px]:pr-7 max-[1280px]:text-xs max-[420px]:w-[104px] max-[380px]:w-[100px] max-[420px]:text-[11px]"
          >
            <option value="" disabled>{t("Choose your language")}</option>
            <option value="en" lang="en">English</option>
            <option value="hi" lang="hi">हिन्दी</option>
            <option value="mai" lang="mai">मैथिली</option>
          </select>
          <ChevronDown
            aria-hidden="true"
            size={15}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#735A53] max-[1280px]:right-2.5"
          />
        </div>

        <div className='header-actions shrink-0 [order:3] max-[1280px]:[order:2] max-[1280px]:[display:flex]'>
          <Link href="/get-involved/donate" aria-label={t("Donate")} className='home-button-primary header-cta whitespace-nowrap max-[1280px]:[min-height:40px] max-[1280px]:[gap:6px] max-[1280px]:[padding:6px_8px] max-[1280px]:[font-size:12px] max-[420px]:[gap:4px] max-[420px]:[padding:4px_6px] max-[420px]:[font-size:11px]'>
            <HeartHandshake size={17} />
            <span className="max-[420px]:hidden">{t("Donate")}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
