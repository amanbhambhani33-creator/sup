import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export default function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
  fallbackLabel,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#F5F8FC] border border-[#E7ECF2] ${aspectClass} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F5F8FC] via-white to-[#E7ECF2] p-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E7ECF2] bg-white text-[#168DDA]">
            <ImageIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="max-w-xs text-sm font-medium text-[#101D35]">
            {fallbackLabel || alt}
          </p>
        </div>
      )}
    </div>
  );
}
