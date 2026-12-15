import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  figureNumber?: string;
  aspectClass?: string;
  className?: string;
  darkSurface?: boolean;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  figureNumber,
  aspectClass = 'aspect-[16/9]',
  className = '',
  darkSurface = false,
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-lg border ${
          darkSurface
            ? 'border-[#253655] bg-[#131D31]'
            : 'border-slate-200 bg-slate-100'
        } ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center p-8 text-center ${
              darkSurface
                ? 'bg-gradient-to-br from-[#131D31] via-[#0F172A] to-[#1E293B]'
                : 'bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50/60'
            }`}
          >
            <svg
              aria-hidden="true"
              className={`mb-3 h-8 w-8 ${darkSurface ? 'text-slate-400' : 'text-slate-400'}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path d="M3 15l5-5 4 4 3-3 6 6" />
              <circle cx="8.5" cy="8.5" r="1.5" />
            </svg>
            <p
              className={`max-w-xs text-sm font-medium ${
                darkSurface ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {alt}
            </p>
          </div>
        )}
      </div>
      {(caption || figureNumber) && (
        <figcaption
          className={`mt-3 flex flex-wrap items-baseline gap-x-2 text-xs leading-relaxed ${
            darkSurface ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          {figureNumber && (
            <span
              className={`font-mono font-medium ${
                darkSurface ? 'text-[#FBBF24]' : 'text-slate-700'
              }`}
            >
              {figureNumber}
            </span>
          )}
          {figureNumber && caption && <span aria-hidden="true">—</span>}
          {caption && (
            <span className={`font-serif italic ${darkSurface ? 'text-slate-300' : 'text-slate-600'}`}>
              {caption}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
