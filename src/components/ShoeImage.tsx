import { useEffect, useState } from 'react';
import { FALLBACK_SHOE_IMAGE } from '../data/fallbackProducts';

interface ShoeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ShoeImage({ src, alt, className = '' }: ShoeImageProps) {
  const [currentSrc, setCurrentSrc] = useState<string>(src || FALLBACK_SHOE_IMAGE);
  const [failedCompletely, setFailedCompletely] = useState(false);

  useEffect(() => {
    setCurrentSrc(src || FALLBACK_SHOE_IMAGE);
    setFailedCompletely(false);
  }, [src]);

  if (failedCompletely) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-[#F2F2F4] p-6 text-center text-[#52525B] ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 64 40"
          className="mb-2 h-10 w-14 text-[#A1A1AA]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <path d="M6 28c0 3 2.5 5 5.5 5h42c2.5 0 4.5-1.5 4.5-4s-2-4-5-4.5c-7-1-12-4.5-17-10.5l-4 3.5c-3 2-7 2.5-11 1L14 14l-5 8c-2 2.2-3 4-3 6Z" />
          <path d="M6 30h51" />
        </svg>
        <span className="text-xs font-medium text-[#52525B]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => {
        if (currentSrc !== FALLBACK_SHOE_IMAGE) {
          setCurrentSrc(FALLBACK_SHOE_IMAGE);
        } else {
          setFailedCompletely(true);
        }
      }}
      className={className}
    />
  );
}
