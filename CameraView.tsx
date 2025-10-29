/* tslint:disable */
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Copyright 2025 Google LLC

// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at

//     https://www.apache.org/licenses/LICENSE-2.0

// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import React, {useCallback, useEffect, useRef, useState} from 'react';

interface CameraViewProps {
  onClose: () => void;
  onPhotoTaken: (dataUrl: string) => void;
}

export function CameraView({onClose, onPhotoTaken}: CameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const startCamera = useCallback(async () => {
    try {
      // Prioritize back camera
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {facingMode: 'environment'},
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      alert('Could not access the camera. Please check permissions.');
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    startCamera();

    // Cleanup function
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once on mount

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current && stream) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/png');
        setCapturedImage(dataUrl);
        // Stop the camera stream after capturing
        stream.getTracks().forEach((track) => track.stop());
        setStream(null);
      }
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
    startCamera();
  };

  const handleUsePhoto = () => {
    if (capturedImage) {
      onPhotoTaken(capturedImage);
    }
  };

  return (
    <div className="camera-overlay">
      <canvas ref={canvasRef} style={{display: 'none'}} />
      {capturedImage ? (
        <img src={capturedImage} alt="Captured" className="camera-preview" />
      ) : (
        <video ref={videoRef} autoPlay playsInline className="camera-video" />
      )}
      <div className="camera-controls">
        {capturedImage ? (
          <>
            <button onClick={handleRetake} className="camera-button secondary">
              Retake
            </button>
            <button onClick={handleUsePhoto} className="camera-button primary">
              Use Photo
            </button>
          </>
        ) : (
          <>
            <button
              onClick={onClose}
              className="camera-button secondary"
              style={{position: 'absolute', left: '2rem'}}>
              Cancel
            </button>
            <button onClick={handleCapture} className="camera-shutter"></button>
          </>
        )}
      </div>
    </div>
  );
}
