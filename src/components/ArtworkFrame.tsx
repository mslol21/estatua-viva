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
 * by its parent card, outside the frame.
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
        <div className="absolute inset-x-[10%] inset-y-[9%] overflow-hidden bg-[#071318]">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-contain object-center"
          />
        </div>
        <Image
          src="/brand/ev-moldura.webp"
          alt=""
          aria-hidden="true"
          fill
          unoptimized
          sizes={sizes}
          className="pointer-events-none absolute inset-0 z-10 object-fill"
        />
      </div>
      {label && (
        <figcaption className="mt-3 text-center font-serif text-base leading-snug text-[#ebd5aa]">
          {label}
        </figcaption>
      )}
    </figure>
  );
}
