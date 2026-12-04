
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  HeartHandshake,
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
      <div className='container header-inner [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [min-height:88px] [display:flex] [align-items:center] [justify-content:space-between] [gap:28px] max-[900px]:[min-height:76px] max-[900px]:[gap:4px] max-[340px]:[gap:2px]'>
        <Link
          href="/"
          className='brand [display:inline-flex] [align-items:center] [gap:12px] [flex-shrink:0] focus-visible:[outline:3px_solid_var(--accent)] focus-visible:[outline-offset:4px] max-[650px]:[gap:6px]'
          aria-label={t("Aman Mithila Seva Foundation home")}
          onClick={() => setMobileOpen(false)}
        >
          <span className='brand-symbol [width:48px] [height:48px] [display:grid] [place-items:center] [border:1px_solid_var(--accent)] [border-radius:50%] [color:var(--primary)] [font-family:var(--font-heading)] [font-size:29px] [font-weight:700] max-[650px]:[width:42px] max-[650px]:[height:42px] max-[420px]:[width:36px] max-[420px]:[height:36px] max-[380px]:[width:34px] max-[380px]:[height:34px]'>{language === "hi" ? "अ" : "A"}</span>

          <span className='brand-copy [display:flex] [flex-direction:column] [line-height:1.15] [&_strong]:[color:var(--primary)] [&_strong]:[font-family:var(--font-heading)] [&_strong]:[font-size:25px] [&_strong]:[font-weight:700] [&_span]:[color:var(--text-secondary)] [&_span]:[font-size:10px] [&_span]:[font-weight:700] [&_span]:[letter-spacing:2px] [&_span]:[text-transform:uppercase] max-[650px]:[&_strong]:[font-size:22px] max-[420px]:[&_strong]:[font-size:18px] max-[420px]:[&_span]:[display:none] max-[380px]:[&_strong]:[font-size:16px] max-[340px]:[&_strong]:[font-size:14px]'>
            <strong lang={language} className="[font-family:var(--font-heading),_'Nirmala_UI',_sans-serif]">{language === "hi" ? "अमन मिथिला" : "Aman Mithila"}</strong>
            <span lang={language} className="[font-family:var(--font-heading),_'Nirmala_UI',_sans-serif] [letter-spacing:0.03em]">{language === "hi" ? "सेवा फाउंडेशन" : "SEVA FOUNDATION"}</span>
          </span>
        </Link>

        <button
          className='mobile-menu-button [display:none] [border:0] [border-radius:8px] [background:transparent] [color:var(--primary)] [transition:background-color_0.2s_ease] hover:[background:var(--surface-soft)] focus-visible:[outline:3px_solid_var(--accent)] focus-visible:[outline-offset:3px] max-[900px]:[order:3] max-[900px]:[display:grid] max-[900px]:[place-items:center] max-[900px]:[padding:6px] max-[380px]:[padding:4px]'
          aria-label={mobileOpen ? t("Close navigation") : t("Open navigation")}
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav
          id="primary-navigation"
          className={`main-navigation [display:flex] [align-items:center] [gap:22px] max-[1150px]:[gap:13px] max-[900px]:[position:absolute] max-[900px]:[top:100%] max-[900px]:[left:0] max-[900px]:[right:0] max-[900px]:[display:none] max-[900px]:[align-items:stretch] max-[900px]:[flex-direction:column] max-[900px]:[gap:0] max-[900px]:[max-height:calc(100vh_-_110px)] max-[900px]:[overflow-y:auto] max-[900px]:[padding:15px_24px_25px] max-[900px]:[border-bottom:1px_solid_var(--border)] max-[900px]:[background:var(--background)] max-[900px]:[box-shadow:0_15px_25px_rgba(53,_22,_41,_0.08)] ${mobileOpen ? "navigation-open max-[900px]:[.main-navigation&]:[display:flex]" : ""}`}
          aria-label={t("Main navigation")}
        >
          {navigation.map((item) => {
            const current = isPathActive(item.href);
            const active =
              current || item.children?.some((child) => isPathActive(child.href));

            return (
            <div className='nav-item [position:relative]' key={item.label}>
              <div className='nav-link-row [display:flex] [align-items:center] [gap:2px] max-[900px]:[justify-content:space-between]'>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={`nav-link [padding-block:32px] [color:var(--text-primary)] [font-size:13px] [font-weight:600] [transition:color_0.2s_ease] [&:hover]:[color:var(--primary-light)] focus-visible:[outline:3px_solid_var(--accent)] focus-visible:[outline-offset:4px] max-[1150px]:[font-size:12px] max-[900px]:[display:block] max-[900px]:[padding:13px_0] max-[900px]:[font-size:14px] ${active ? "[color:var(--primary)] [font-weight:700]" : ""}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {t(item.label)}
                </Link>

                {item.children && (
                  <button
                    className='dropdown-toggle [display:grid] [place-items:center] [width:23px] [height:32px] [border:0] [border-radius:6px] [background:transparent] [color:var(--text-secondary)] hover:[background:var(--surface-soft)] focus-visible:[outline:3px_solid_var(--accent)] focus-visible:[outline-offset:2px] max-[900px]:[width:40px] max-[900px]:[height:42px]'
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
                  className={`nav-dropdown [position:absolute] [top:calc(100%_-_8px)] [left:0] [min-width:220px] [display:none] [padding:10px] [border:1px_solid_var(--border)] [background:white] [box-shadow:0_15px_35px_rgba(53,_22,_41,_0.12)] [.nav-item:hover_&]:[display:block] [.nav-item:focus-within_&]:[display:block] [&_a]:[display:block] [&_a]:[padding:11px_12px] [&_a]:[color:var(--text-primary)] [&_a]:[font-size:13px] [&_a]:[transition:background_0.2s_ease,_color_0.2s_ease] [&_a:hover]:[background:var(--surface-soft)] [&_a:hover]:[color:var(--primary)] max-[900px]:[position:static] max-[900px]:[min-width:0] max-[900px]:[padding:0_0_8px_15px] max-[900px]:[border:0] max-[900px]:[background:transparent] max-[900px]:[box-shadow:none] max-[900px]:[.nav-item:hover_&]:[display:none] max-[900px]:[.nav-item:focus-within_&]:[display:block] max-[900px]:[&_a]:[padding:10px] ${
                    activeDropdown === item.label ? "dropdown-open [.nav-dropdown&]:[display:block] max-[900px]:[.nav-dropdown&]:[display:block]" : ""
                  }`}
                >
                  {item.children.map((child) => (
                    <Link
                      href={child.href}
                      key={child.href}
                      aria-current={isPathActive(child.href) ? "page" : undefined}
                      className="focus-visible:[outline:3px_solid_var(--accent)] focus-visible:[outline-offset:3px]"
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

        <div
          className="flex shrink-0 items-center gap-1 rounded-full border border-[#E8DDCE] bg-white/70 p-1 [order:2] max-[900px]:[order:1] max-[900px]:[margin-left:auto] max-[900px]:[gap:0] max-[900px]:[padding:2px]"
          role="group"
          aria-label={t("Website language")}
        >
          <button
            type="button"
            lang="en"
            aria-label={t("Switch language to English")}
            aria-pressed={language === "en"}
            onClick={() => setLanguage("en")}
            className={`rounded-full px-2.5 py-1.5 text-[11px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5BE3F] max-[900px]:px-1.5 max-[900px]:py-1 max-[900px]:text-[10px] max-[380px]:px-1 ${
              language === "en"
                ? "bg-[#772523] text-white"
                : "text-[#735A53] hover:bg-[#F4EDE1]"
            }`}
          >
            EN
          </button>
          <button
            type="button"
            lang="hi"
            aria-label={t("Switch language to Hindi")}
            aria-pressed={language === "hi"}
            onClick={() => setLanguage("hi")}
            className={`rounded-full px-2.5 py-1.5 text-[11px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5BE3F] max-[900px]:px-1.5 max-[900px]:py-1 max-[900px]:text-[10px] max-[380px]:px-1 ${
              language === "hi"
                ? "bg-[#772523] text-white"
                : "text-[#735A53] hover:bg-[#F4EDE1]"
            }`}
          >
            हिन्दी
          </button>
        </div>

        <div className='header-actions [order:3] max-[900px]:[order:2] max-[900px]:[display:flex]'>
          <Link href="/get-involved/donate" className='home-button-primary header-cta max-[900px]:[min-height:40px] max-[900px]:[gap:6px] max-[900px]:[padding:6px_8px] max-[900px]:[font-size:12px] max-[340px]:[gap:4px] max-[340px]:[padding:4px_6px] max-[340px]:[font-size:11px]'>
            <HeartHandshake size={17} />
            Donate
          </Link>
        </div>
      </div>
    </header>
  );
}
