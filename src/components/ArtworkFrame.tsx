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
 * Displays the unmodified original photo behind the authentic EV ornate frame.
 * Both images have separate layers so the transparent PNG/WebP overlay is always
 * rendered by Next Image instead of relying on a CSS background utility.
 */
export default function ArtworkFrame({
  src, alt, sizes = '(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 25vw',
  priority = false, className = '', label,
}: ArtworkFrameProps) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#071318]">
        <div className="absolute inset-[10%] z-0 overflow-hidden bg-[#0b1a20]">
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
