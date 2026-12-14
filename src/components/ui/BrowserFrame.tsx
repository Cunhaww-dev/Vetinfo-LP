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
    className={`overflow-hidden rounded-2xl bg-surface shadow-[0_0_2px_rgba(145,158,171,0.2),0_24px_48px_-12px_rgba(0,53,51,0.28)] ring-1 ring-border-medium ${className}`}
  >
    <div
      aria-hidden="true"
      className="flex h-8 items-center gap-1.5 border-b border-border bg-grey-100 px-3.5"
    >
      <span className="h-2.5 w-2.5 rounded-full bg-grey-400" />
      <span className="h-2.5 w-2.5 rounded-full bg-grey-400" />
      <span className="h-2.5 w-2.5 rounded-full bg-grey-400" />
      <span className="ml-3 h-4 flex-1 max-w-56 rounded-full bg-grey-200" />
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
