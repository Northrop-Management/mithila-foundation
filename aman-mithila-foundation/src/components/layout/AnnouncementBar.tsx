
"use client";

import { Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export default function AnnouncementBar() {
  const { t } = useLanguage();

  return (
    <div className='announcement-bar [background:var(--primary-dark)] [color:#f8f3e9] [font-size:12px]'>
      <div className='container announcement-inner [width:min(_calc(100%_-_48px),_var(--container-width)_)] [margin-inline:auto] max-[768px]:[width:min(calc(100%_-_32px),_var(--container-width))] [.volunteer-bottom-note_&]:[display:flex] [.volunteer-bottom-note_&]:[align-items:center] [.volunteer-bottom-note_&]:[justify-content:space-between] [.volunteer-bottom-note_&]:[gap:20px] max-[720px]:[.volunteer-bottom-note_&]:[align-items:flex-start] max-[720px]:[.volunteer-bottom-note_&]:[flex-direction:column] [min-height:38px] [display:flex] [align-items:center] [justify-content:space-between] [gap:20px] max-[650px]:[justify-content:center] max-[650px]:[min-height:35px]'>
        <div className='announcement-left [display:flex] [align-items:center] [gap:8px] [&_span]:[display:flex] [&_span]:[align-items:center] [&_span]:[gap:8px] [&_a]:[display:flex] [&_a]:[align-items:center] [&_a]:[gap:8px] [gap:24px] max-[650px]:[gap:16px] max-[650px]:[font-size:10px] max-[380px]:[flex-wrap:wrap] max-[380px]:[justify-content:center] max-[380px]:[padding-block:8px]'>
          <span>
            <MapPin size={14} />
            {t("New Delhi, India")}
          </span>

          <a href="mailto:info@amanmithilaseva.org">
            <Mail size={14} />
            {t("Contact our foundation")}
          </a>
        </div>

        <p className='announcement-message [color:var(--accent-light)] [letter-spacing:0.3px] max-[650px]:[display:none]'>
          {t("Serving communities through care and compassion")}
        </p>
      </div>
    </div>
  );
}
