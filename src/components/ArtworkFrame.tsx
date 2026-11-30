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
 * Single artistic frame across all gallery cards.
 * /brand/ev-moldura.webp is a transparent original supplied by the client.
 * The CSS border still works while that static file is being published.
 * The original photograph is never cropped or altered.
 */
export default function ArtworkFrame({
  src, alt, sizes = '(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 25vw',
  priority = false, className = '', label, aspect = 'portrait',
}: ArtworkFrameProps) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[6px] border border-[#d5a653]/70 bg-[#071318] shadow-[0_14px_30px_rgba(0,0,0,0.28)]">
        <div className="absolute inset-[5.8%] overflow-hidden bg-[#0a1b20]">
          <Image src={src} alt={alt} fill priority={priority} sizes={sizes}
            className={aspect === 'square' ? 'object-contain object-center' : 'object-contain object-center'} />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[url('/brand/ev-moldura.webp')] bg-[length:100%_100%] bg-center bg-no-repeat"
        />
      </div>
      {label && <figcaption className="px-2 pb-1 pt-3 text-center font-serif text-base text-[#ebd5aa]">{label}</figcaption>}
    </figure>
  );
}
