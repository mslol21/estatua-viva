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
  inCard?: boolean;
};

/**
 * EV's authentic ornamental frame belongs to the photograph only.
 * The photo is fully visible inside the central opening; text is rendered
 * by its parent card, outside the frame. The supplied image contains transparent\n * padding; the overlay is scaled to its actual alpha bounds to meet the\n * dark media canvas edges (source artwork: 900x1200).
 */
export default function ArtworkFrame({
  src, alt, sizes = '(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 25vw',
  priority = false, className = '', label, maxHeight,
}: ArtworkFrameProps) {
  return (
    <figure className={`w-full min-w-0 ${className}`}>
      <div
        className="relative mx-auto aspect-[3/4] w-full max-w-full overflow-hidden bg-[#071318]"
        style={maxHeight ? { maxWidth: maxHeight * 0.75 } : undefined}
      >
        <div className="absolute inset-[5%] overflow-hidden bg-[#071318]">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-contain object-center"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
          <Image
            src="/brand/ev-moldura.webp"
            alt=""
            fill
            unoptimized
            sizes={sizes}
            className="object-fill"
            style={{ transform: "translateY(1.75%) scale(1.136, 1.286)" }}
          />
        </div>
      </div>
      {label && (
        <figcaption className="mt-3 text-center font-serif text-base leading-snug text-[#ebd5aa]">
          {label}
        </figcaption>
      )}
    </figure>
  );
}
