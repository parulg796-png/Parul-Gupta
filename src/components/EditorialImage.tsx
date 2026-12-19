import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackTone?: 'light' | 'dark';
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackTone = 'light',
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const isDark = fallbackTone === 'dark';
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-8 text-center ${
          isDark
            ? 'bg-gradient-to-br from-[#161922] via-[#10131B] to-[#0C0E14] text-slate-300'
            : 'bg-gradient-to-br from-[#EEF0F4] via-[#E8EBF0] to-[#DFE4EC] text-[#333A48]'
        } ${className}`}
      >
        <ImageOff className="h-6 w-6 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-display text-base tracking-tight">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
