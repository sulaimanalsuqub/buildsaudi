import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

/**
 * 4:3 photo frame. Pass a static import so Next generates the blur placeholder.
 * Placeholders live in public/images/placeholders until real photos arrive (docs/design-system/PHOTO-SHOTLIST.md).
 */
export function PhotoSlot({
  src,
  alt,
  caption,
  sizes = "(min-width: 1024px) 560px, 100vw",
  priority,
}: {
  src: StaticImageData;
  alt: string;
  caption?: ReactNode;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <figure className="ds-photo">
      <div className="ds-photo__frame">
        <Image src={src} alt={alt} fill sizes={sizes} placeholder="blur" priority={priority} />
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
