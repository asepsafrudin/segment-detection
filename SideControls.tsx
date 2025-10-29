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

// Fix: Import useSetAtom to handle state setting separately.
import {useAtom, useSetAtom} from 'jotai';
import React, {useState} from 'react';
import {
  BumpSessionAtom,
  DrawModeAtom,
  ImageSentAtom,
  ImageSrcAtom,
  IsUploadedImageAtom,
  PdfFileAtom,
  SourceFilenameAtom,
} from './atoms';
import {CameraView} from './CameraView';
import {useResetState} from './hooks';

export function SideControls() {
  // Fix: Use useSetAtom for write-only state to resolve typing issue.
  const setImageSrc = useSetAtom(ImageSrcAtom);
  const setPdfFile = useSetAtom(PdfFileAtom);
  const setSourceFilename = useSetAtom(SourceFilenameAtom);
  const [drawMode, setDrawMode] = useAtom(DrawModeAtom);
  const [, setIsUploadedImage] = useAtom(IsUploadedImageAtom);
  const [, setBumpSession] = useAtom(BumpSessionAtom);
  const [, setImageSent] = useAtom(ImageSentAtom);
  const resetState = useResetState();
  const [isCameraViewOpen, setIsCameraViewOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col gap-3">
        <label className="flex items-center justify-center button bg-[#3B68FF] lg:px-12 !text-white !border-none w-full">
          <input
            className="hidden"
            type="file"
            accept=".jpg, .jpeg, .png, .webp, .pdf"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                resetState();
                setSourceFilename(file.name);
                if (file.type === 'application/pdf') {
                  setPdfFile(file);
                  setImageSrc(null);
                } else {
                  const reader = new FileReader();
                  reader.onload = (e) => {
                    setImageSrc(e.target?.result as string);
                    setPdfFile(null); // Clear PDF state if image is uploaded
                  };
                  reader.readAsDataURL(file);
                }
                setIsUploadedImage(true);
                setImageSent(false);
                setBumpSession((prev) => prev + 1);
              }
            }}
          />
          <div className="lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" x2="12" y1="3" y2="15" />
            </svg>
          </div>
          <div className="hidden lg:inline">Upload an image or PDF</div>
        </label>
        <button
          className="flex items-center justify-center button w-full"
          onClick={() => setIsCameraViewOpen(true)}>
          <div className="lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round">
              <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
              <circle cx="12" cy="13" r="3" />
            </svg>
          </div>
          <div className="hidden lg:inline">Take a photo</div>
        </button>
        <div className="hidden">
          <button
            className="button flex gap-3 justify-center items-center"
            onClick={() => {
              setDrawMode(!drawMode);
            }}>
            <div className="text-lg"> 🎨</div>
            <div>Draw on image</div>
          </button>
        </div>
      </div>
      {isCameraViewOpen && (
        <CameraView
          onClose={() => setIsCameraViewOpen(false)}
          onPhotoTaken={(imageDataUrl) => {
            resetState();
            const timestamp = new Date().toISOString();
            setSourceFilename(`camera-${timestamp}.png`);
            setImageSrc(imageDataUrl);
            setPdfFile(null);
            setIsUploadedImage(true);
            setImageSent(false);
            setBumpSession((prev) => prev + 1);
            setIsCameraViewOpen(false);
          }}
        />
      )}
    </>
  );
}