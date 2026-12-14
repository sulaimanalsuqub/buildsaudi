"use client";
import { useEffect, useRef, useState } from "react";
import { getSupplyRange } from "@/lib/supply-range";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
} from "@/components/layout/navigation-icons";
import { getMarketing } from "@/lib/dictionaries/marketing";

export function MegaMenu({ isRtl = false }: { isRtl?: boolean }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const t = getMarketing(isRtl);
  const { trades, enquiries } = getSupplyRange(isRtl);
  const home = isRtl ? "/ar" : "/";
  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    // Safari does not always focus a button when it is clicked.
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);
  const base = isRtl ? "/ar" : "";
  return (
    <div
      ref={root}
      className="mega-root"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        className="mega-trigger"
        aria-expanded={open}
        aria-controls={open ? "header-menu" : undefined}
        onClick={() => setOpen(!open)}
      >
        <span className="desktop-menu-label">{t.materials}</span>
        <span className="mobile-menu-label">
          {open ? (
            <X size={21} aria-hidden="true" />
          ) : (
            <Menu size={21} aria-hidden="true" />
          )}
          <span className="sr-only">{open ? t.close : t.menu}</span>
        </span>
        <ChevronDown
          size={15}
          className="desktop-menu-label"
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="mega-panel" id="header-menu">
          <div>
            <strong>{t.materials}</strong>
            <div className="mega-categories">
              {/* Native hash navigation also reveals the matching :target availability note. */}
              {trades.map((category) => (
                <a
                  key={category.id}
                  href={home + "#category-" + category.id}
                  onClick={() => setOpen(false)}
                >
                  <Image
                    unoptimized
                    width={44}
                    height={44}
                    src={"/flow/" + category.id + ".svg"}
                    alt=""
                  />
                  <span>
                    {category.name}
                    <small>{category.products}</small>
                  </span>
                  <ArrowUpRight size={17} aria-hidden />
                </a>
              ))}
            </div>
            <div className="mega-enquire">
              <span>{isRtl ? "استفسر عن توفر" : "Check availability"}</span>
              {enquiries.map((c) => (
                <a
                  key={c.id}
                  href={home + "#category-" + c.id}
                  onClick={() => setOpen(false)}
                >
                  {c.name}
                </a>
              ))}
            </div>
          </div>
          <div className="mega-aside">
            <a href={home + "#catalog"} onClick={() => setOpen(false)}>
              {t.materials}
            </a>
            <a href={`${home}#how-it-works`} onClick={() => setOpen(false)}>
              {t.how}
            </a>
            <Link
              prefetch={false}
              href={`${base}/about`}
              onClick={() => setOpen(false)}
            >
              {isRtl ? "عن بيلد" : "About Build"}
            </Link>
            <Link
              prefetch={false}
              href={`${base}/track-request`}
              onClick={() => setOpen(false)}
            >
              {t.track}
            </Link>
            <Link
              prefetch={false}
              href={`${base}/register`}
              onClick={() => setOpen(false)}
            >
              {t.features[3].link}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
