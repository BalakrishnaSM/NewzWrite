import React, { useRef, useState } from 'react';
import Webcam from 'react-webcam';
import { Camera, RefreshCcw, X } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function CameraModal() {
  const { isCameraModalOpen, toggleCameraModal } = useStore();
  const webcamRef = useRef<Webcam>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');

  const capture = () => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      // Handle the captured image
      console.log('Captured:', imageSrc);
      toggleCameraModal();
    }
  };

  const toggleCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  if (!isCameraModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-black z-50">
      <div className="relative h-full">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          videoConstraints={{
            facingMode,
            aspectRatio: 16/9,
          }}
          className="w-full h-full object-cover"
        />

        <div className="absolute bottom-0 inset-x-0 p-6 flex justify-between items-center">
          <button
            onClick={toggleCamera}
            className="p-3 bg-white/20 rounded-full backdrop-blur-sm"
          >
            <RefreshCcw className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={capture}
            className="p-6 bg-white rounded-full"
          >
            <Camera className="w-8 h-8 text-blue-600" />
          </button>

          <button
            onClick={toggleCameraModal}
            className="p-3 bg-white/20 rounded-full backdrop-blur-sm"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}