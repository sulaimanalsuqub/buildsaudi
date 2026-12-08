'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { getMarketing } from '@/lib/dictionaries/marketing';

export function MegaMenu({ isRtl = false }: { isRtl?: boolean }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const t = getMarketing(isRtl);
  const home = isRtl ? '/ar' : '/';
  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);
  const base = isRtl ? '/ar' : '';
  return (
    <div ref={root} className={isRtl ? "mega-root header-mobile-only" : "mega-root"}
      onKeyDown={(event) => { if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); } }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    >
      <button ref={trigger} className="mega-trigger" aria-expanded={open} aria-controls="header-menu" onClick={() => setOpen(!open)}>
        {!isRtl && <span className="desktop-menu-label">{t.materials}</span>}
        <span className="mobile-menu-label">
          {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          <span className="sr-only">{open ? t.close : t.menu}</span>
        </span>
        {!isRtl && <ChevronDown size={15} className="desktop-menu-label" aria-hidden="true" />}
      </button>
      {open && (
        <div className="mega-panel" id="header-menu">
          {!isRtl && (
            <div>
              <strong>{t.materials}</strong>
              <div className="mega-categories">
                {t.categories.map((category) => (
                  <Link prefetch={false} key={category.id} href={`${home}#category-${category.id}`} onClick={() => setOpen(false)}>
                    <span>{category.name}<small>{category.products}</small></span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}
          <div className="mega-aside">
            <Link prefetch={false} href={`${home}#how-it-works`} onClick={() => setOpen(false)}>{t.how}</Link>
            <Link prefetch={false} href={`${base}/about`} onClick={() => setOpen(false)}>{isRtl ? "عن بيلد" : "About Build"}</Link>
            <Link prefetch={false} href={`${base}/track-request`} onClick={() => setOpen(false)}>{t.track}</Link>
            <Link prefetch={false} href={`${base}/register`} onClick={() => setOpen(false)}>{t.features[3].link}</Link>
          </div>
        </div>
      )}
    </div>
  );
}
