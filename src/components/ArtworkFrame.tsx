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
 * Image-only display; ornamental trim is positioned on the outer card.
 * inCard fills the available image slot without cropping the photo.
 */
export default function ArtworkFrame({
  src, alt, sizes = '(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 25vw',
  priority = false, className = '', label, aspect = 'portrait', maxHeight = 360,
  inCard = false,
}: ArtworkFrameProps) {
  return (
    <figure className={`min-w-0 w-full ${inCard ? 'flex min-h-0 flex-1 flex-col' : ''} ${className}`}>
      <div
        className={`relative mx-auto w-full overflow-hidden bg-[#071318] ${inCard ? 'min-h-0 flex-1' : aspect === 'square' ? 'aspect-square' : 'aspect-[3/4]'}`}
        style={inCard ? undefined : { maxWidth: maxHeight * (aspect === 'square' ? 1 : 0.75), maxHeight }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-contain object-center"
        />
      </div>
      {label && (
        <figcaption className="shrink-0 text-center font-serif text-[clamp(0.85rem,1.3vw,1.1rem)] leading-snug text-[#ebd5aa]">
          {label}
        </figcaption>
      )}
    </figure>
  );
}
