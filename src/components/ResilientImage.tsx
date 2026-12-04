import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'plumbing',
  fallbackTitle = 'LPE Plumbing & Heating',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary-soft via-surface-subtle to-secondary-soft text-primary p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-[8px] bg-primary text-on-primary flex items-center justify-center">
          <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
            {fallbackIcon}
          </span>
        </div>
        <span className="font-title text-title-md text-primary">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
