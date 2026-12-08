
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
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
            className="nav-item shrink-0 [position:relative]"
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
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      className='dropdown-toggle [display:grid] [place-items:center] [width:23px] [height:32px] [border:0] [border-radius:6px] [background:transparent] [color:var(--text-secondary)] hover:[background:var(--surface-soft)] focus-visible:[outline:3px_solid_var(--accent)] focus-visible:[outline-offset:2px] max-[1280px]:[width:40px] max-[1280px]:[height:42px]'
                      aria-label={`${t("Toggle")} ${t(item.label)} ${t("submenu")}`}
                    >
                      <ChevronDown size={15} />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="start"
                      sideOffset={8}
                      className="min-w-[220px] rounded-xl border border-[#E4D8C8] bg-[#FCF6E9]/95 p-2 shadow-[0_15px_35px_rgba(53,22,41,0.12)] backdrop-blur-[14px]"
                    >
                      {item.children.map((child) => (
                        <DropdownMenuItem
                          key={child.href}
                          render={
                            <Link
                              href={child.href}
                              aria-current={isPathActive(child.href) ? "page" : undefined}
                              className="block whitespace-nowrap rounded-lg px-3 py-2.5 text-[13px] font-medium text-[#321613] no-underline"
                              onClick={() => setMobileOpen(false)}
                            />
                          }
                          className="rounded-lg px-3 py-2.5 text-[13px] text-[#321613] hover:bg-[#F4EDE1] focus:bg-[#F4EDE1]"
                        >
                          {t(child.label)}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>

            </div>
            );
          })}
        </nav>

        <div className="relative ml-auto shrink-0 [order:2] max-[1280px]:[order:1]">
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label={t("Choose your language")}
              className="h-11 w-[148px] cursor-pointer rounded-full border border-[#E8DDCE] bg-[#FCF6E9]/95 px-3 text-sm font-semibold text-[#321613] shadow-[0_3px_12px_rgba(50,22,19,0.06)] outline-none transition-[border-color,box-shadow,background-color] hover:border-[#C49A52] hover:bg-[#FCF6E9] hover:shadow-[0_5px_16px_rgba(50,22,19,0.1)] focus-visible:border-[#C49A52] max-[1280px]:h-10 max-[1280px]:w-[118px] max-[1280px]:text-xs max-[420px]:w-[104px] max-[380px]:w-[100px] max-[420px]:text-[11px]"
            >
              <span className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  <Languages aria-hidden="true" size={16} className="text-[#735A53] max-[1280px]:hidden" />
                  <span lang={language}>
                    {language === "en" ? "English" : language === "hi" ? "हिन्दी" : "मैथिली"}
                  </span>
                </span>
                <ChevronDown aria-hidden="true" size={15} className="shrink-0 text-[#735A53]" />
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              sideOffset={8}
              className="min-w-[148px] rounded-xl border border-[#E4D8C8] bg-[#FCF6E9]/95 p-2 shadow-[0_15px_35px_rgba(53,22,41,0.12)] backdrop-blur-[14px]"
            >
              <DropdownMenuRadioGroup
                value={language}
                onValueChange={(value) => {
                  if (value === "en" || value === "hi" || value === "mai") {
                    setLanguage(value);
                  }
                }}
              >
                <DropdownMenuRadioItem value="en" lang="en" className="rounded-lg py-2.5 pl-8 pr-3 text-sm text-[#321613] focus:bg-[#F4EDE1]">
                  English
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="hi" lang="hi" className="rounded-lg py-2.5 pl-8 pr-3 text-sm text-[#321613] focus:bg-[#F4EDE1]">
                  हिन्दी
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="mai" lang="mai" className="rounded-lg py-2.5 pl-8 pr-3 text-sm text-[#321613] focus:bg-[#F4EDE1]">
                  मैथिली
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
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
