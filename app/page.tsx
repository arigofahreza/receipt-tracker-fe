'use client';

import React, { useState } from 'react';
import UploadCard from '../components/UploadCard';
import CameraCapture from '../components/CameraCapture';
import ImagePreview from '../components/ImagePreview';
import Button from '../components/Button';
import { uploadToWebhook } from '../lib/upload';
import { UploadSource } from '../types/upload';

export default function HomePage() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [source, setSource] = useState<UploadSource | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleImageSelect = (file: File, src: UploadSource) => {
    setSelectedImage(file);
    setImageSrc(URL.createObjectURL(file));
    setSource(src);
    setMessage(null);
  };

  const handleUpload = async () => {
    if (!selectedImage || !source) return;
    setUploading(true);
    setMessage(null);
    try {
      const payload = {
        file: selectedImage,
        source,
        timestamp: Date.now(),
      };
      // Use environment variable or default placeholder
      const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || 'YOUR_N8N_WEBHOOK_URL';
      const response = await uploadToWebhook(payload, webhookUrl);
      if (response.ok) {
        setMessage('Upload successful!');
        setSelectedImage(null);
        setImageSrc(null);
        setSource(null);
      } else {
        setMessage('Upload failed. Please try again.');
      }
    } catch (error) {
      setMessage('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setImageSrc(null);
    setSource(null);
    setMessage(null);
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-200 p-8 flex flex-col items-center">
        {/* Header */}
        <header className="w-full flex flex-col items-center mb-8">
          <img
            src="https://images.unsplash.com/vector-1751812979014-01e8f8144baf?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Receipt Tracker Logo"
            className="w-40 h-40 rounded-2xl mb-4"
          />
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Receipt Tracker</h1>
          <p className="text-gray-500 text-sm text-center mt-2 font-medium">
            Upload or capture your receipt instantly
          </p>
        </header>

        {/* Upload Section */}
        <div className="w-full mb-6">
          <UploadCard
            onImageSelect={(file) => handleImageSelect(file, 'upload')}
            disabled={uploading}
          />
        </div>

        {/* Camera Section */}
        <div className="w-full mb-6">
          <CameraCapture
            onCapture={(file) => handleImageSelect(file, 'camera')}
            disabled={uploading}
          />
        </div>

        {/* Image Preview */}
        {imageSrc && (
          <div className="w-full mb-6">
            <ImagePreview src={imageSrc} onRemove={handleRemoveImage} />
          </div>
        )}

        {/* Action Button */}
        <div className="w-full flex justify-center">
          <Button
            onClick={handleUpload}
            disabled={!selectedImage || uploading}
            loading={uploading}
          >
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
            Upload & Process
          </Button>
        </div>

        {/* Message */}
        {message && (
          <div className={`mt-6 p-4 w-full rounded-xl text-center text-sm font-semibold transition-all ${
            message.includes('successful') 
              ? 'bg-green-50 text-green-700 border border-green-100' 
              : 'bg-red-50 text-red-700 border border-red-100'
          }`}>
            {message}
          </div>
        )}
      </div>
    </main>
  );
}
