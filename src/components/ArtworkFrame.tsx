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
  src, alt, sizes = '(max-width: 639px) 52vw, (max-width: 1023px) 28vw, 238px',
  priority = false, className = '', label, aspect = 'portrait', maxHeight,
  objectPosition = 'center',
}: ArtworkFrameProps) {
  // O vão interno da fotografia ocupa 64% da largura da moldura (~238px no mobile e grids).
  const innerPhotoSizes = '(max-width: 640px) 52vw, (max-width: 1024px) 28vw, 238px';
  const frameOverlaySizes = '(max-width: 640px) 53vw, (max-width: 1024px) 36vw, 372px';

  return (
    <figure className={`w-full min-w-0 ${className}`}>
      <div
        className="relative mx-auto aspect-[4/5] w-full max-w-full overflow-hidden rounded-[2rem] shadow-[0_12px_36px_rgba(0,0,0,.45)]"
        style={maxHeight ? { maxWidth: maxHeight * 0.8 } : undefined}
      >
        {/* The photograph sits in the background (z-0), tucked behind the golden frame opening */}
        <div className="absolute inset-x-[18%] top-[16%] bottom-[21.5%] overflow-hidden">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={innerPhotoSizes || sizes}
            className="object-cover"
            style={objectPosition ? { objectPosition } : undefined}
          />
        </div>

        {/* The complete official museum frame overlay (z-10): dark marble, 3D gold filigree, EV monogram, ivory mat and outer bevel sit ON TOP of the photograph */}
        <Image
          src="/brand/ev-moldura-completa.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes={frameOverlaySizes}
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
