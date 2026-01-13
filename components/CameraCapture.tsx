import React, { useRef, useState, useEffect } from 'react';

interface CameraCaptureProps {
  onCapture: (file: File) => void;
  disabled?: boolean;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, disabled }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [captured, setCaptured] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    setError(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError('Camera access denied or unavailable.');
    }
  };

  const handleCapture = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg');
      setCaptured(dataUrl);
      canvas.toBlob(blob => {
        if (blob) {
          const file = new File([blob], `camera-${Date.now()}.jpg`, { type: 'image/jpeg' });
          onCapture(file);
        }
      }, 'image/jpeg');
    }
  };

  const handleRetake = () => {
    setCaptured(null);
    startCamera();
  };

  return (
    <div className="w-full flex flex-col items-center">
      {!stream && !captured && (
        <button
          className="bg-gray-50 text-gray-700 border border-gray-200 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-100 transition-all shadow-sm"
          onClick={startCamera}
          disabled={disabled}
        >
          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15a2.25 2.25 0 002.25-2.25V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
          </svg>
          Open Camera
        </button>
      )}
      {error && <div className="text-red-500 text-sm mb-4 font-medium px-4 py-2 bg-red-50 border border-red-100 rounded-lg">{error}</div>}
      {stream && !captured && (
        <div className="relative w-full flex flex-col items-center group">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="rounded-2xl shadow-lg w-full max-h-72 object-cover border-4 border-white"
          />
          <button
            className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-blue-600 rounded-full p-4 shadow-2xl hover:scale-110 active:scale-95 transition-all border-4 border-blue-50"
            onClick={handleCapture}
            aria-label="Capture photo"
            disabled={disabled}
          >
            <div className="w-8 h-8 rounded-full border-4 border-blue-600 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-blue-600"></div>
            </div>
          </button>
        </div>
      )}
      {captured && (
        <div className="w-full flex flex-col items-center">
          <div className="relative group">
            <img src={captured} alt="Captured" className="rounded-2xl shadow-lg max-h-72 object-cover border-4 border-white" />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex items-center justify-center">
              <button
                className="bg-white/90 text-gray-900 px-4 py-2 rounded-lg font-bold shadow-lg"
                onClick={handleRetake}
              >
                Retake
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CameraCapture;
