import Image from 'next/image';

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
}

// Moldura de celular para as capturas da área do tutor (780x1688).
export const PhoneFrame = ({ src, alt, className = '' }: PhoneFrameProps) => (
  <figure
    className={`overflow-hidden rounded-[2.25rem] border-[7px] border-ink bg-ink shadow-[0_30px_60px_-30px_rgba(15,46,43,0.5)] ${className}`}
  >
    <Image
      src={src}
      alt={alt}
      width={780}
      height={1688}
      sizes="280px"
      className="block h-auto w-full rounded-[1.75rem]"
    />
  </figure>
);
