import Image from 'next/image';

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
}

// Moldura de celular para as capturas da área do tutor (780x1688).
export const PhoneFrame = ({ src, alt, className = '' }: PhoneFrameProps) => (
  <figure
    className={`overflow-hidden rounded-[2.25rem] border-[7px] border-grey-800 bg-grey-800 shadow-[0_24px_48px_-12px_rgba(0,53,51,0.4)] ${className}`}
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
