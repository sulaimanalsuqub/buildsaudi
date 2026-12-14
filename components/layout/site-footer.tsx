import { interfaceCopy } from "@/lib/dictionaries/interface";
import Image from "next/image";
import Link from "next/link";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { Instagram, Linkedin, Mail, MessageCircle, X as XIcon } from "@/components/layout/navigation-icons";

const SUPPORT_EMAIL = "cs@build.sa";
const SUPPORT_PHONE_DISPLAY = "0510190979";
const SUPPORT_WHATSAPP_HREF = "https://wa.me/966510190979";

const SOCIAL_LINKS = [
  { href: "https://www.linkedin.com/company/buildsaudi", label: "LinkedIn", Icon: Linkedin },
  { href: "https://www.instagram.com/buildsaudi", label: "Instagram", Icon: Instagram },
  { href: "https://x.com/buildsaudi", label: "X", Icon: XIcon },
  { href: "https://www.snapchat.com/add/buildsaudi", label: "Snapchat", Icon: SnapchatIcon },
  { href: "https://www.tiktok.com/@buildsaudi", label: "TikTok", Icon: TikTokIcon },
];

function SnapchatIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2c2.9 0 4.55 2.02 4.6 4.36l.04 1.98c.02.2.02.2.2.32.13.09.62.31 1.1.5.24.1.5.28.5.6 0 .5-.62.78-1.06.94-.1.04-.1.12-.06.2.1.24.6.9 1.9 1.14.2.04.34.22.3.42-.1.5-1.1.72-1.7.82-.1.02-.16.1-.16.2 0 .16.02.42-.06.62-.1.24-.36.28-.7.28-.4 0-.86-.12-1.4-.12-.7 0-1.1.36-2 1.02-.86.64-1.7 1.24-2.5 1.24s-1.64-.6-2.5-1.24c-.9-.66-1.3-1.02-2-1.02-.54 0-1 .12-1.4.12-.34 0-.6-.04-.7-.28-.08-.2-.06-.46-.06-.62 0-.1-.06-.18-.16-.2-.6-.1-1.6-.32-1.7-.82-.04-.2.1-.38.3-.42 1.3-.24 1.8-.9 1.9-1.14.04-.08.04-.16-.06-.2-.44-.16-1.06-.44-1.06-.94 0-.32.26-.5.5-.6.48-.19.97-.41 1.1-.5.18-.12.18-.12.2-.32l.04-1.98C7.45 4.02 9.1 2 12 2Z"/>
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.5 2h-3v13.6a2.9 2.9 0 1 1-2.4-2.86v-3.05A5.95 5.95 0 0 0 5 15.7 5.95 5.95 0 0 0 11 21.6a5.95 5.95 0 0 0 5.5-5.9V8.5a8.4 8.4 0 0 0 4.5 1.3v-3a5.4 5.4 0 0 1-4.5-4.8Z"/>
    </svg>
  );
}

type SiteFooterProps = {
  isRtl?: boolean;
};

export function SiteFooter({ isRtl = false }: SiteFooterProps) {
  const base = isRtl ? "/ar" : "";
  const year = new Date().getFullYear();
  const links = [
    { href: base + "/about", label: isRtl ? "عن بيلد" : "About Build" },
    { href: base + "/cookies-policy", label: isRtl ? "سياسة ملفات الارتباط" : "Cookie policy" },
    { href: `${base}/get-quote`, label: isRtl ? "اطلب عرض سعر" : "Request a quote" },
    { href: `${base}/track-request`, label: isRtl ? "تتبّع طلبك" : "Track request" },
    { href: `${base}/register`, label: isRtl ? "انضم كمورّد" : "Become a supplier" },
    { href: `${base}/warranty`, label: interfaceCopy(isRtl, "site_footer_005") },
    { href: `${base}/privacy-policy`, label: interfaceCopy(isRtl, "site_footer_006") },
    { href: `${base}/terms-conditions`, label: interfaceCopy(isRtl, "site_footer_007") },
  ];

  return (
    <footer className="site-footer site-footer--simple" dir={isRtl ? "rtl" : "ltr"}>
      <div className="marketing-container">
        <div className="footer-row">
          <Link href={base || "/"} aria-label={interfaceCopy(isRtl, "site_footer_009")} className="footer-logo">
            <Image src={isRtl ? "/brand/logo-ar.svg" : "/brand/logo-en.svg"} alt={interfaceCopy(isRtl, "site_footer_010")} width={180} height={80} />
          </Link>
          <div className="footer-contact">
            <a href={SUPPORT_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /><bdi>{SUPPORT_PHONE_DISPLAY}</bdi></a>
            <a href={`mailto:${SUPPORT_EMAIL}`}><Mail size={18} aria-hidden="true" /><bdi>{SUPPORT_EMAIL}</bdi></a>
          </div>
        </div>
        <nav aria-label={isRtl ? "روابط الموقع" : "Site links"} className="footer-links">
          {links.map(({ href, label }) => <Link prefetch={false} key={href} href={href}>{label}</Link>)}
          <LanguageSwitch isRtl={isRtl} fullLabel />
        </nav>
        <div className="footer-base">
          <p>{isRtl ? `© ${year} بيلد` : `© ${year} Build`}</p>
          <div className="footer-social">
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon className="h-5 w-5" /></a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
