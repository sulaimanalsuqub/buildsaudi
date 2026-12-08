"use client";

import { useEffect } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export function GlobalErrorContent({
  error,
  reset,
  isRtl = true,
}: {
  error: Error & { digest?: string };
  reset: () => void;
  isRtl?: boolean;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="flex min-h-screen flex-col items-center justify-center bg-brand-light px-6 text-center"
    >
      <div className="max-w-md">
        <p className="text-7xl font-black">
          500
        </p>
        <h1 className="mt-4 text-2xl font-bold text-brand-dark">
          {isRtl ? "تعذّر تحميل الصفحة" : "We couldn’t load this page"}
        </h1>
        <p className="mt-3 text-brand-dark/60 leading-relaxed">
          {isRtl ? "أعد المحاولة أو ارجع إلى الصفحة الرئيسية." : "Try again or return to the home page."}
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button onClick={reset} size="lg">
            {isRtl ? "أعد المحاولة" : "Try again"}
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href={isRtl ? "/ar" : "/"}>{isRtl ? "الرئيسية" : "Home"}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
