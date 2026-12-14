"use client";
import { interfaceCopy, interfacePair } from "@/lib/dictionaries/interface";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, Loader2, PackageSearch, Search } from "lucide-react";

import { Container } from "@/components/ui/container";

type TrackingData = {
  trackingNumber: string;
  projectName: string;
  customerStatus: string;
  requestDate: string;
  declineReason: string | null;
};

const STATUS_LABELS: Record<string, { ar: string; en: string }> = {
  received: interfacePair("track_request_content_101"),
  reviewing: interfacePair("track_request_content_102"),
  need_info: interfacePair("track_request_content_103"),
  pricing: interfacePair("track_request_content_104"),
  quote_preparing: interfacePair("track_request_content_105"),
  quote_ready: interfacePair("track_request_content_106"),
  confirmed: interfacePair("track_request_content_107"),
  preparing: interfacePair("track_request_content_108"),
  ready_to_ship: interfacePair("track_request_content_109"),
  in_transit: interfacePair("track_request_content_110"),
  arrived: interfacePair("track_request_content_111"),
  delivered: interfacePair("track_request_content_112"),
  needs_attention: interfacePair("track_request_content_113"),
  completed: interfacePair("track_request_content_114"),
  declined: interfacePair("track_request_content_115"),
};

const DECLINE_REASON_LABELS: Record<string, { ar: string; en: string }> = {
  items_unavailable: interfacePair("track_request_content_116"),
  high_demand: interfacePair("track_request_content_117"),
  outside_coverage: interfacePair("track_request_content_118"),
  unclear_scope: interfacePair("track_request_content_119"),
  other: interfacePair("track_request_content_120"),
};

export function TrackRequestContent({ isRtl = false }: { isRtl?: boolean }) {
  return (
    <main
      className="build-tracking-page"
      id="main-content"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <section
        className="flex min-h-[calc(100svh-72px)] items-center bg-[#f2f6f4] py-12 md:py-20"
        aria-labelledby="track-request-title"
      >
        <Container>
          <div
            className={
              isRtl
                ? "mx-auto grid max-w-lg gap-5"
                : "mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2 lg:gap-16"
            }
          >
            <div className="max-w-xl">
              <h1
                id="track-request-title"
                className={`text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl${isRtl ? "" : " md:text-5xl"}`}
              >
                {interfaceCopy(isRtl, "track_request_content_003")}
              </h1>
              <p className="mt-4 text-base leading-7 text-secondary">
                {isRtl
                  ? "أدخل رقم الطلب الذي أرسلناه لك عبر واتساب أو البريد الإلكتروني. يبدأ الرقم بالحروف RFQ."
                  : "Enter the reference starting with RFQ from your WhatsApp or email confirmation."}
              </p>
              <a className="service-link" href="mailto:cs@build.sa">
                {isRtl ? "لم أجد رقم طلبي" : "Help me find my reference"}
              </a>
            </div>

            <div className="rounded-[14px] border border-brand-dark/12 bg-white p-6 md:p-8">
              <Suspense fallback={<TrackingLoader isRtl={isRtl} />}>
                <TrackingLookup isRtl={isRtl} />
              </Suspense>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

function TrackingLoader({ isRtl }: { isRtl: boolean }) {
  return (
    <div
      className="flex min-h-44 items-center justify-center gap-3 text-brand-dark/75"
      role="status"
      aria-live="polite"
    >
      <Loader2
        className="h-5 w-5 animate-spin text-brand-primary"
        aria-hidden="true"
      />
      <span>{interfaceCopy(isRtl, "track_request_content_005")}</span>
    </div>
  );
}

function TrackingLookup({ isRtl }: { isRtl: boolean }) {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  return <TrackingResult key={token} token={token} isRtl={isRtl} />;
}

function TrackingResult({ token, isRtl }: { token: string; isRtl: boolean }) {
  const [loading, setLoading] = useState(Boolean(token));
  const [data, setData] = useState<TrackingData | null>(null);
  const [error, setError] = useState("");
  const [input, setInput] = useState(token);
  const [attempt, setAttempt] = useState(0);
  const [unknownReference, setUnknownReference] = useState(false);

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    const { signal } = controller;
    (async () => {
      try {
        const res = await fetch(
          `/api/quotes/track?token=${encodeURIComponent(token)}`,
          { signal },
        );
        const body = (await res.json().catch(() => null)) as
          | (TrackingData & { ok: true })
          | { error?: string }
          | null;
        if (signal.aborted) return;
        if (!res.ok || !body || !("ok" in body) || !body.ok) {
          setUnknownReference(res.status === 404);
          if (res.status === 429) {
            setError(
              isRtl
                ? "انتظر قليلًا قبل إعادة المحاولة."
                : "Please wait before trying again.",
            );
          } else {
            setError(
              res.status === 404
                ? interfaceCopy(isRtl, "track_request_content_001")
                : isRtl
                  ? "تعذّر جلب حالة الطلب الآن. أعد المحاولة أو تواصل مع فريق بيلد برقم الطلب."
                  : "The order status is temporarily unavailable. Try again or contact Build with your reference.",
            );
          }
          return;
        }
        setData(body);
      } catch {
        if (!signal.aborted)
          setError(interfaceCopy(isRtl, "track_request_content_002"));
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, [token, isRtl, attempt]);

  // Only the client-side lookup depends on the token. Keep Back and Forward
  // in sync even when a visitor first arrives on a direct tracking link.
  const changeReference = (reference: string) => {
    const url = new URL(window.location.href);
    if (reference) url.searchParams.set("token", reference);
    else url.searchParams.delete("token");
    window.history.pushState(null, "", url);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = input.trim();
    if (!value) return;
    setLoading(true);
    setError("");
    setUnknownReference(false);
    if (value === token) {
      setAttempt((n) => n + 1);
      return;
    }
    changeReference(value);
  };

  const statusLabel = data ? STATUS_LABELS[data.customerStatus] : null;
  const isDeclined = data?.customerStatus === "declined";
  const reasonLabel = data?.declineReason
    ? DECLINE_REASON_LABELS[data.declineReason]
    : null;

  const requestDate =
    data?.requestDate && /^\d{4}-\d{2}-\d{2}$/.test(data.requestDate)
      ? new Date(data.requestDate + "T00:00:00Z")
      : null;

  if (loading) return <TrackingLoader isRtl={isRtl} />;
  return data ? (
    <div aria-live="polite">
      <div className="flex items-start gap-4 border-b border-brand-dark/10 pb-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eaf2ee] text-brand-dark">
          <PackageSearch className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-brand-dark/70">
            {interfaceCopy(isRtl, "track_request_content_006")}
          </p>
          <p
            className="mt-1 break-all text-lg font-bold tracking-wide text-brand-dark"
            dir="ltr"
          >
            {data.trackingNumber}
          </p>
          {data.projectName && (
            <p className="mt-2 text-sm text-brand-dark/75">
              {data.projectName}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <p className="text-sm font-semibold text-brand-dark/70">
          {interfaceCopy(isRtl, "track_request_content_007")}
        </p>
        <p
          className={`mt-2 text-xl font-bold leading-relaxed ${isDeclined ? "text-red-700" : "text-brand-dark"}`}
        >
          {statusLabel
            ? isRtl
              ? statusLabel.ar
              : statusLabel.en
            : data.customerStatus}
        </p>
        {requestDate && Number.isFinite(requestDate.getTime()) && (
          <p className="mt-3 text-sm text-secondary">
            {isRtl ? "تاريخ الطلب" : "Request date"}{" "}
            <time dateTime={data.requestDate}>
              {requestDate.toLocaleDateString(
                isRtl ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB",
                {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                },
              )}
            </time>
          </p>
        )}
        {isDeclined && reasonLabel && (
          <p className="mt-2 text-sm leading-7 text-red-700/90">
            {isRtl ? reasonLabel.ar : reasonLabel.en}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => changeReference("")}
        className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-dark underline decoration-brand-dark/35 underline-offset-4 transition hover:decoration-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
      >
        {interfaceCopy(isRtl, "track_request_content_008")}
      </button>
    </div>
  ) : (
    <form onSubmit={onSubmit}>
      <label
        htmlFor="tracking-number"
        className="block text-sm font-semibold text-brand-dark"
      >
        {isRtl
          ? "رقم التتبّع"
          : interfaceCopy(false, "track_request_content_009")}
      </label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          id="tracking-number"
          required
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setUnknownReference(false);
            setError("");
          }}
          placeholder="RFQ-YYYY-XXXX"
          autoCapitalize="characters"
          spellCheck={false}
          dir="ltr"
          aria-invalid={unknownReference}
          aria-describedby={error ? "tracking-error" : undefined}
          className="min-h-12 min-w-0 flex-1 rounded-lg border border-brand-dark/20 bg-white px-4 text-center text-brand-dark outline-none transition placeholder:text-brand-dark/70 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
        />
        <button
          type="submit"
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-accent px-6 font-bold text-brand-dark transition hover:bg-brand-accent/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          {interfaceCopy(isRtl, "track_request_content_011")}
        </button>
      </div>
      {error && (
        <p
          id="tracking-error"
          className="mt-4 flex items-start gap-2 text-sm leading-6 text-red-700"
          role="alert"
        >
          <AlertCircle className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </form>
  );
}
