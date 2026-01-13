import React, { useRef } from 'react';

interface UploadCardProps {
  onImageSelect: (file: File) => void;
  disabled?: boolean;
}

const UploadCard: React.FC<UploadCardProps> = ({ onImageSelect, disabled }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onImageSelect(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    if (disabled) return;
    const file = e.dataTransfer.files?.[0];
    if (file) onImageSelect(file);
  };

  return (
    <div className="w-full">
      <label
        htmlFor="file-upload"
        className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl p-10 bg-gray-50 cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition-all group"
        onDrop={handleDrop}
        onDragOver={e => e.preventDefault()}
        tabIndex={0}
        aria-label="Upload your receipt"
      >
        <div className="bg-blue-100 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
          <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5-5m0 0l5 5m-5-5v12" />
          </svg>
        </div>
        <span className="font-bold text-gray-800 text-lg">Upload receipt</span>
        <span className="text-xs font-semibold text-gray-400 mt-1 uppercase tracking-wider">PNG, JPG up to 10MB</span>
        <input
          id="file-upload"
          ref={inputRef}
          type="file"
          accept="image/png, image/jpeg"
          className="hidden"
          onChange={handleFileChange}
          disabled={disabled}
        />
      </label>
    </div>
  );
};

export default UploadCard;
