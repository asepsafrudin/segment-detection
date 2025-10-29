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
import * as pdfjsLib from 'pdfjs-dist/build/pdf.mjs';
import React, {useEffect} from 'react';
import {Content} from './Content';
import {DetectTypeSelector} from './DetectTypeSelector';
import {ExampleImages} from './ExampleImages';
import {ExtraModeControls} from './ExtraModeControls';
import {PdfControls} from './PdfControls';
import {Prompt} from './Prompt';
import {SideControls} from './SideControls';
import {TopBar} from './TopBar';
import {
  ImageSrcAtom,
  InitFinishedAtom,
  PdfCurrentPageAtom,
  PdfDocProxyAtom,
  PdfFileAtom,
  PdfNumPagesAtom,
} from './atoms';
import {VerificationPanel} from './VerificationPanel';

// Setup PDF.js worker from a reliable CDN
pdfjsLib.GlobalWorkerOptions.workerSrc =
  'https://esm.sh/pdfjs-dist@4.4.168/build/pdf.worker.mjs';

function App() {
  const [initFinished] = useAtom(InitFinishedAtom);
  const [pdfFile] = useAtom(PdfFileAtom);
  const [, setNumPages] = useAtom(PdfNumPagesAtom);
  const [currentPage, setCurrentPage] = useAtom(PdfCurrentPageAtom);
  // Fix: Separate read and write for the atom to resolve typing issue.
  const [pdfDoc] = useAtom(PdfDocProxyAtom);
  const setPdfDoc = useSetAtom(PdfDocProxyAtom);
  // Fix: Use useSetAtom for write-only state to resolve typing issue.
  const setImageSrc = useSetAtom(ImageSrcAtom);

  useEffect(() => {
    if (!window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Effect to load PDF document when a file is selected
  useEffect(() => {
    if (!pdfFile) {
      setPdfDoc(null);
      setNumPages(0);
      return;
    }

    const loadPdf = async () => {
      try {
        const fileReader = new FileReader();
        fileReader.onload = async (event) => {
          const typedarray = new Uint8Array(
            event.target!.result as ArrayBuffer,
          );
          const doc = await pdfjsLib.getDocument(typedarray).promise;
          setPdfDoc(doc);
          setNumPages(doc.numPages);
          setCurrentPage(1);
        };
        fileReader.readAsArrayBuffer(pdfFile);
      } catch (error) {
        console.error('Error loading PDF:', error);
        alert('Failed to load PDF file.');
      }
    };

    loadPdf();
  }, [pdfFile, setNumPages, setCurrentPage, setPdfDoc]);

  // Effect to render the current page to canvas and update imageSrc
  useEffect(() => {
    if (!pdfDoc || !currentPage) return;

    const renderPage = async () => {
      try {
        const page = await pdfDoc.getPage(currentPage);
        const viewport = page.getViewport({scale: 2.0}); // Higher scale for better quality
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        if (context) {
          const renderContext = {
            canvasContext: context,
            viewport: viewport,
          };
          await page.render(renderContext).promise;
          setImageSrc(canvas.toDataURL('image/png'));
        }
      } catch (error) {
        console.error('Error rendering PDF page:', error);
      }
    };
    renderPage();
  }, [pdfDoc, currentPage, setImageSrc]);

  return (
    <div className="flex flex-col lg:h-[100dvh]">
      <div className="flex grow flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
        {/* Left Panel (Content) */}
        <div className="flex flex-col lg:w-1/2 lg:border-r">
          <TopBar />
          {/* On mobile, content has a fixed height to allow scrolling below it */}
          <div className="relative h-[50dvh] lg:h-auto lg:grow">
            {initFinished ? <Content /> : null}
          </div>
          <ExtraModeControls />
        </div>

        {/* Right Panel (Verification) - This is hidden on mobile and replaced by the block below */}
        <div className="hidden lg:flex lg:flex-col lg:w-1/2">
          <VerificationPanel />
        </div>

        {/* --- MOBILE ONLY VIEW --- */}
        {/* This contains controls and verification panel for mobile */}
        <div className="lg:hidden flex flex-col p-4 gap-6">
          <div className="flex flex-row gap-4 items-start">
            <div className="flex flex-col gap-3 grow">
              <SideControls />
              <PdfControls />
            </div>
          </div>
          <DetectTypeSelector />
          <Prompt />
          <div className="border-b"></div>
          <VerificationPanel />
        </div>
        {/* --- END MOBILE ONLY VIEW --- */}
      </div>

      {/* --- DESKTOP ONLY CONTROLS --- */}
      <div className="hidden lg:flex flex-row shrink-0 w-full py-3 lg:py-6 px-3 lg:px-5 gap-4 lg:gap-6 lg:items-start border-t">
        <div className="flex flex-row lg:flex-col gap-4 lg:gap-6 items-center lg:border-r lg:pr-5">
          <ExampleImages />
          <div className="flex flex-col gap-3">
            <SideControls />
            <PdfControls />
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 grow">
          <DetectTypeSelector />
          <Prompt />
        </div>
      </div>
      {/* --- END DESKTOP ONLY CONTROLS --- */}
    </div>
  );
}

export default App;
