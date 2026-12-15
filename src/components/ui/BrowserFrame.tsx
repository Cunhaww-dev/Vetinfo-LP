import Image from 'next/image';

interface BrowserFrameProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

// Moldura de navegador para as capturas do sistema (1600x1000).
export const BrowserFrame = ({
  src,
  alt,
  priority = false,
  className = '',
}: BrowserFrameProps) => (
  <figure
    className={`overflow-hidden rounded-xl border border-line bg-surface shadow-[0_30px_60px_-30px_rgba(15,46,43,0.35)] ${className}`}
  >
    <div
      aria-hidden="true"
      className="flex h-8 items-center gap-1.5 border-b border-line bg-surface px-3.5"
    >
      <span className="h-2.5 w-2.5 rounded-full bg-line" />
      <span className="h-2.5 w-2.5 rounded-full bg-line" />
      <span className="h-2.5 w-2.5 rounded-full bg-line" />
      <span className="ml-3 h-4 max-w-56 flex-1 rounded-full bg-mint" />
    </div>
    <Image
      src={src}
      alt={alt}
      width={1600}
      height={1000}
      priority={priority}
      sizes="(min-width: 1024px) 720px, 100vw"
      className="block h-auto w-full"
    />
  </figure>
);
