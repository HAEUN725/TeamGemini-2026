import React, { useEffect, useRef, useState } from 'react';
import { SpecimenId } from '../../types/designTest';

interface SpecimenRendererProps {
  specimenId: SpecimenId;
  imageUrl: string;
  alt?: string;
}

export const SpecimenRenderer: React.FC<SpecimenRendererProps> = ({
  specimenId,
  imageUrl,
  alt,
}) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    } else {
      setImgLoaded(false);
    }
  }, [imageUrl]);

  return (
    <div className="relative w-full h-full bg-[#EAEAE5] overflow-hidden">
      {!imgLoaded && <div className="absolute inset-0 bg-[#EAEAE5]" aria-hidden="true" />}
      <img
        ref={imgRef}
        key={imageUrl}
        src={imageUrl}
        alt={alt ?? `디자인 시안 ${specimenId.toUpperCase()}`}
        referrerPolicy="no-referrer"
        onLoad={() => setImgLoaded(true)}
        className={`w-full h-full object-cover block transition-opacity duration-200 ${
          imgLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
