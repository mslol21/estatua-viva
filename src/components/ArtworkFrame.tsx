'use client';

import { useState } from 'react';
import Image from 'next/image';

type ArtworkFrameProps = {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  label?: string;
  aspect?: 'portrait' | 'square';
  maxHeight?: number;
};

/**
 * Photo and ornament occupy the exact same canvas.
 * The width is capped from the original photo aspect ratio so portrait
 * photographs cannot grow taller than their card or featured-hero area.
 */
export default function ArtworkFrame({
  src, alt, sizes = '(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 25vw',
  priority = false, className = '', label, aspect = 'portrait', maxHeight = 420,
}: ArtworkFrameProps) {
  const [measured, setMeasured] = useState<{ src: string; ratio: number } | null>(null);
  const ratio = measured?.src === src ? measured.ratio : aspect === 'square' ? 1 : 3 / 4;
  const isMeasured = measured?.src === src;

  return (
    <figure className={`min-w-0 w-full ${className}`}>
      <div
        className="relative mx-auto w-full overflow-hidden bg-[#071318]"
        style={{
          aspectRatio: String(ratio),
          maxWidth: `${Math.round(maxHeight * ratio)}px`,
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={isMeasured ? 'object-cover object-center' : 'object-contain object-center'}
          onLoad={event => {
            const image = event.currentTarget;
            if (image.naturalWidth && image.naturalHeight) {
              const nextRatio = image.naturalWidth / image.naturalHeight;
              setMeasured(current =>
                current?.src === src && Math.abs(current.ratio - nextRatio) < 0.001
                  ? current : { src, ratio: nextRatio }
              );
            }
          }}
        />
        <Image
          src="/brand/ev-moldura.webp"
          alt=""
          fill
          unoptimized
          sizes={sizes}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 object-fill"
        />
      </div>
      {label && (
        <figcaption className="px-2 pb-1 pt-3 text-center font-serif text-base text-[#ebd5aa]">
          {label}
        </figcaption>
      )}
    </figure>
  );
}
