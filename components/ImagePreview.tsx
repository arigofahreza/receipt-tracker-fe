import React from 'react';

interface ImagePreviewProps {
  src: string;
  alt?: string;
  onRemove?: () => void;
}

const ImagePreview: React.FC<ImagePreviewProps> = ({ src, alt = 'Preview', onRemove }) => (
  <div className="relative w-full flex flex-col items-center">
    <div className="relative group">
      <img
        src={src}
        alt={alt}
        className="rounded-2xl shadow-lg max-h-72 object-cover border-4 border-white"
      />
      {onRemove && (
        <button
          className="absolute -top-2 -right-2 bg-white text-red-500 rounded-full p-2 shadow-xl border border-gray-100 hover:bg-red-50 hover:scale-110 transition-all"
          onClick={onRemove}
          aria-label="Remove image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  </div>
);

export default ImagePreview;
