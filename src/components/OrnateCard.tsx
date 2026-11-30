import Image from 'next/image';
import type { ReactNode } from 'react';

type OrnateCardProps = {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

/** The supplied EV ornament frames the ENTIRE card, including copy. */
export default function OrnateCard({ children, className = '', contentClassName = '' }: OrnateCardProps) {
  return (
    <article className={`relative isolate min-w-0 overflow-hidden bg-[#091a20] ${className}`}>
      <Image
        src="/brand/ev-moldura.webp"
        alt=""
        fill
        unoptimized
        sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 object-fill"
      />
      <div className={`relative z-10 flex h-full min-w-0 flex-col px-[11%] py-[12%] ${contentClassName}`}>
        {children}
      </div>
    </article>
  );
}
