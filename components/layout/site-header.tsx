"use client";
import { useEffect, useState } from "react";
import { MessageCircle } from "@/components/layout/navigation-icons";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MegaMenu } from "@/components/marketing/mega-menu";
import { quoteWhatsAppUrl } from "@/lib/quote-whatsapp";
import { getMarketing } from "@/lib/dictionaries/marketing";
import { LanguageSwitch } from "@/components/layout/language-switch";

export function SiteHeader({ isRtl = false }: { isRtl?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const pathname = usePathname() || "/";
  const t = getMarketing(isRtl);
  const home = isRtl ? "/ar" : "/";
  const base = isRtl ? "/ar" : "";
  return (
    <header className={`build-header${scrolled ? " is-scrolled" : ""}`}>
      <a className="skip-link" href="#page-content">
        {t.skip}
      </a>
      <div className="marketing-container header-inner">
        <Link
          prefetch={false}
          href={home}
          aria-label={t.home}
          className="header-logo"
        >
          <Image
            src={isRtl ? "/brand/logo-ar.png" : "/brand/logo-en.png"}
            alt={t.name}
            width={isRtl ? 2883 : 2846}
            height={isRtl ? 1231 : 1287}
            priority
            sizes="100px"
          />
        </Link>
        <nav aria-label={t.menu} className="header-nav">
          <MegaMenu isRtl={isRtl} />
          <a className="flow-nav" href={home + "#how-it-works"}>
            {t.how}
          </a>
          <Link prefetch={false} className="flow-nav" href={base + "/about"}>
            {isRtl ? "عن بيلد" : "About"}
          </Link>
          <Link prefetch={false} className="flow-nav" href={base + "/register"}>
            {isRtl ? "للمورّدين" : "Suppliers"}
          </Link>
          <Link
            prefetch={false}
            className="flow-nav"
            href={base + "/track-request"}
          >
            {t.track}
          </Link>
        </nav>
        <div className="header-actions">
          {pathname.endsWith("/get-quote") && (
            <a
              className="header-desktop"
              href={quoteWhatsAppUrl(isRtl)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.whatsapp}
            >
              <MessageCircle size={19} />
            </a>
          )}
          <LanguageSwitch isRtl={isRtl} />
          <Link
            prefetch={false}
            href={
              pathname.endsWith("/get-quote")
                ? "#quote-contact"
                : `${base}/get-quote`
            }
            className="build-button header-cta"
          >
            {t.quote}
          </Link>
        </div>
      </div>
    </header>
  );
}
