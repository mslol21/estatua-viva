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
 * Shared Estátua Viva gallery art direction:
 * deep-green outer bevel, champagne-gold edge, ivory gallery mat,
 * and the authentic EV ornamental overlay. The photograph is never
 * baked into the frame asset and remains fully visible (object-contain).
 * Captions belong outside the frame.
 */
export default function ArtworkFrame({
  src, alt, sizes = '(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 25vw',
  priority = false, className = '', label, aspect = 'portrait', maxHeight,
}: ArtworkFrameProps) {
  return (
    <figure className={`w-full min-w-0 ${className}`}>
      <div
        className="relative mx-auto w-full max-w-full rounded-[1.5rem] border border-[#98713a] bg-[#072127] p-[5%] shadow-[0_8px_24px_rgba(0,0,0,.3),inset_0_1px_0_rgba(255,230,173,.2)]"
        style={maxHeight ? { maxWidth: maxHeight * 0.75 } : undefined}
      >
        <div className="rounded-[1.15rem] border-[3px] border-[#b18a46] bg-gradient-to-br from-[#f3e6c8] via-[#dfcfac] to-[#faf0d9] p-[5%] shadow-[inset_0_2px_8px_rgba(65,40,18,.25),0_3px_12px_rgba(0,0,0,.35)]">
          <div className={`relative w-full overflow-hidden rounded-[.35rem] border border-[#a77b38] bg-[#071318] ${aspect === 'square' ? 'aspect-square' : 'aspect-[3/4]'}`}>
            <div className="absolute inset-[7%] overflow-hidden bg-[#071318]">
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
              sizes={sizes}
              className="pointer-events-none absolute inset-0 z-10 object-fill"
            />
          </div>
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
