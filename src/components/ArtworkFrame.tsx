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
};

/**
 * Fit the ornate EV moulding to the source photo's actual aspect ratio.
 * The portrait is fully visible; frame and photograph always share the
 * same responsive geometry, with no overhanging horizontal bars.
 */
export default function ArtworkFrame({
  src, alt, sizes = '(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 25vw',
  priority = false, className = '', label, aspect = 'portrait',
}: ArtworkFrameProps) {
  const [measured, setMeasured] = useState<{ src: string; ratio: number } | null>(null);
  const ratio = measured?.src === src ? measured.ratio : aspect === 'square' ? 1 : 3 / 4;

  return (
    <figure className={`min-w-0 ${className}`}>
      <div
        className="relative mx-auto w-full overflow-hidden bg-[#071318]"
        style={{ aspectRatio: String(ratio) }}
      >
        <div className="absolute inset-[7.5%] overflow-hidden bg-[#0b1a20]">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-contain object-center"
            onLoad={(event) => {
              const img = event.currentTarget;
              if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                const nextRatio = img.naturalWidth / img.naturalHeight;
                setMeasured(current =>
                  current?.src === src && Math.abs(current.ratio - nextRatio) < 0.001
                    ? current
                    : { src, ratio: nextRatio }
                );
              }
            }}
          />
        </div>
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
