import React from 'react';

interface BoundingBoxProps {
  active?: boolean;
  showOnHover?: boolean;
  dimensionLabel?: string;
  frameName?: string;
  children: React.ReactNode;
  className?: string;
}

export const BoundingBox: React.FC<BoundingBoxProps> = ({
  active = false,
  showOnHover = false,
  dimensionLabel,
  frameName,
  children,
  className = '',
}) => {
  const visibilityClass = active
    ? 'opacity-100'
    : showOnHover
      ? 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
      : 'opacity-0';

  return (
    <div className={`relative group ${className}`}>
      {frameName && (
        <div
          className={`pointer-events-none absolute -top-5 left-0 flex items-center gap-1 font-mono text-[10px] font-medium text-[#0D99FF] transition-opacity duration-150 ${visibilityClass}`}
        >
          <span>{frameName}</span>
        </div>
      )}

      {children}

      {/* Selection Border & 4 Corner Resize Handles */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border-[1.5px] border-[#0D99FF] rounded-[inherit] transition-opacity duration-150 ${visibilityClass}`}
      >
        <span className="absolute -top-[4.5px] -left-[4.5px] w-2 h-2 bg-[#FFFFFF] border-[1.5px] border-[#0D99FF]" />
        <span className="absolute -top-[4.5px] -right-[4.5px] w-2 h-2 bg-[#FFFFFF] border-[1.5px] border-[#0D99FF]" />
        <span className="absolute -bottom-[4.5px] -left-[4.5px] w-2 h-2 bg-[#FFFFFF] border-[1.5px] border-[#0D99FF]" />
        <span className="absolute -bottom-[4.5px] -right-[4.5px] w-2 h-2 bg-[#FFFFFF] border-[1.5px] border-[#0D99FF]" />
      </div>

      {dimensionLabel && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-[3px] bg-[#0D99FF] text-[#FFFFFF] font-mono text-[10px] font-semibold leading-none whitespace-nowrap transition-opacity duration-150 ${visibilityClass}`}
        >
          {dimensionLabel}
        </div>
      )}
    </div>
  );
};
