import Image from 'next/image';
import type { ReactNode } from 'react';

type OrnateCardProps = {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  variant?: "portrait" | "fluid";
};

/**
 * Full-card EV portrait frame. Its gold top/bottom rails sit inside the PNG,
 * so all content is confined to the safe interior (including captions).
 * The card uses the same 3:4 ratio as the original decorative artwork.
 */
export default function OrnateCard({ children, className = '', contentClassName = '', variant = 'portrait' }: OrnateCardProps) {
  return (
    <article className={`relative isolate w-full min-w-0 overflow-hidden bg-[#091a20] ${variant === "portrait" ? "aspect-[3/4]" : "min-h-[640px]"} ${className}`}>
      <Image
        src="/brand/ev-moldura.webp"
        alt=""
        fill
        unoptimized
        sizes="(max-width: 639px) 90vw, (max-width: 1023px) 48vw, 25vw"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 object-fill"
      />
      <div className={`${variant === "portrait" ? "absolute inset-x-[15%] bottom-[20%] top-[16%]" : "relative mx-[15%] my-0 py-[105px]"} z-10 flex min-h-0 flex-col gap-2 ${contentClassName}`}>
        {children}
      </div>
    </article>
  );
}
