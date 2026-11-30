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
  objectPosition?: string;
};

/**
 * Shared Estátua Viva gallery art direction:
 * Official EV museum frame template with deep-green outer card,
 * ivory gallery mat, dark marble background, and 3D embossed gold filigree with EV monogram.
 * The photograph is placed precisely inside the inner golden frame opening,
 * without spilling out, cropping faces, or covering the ornamental borders.
 */
export default function ArtworkFrame({
  src, alt, sizes = '(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 25vw',
  priority = false, className = '', label, aspect = 'portrait', maxHeight,
  objectPosition = 'center',
}: ArtworkFrameProps) {
  return (
    <figure className={`w-full min-w-0 ${className}`}>
      <div
        className="relative mx-auto aspect-[4/5] w-full max-w-full overflow-hidden rounded-[2rem] shadow-[0_12px_36px_rgba(0,0,0,.45)]"
        style={maxHeight ? { maxWidth: maxHeight * 0.8 } : undefined}
      >
        {/* The entire photograph fits inside the inner golden frame; portrait and landscape originals are not cropped */}
        <div className="absolute inset-x-[19.3%] bottom-[22.4%] top-[16.9%] overflow-hidden bg-[#071318]">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-contain"
            style={objectPosition ? { objectPosition } : undefined}
          />
        </div>

        {/* The complete official museum frame overlay: dark marble, 3D gold filigree, EV monogram, ivory mat and outer bevel */}
        <Image
          src="/brand/ev-moldura-completa.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes={sizes}
          className="pointer-events-none absolute inset-0 z-10 object-fill select-none"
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
