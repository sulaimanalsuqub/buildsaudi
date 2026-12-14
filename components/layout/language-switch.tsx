"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { getMarketing } from "@/lib/dictionaries/marketing";

/** يحوّل المسار بين العربية والإنجليزية مع الحفاظ على الصفحة الحالية */
export function alternateLocalePath(pathname: string): string {
  const path = pathname || "/";

  // The existing Bani placeholder is Arabic-only; English has the supplier form.
  if (path.replace(/\/$/, "") === "/ar/register/bani") return "/register";

  if (path === "/ar" || path === "/ar/") {
    return "/";
  }
  if (path.startsWith("/ar/")) {
    const rest = path.slice(3);
    return rest.startsWith("/") ? rest : `/${rest}`;
  }
  if (path === "/") {
    return "/ar";
  }
  return `/ar${path.startsWith("/") ? path : `/${path}`}`;
}

type SwitchProps = { isRtl: boolean; fullLabel?: boolean };
type LanguageLinkProps = SwitchProps & { path: string };

function LanguageLink({ isRtl, path, fullLabel }: LanguageLinkProps) {
  const name = isRtl ? "English" : "العربية";
  const shortName = isRtl ? "EN" : "AR";
  return (
    <Link
      prefetch={false}
      className={fullLabel ? undefined : "language-switch"}
      href={path}
      lang={isRtl ? "en" : "ar"}
      aria-label={fullLabel ? undefined : getMarketing(isRtl).languageLabel}
    >
      {fullLabel ? name : shortName}
    </Link>
  );
}

function LinkWithQuery(props: LanguageLinkProps) {
  const query = useSearchParams()?.toString();
  return (
    <LanguageLink
      {...props}
      path={query ? props.path + "?" + query : props.path}
    />
  );
}

// Keep the rest of the navigation in the initial HTML on static routes.
export function LanguageSwitch(props: SwitchProps) {
  const path = alternateLocalePath(usePathname() || "/");
  return (
    <Suspense fallback={<LanguageLink {...props} path={path} />}>
      <LinkWithQuery {...props} path={path} />
    </Suspense>
  );
}
