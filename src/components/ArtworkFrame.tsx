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
 * Photographic content only. The ornamental frame belongs to the outer
 * card, not to this image. Never crop the client's original photography.
 */
export default function ArtworkFrame({
  src, alt, sizes = '(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 25vw',
  priority = false, className = '', label, aspect = 'portrait', maxHeight = 360,
}: ArtworkFrameProps) {
  return (
    <figure className={`min-w-0 w-full ${className}`}>
      <div
        className={`relative mx-auto w-full overflow-hidden bg-[#071318] ${aspect === 'square' ? 'aspect-square' : 'aspect-[3/4]'}`}
        style={{ maxWidth: maxHeight * (aspect === 'square' ? 1 : 0.75), maxHeight }}
      >
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes}
          className="object-contain object-center" />
      </div>
      {label && <figcaption className="px-2 pb-1 pt-3 text-center font-serif text-base text-[#ebd5aa]">{label}</figcaption>}
    </figure>
  );
}
