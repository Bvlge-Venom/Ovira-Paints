import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackTone?: string;
}

/**
 * Resilient image component that enforces referrerPolicy="no-referrer" and
 * displays a refined architectural fallback surface if loading fails.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTone = '#EFEBF5',
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 text-[#5E556F] ${className}`}
        style={{ backgroundColor: fallbackTone }}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 opacity-50" />
        <span className="text-xs px-4 text-center opacity-75">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};
