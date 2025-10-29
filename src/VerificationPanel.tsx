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
import {useAtom} from 'jotai';
import React, {useState} from 'react';
import {
  ErrorAtom,
  ExtractedDataAtom,
  HoveredExtractedDataIndexAtom,
  RequestJsonAtom,
  ResponseJsonAtom,
  SourceFilenameAtom,
} from './atoms';

type Tab = 'verification' | 'rawJson';

export function VerificationPanel() {
  const [requestJson] = useAtom(RequestJsonAtom);
  const [responseJson] = useAtom(ResponseJsonAtom);
  const [extractedData, setExtractedData] = useAtom(ExtractedDataAtom);
  const [sourceFilename] = useAtom(SourceFilenameAtom);
  const [error, setError] = useAtom(ErrorAtom);
  const [hoveredExtractedDataIndex, setHoveredExtractedDataIndex] = useAtom(
    HoveredExtractedDataIndexAtom,
  );
  const [activeTab, setActiveTab] = useState<Tab>('verification');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');

  const handleValueChange = (index: number, newValue: string) => {
    // Fix: Use a functional update with map to ensure immutability.
    // Fix: Use a functional update to prevent stale state issues.
    setExtractedData((currentData) =>
      currentData.map((item, i) =>
        i === index ? {...item, value: newValue} : item,
      ),
    );
  };

  const handleDownload = () => {
    if (extractedData.length === 0) return;
    const jsonString = JSON.stringify(extractedData, null, 2);
    const blob = new Blob([jsonString], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;

    let downloadName = 'verified_data.json';
    if (sourceFilename) {
      const lastDotIndex = sourceFilename.lastIndexOf('.');
      const nameWithoutExtension =
        lastDotIndex !== -1
          ? sourceFilename.substring(0, lastDotIndex)
          : sourceFilename;
      downloadName = `${nameWithoutExtension}_verified.json`;
    }
    a.download = downloadName;

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    if (extractedData.length === 0) return;
    const textToCopy = extractedData
      .map((item) => item.value || '')
      .join('\n');
    navigator.clipboard.writeText(textToCopy).then(
      () => {
        setCopyStatus('copied');
        setTimeout(() => setCopyStatus('idle'), 2000); // Reset after 2 seconds
      },
      (err) => {
        console.error('Failed to copy text: ', err);
        setError('Failed to copy values to clipboard.');
      },
    );
  };

  return (
    <div className="flex flex-col w-full p-4 gap-2 h-full">
      {error && (
        <div
          className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-2 text-sm"
          role="alert">
          <strong className="font-bold">Error:</strong>
          <span className="block sm:inline ml-2">{error}</span>
          <button
            onClick={() => setError(null)}
            className="absolute top-0 bottom-0 right-0 px-4 py-3"
            aria-label="Close">
            <svg
              className="fill-current h-6 w-6 text-red-500"
              role="button"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20">
              <title>Close</title>
              <path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z" />
            </svg>
          </button>
        </div>
      )}
      <div className="flex border-b shrink-0">
        <button
          className={`px-4 py-2 text-sm font-bold uppercase ${activeTab === 'verification' ? 'border-b-2 border-[var(--accent-color)]' : 'border-b-2 border-transparent'}`}
          onClick={() => setActiveTab('verification')}>
          Verification
        </button>
        <button
          className={`px-4 py-2 text-sm font-bold uppercase ${activeTab === 'rawJson' ? 'border-b-2 border-[var(--accent-color)]' : 'border-b-2 border-transparent'}`}
          onClick={() => setActiveTab('rawJson')}>
          Raw JSON
        </button>
      </div>

      {activeTab === 'verification' && (
        <div className="flex flex-col gap-3 py-2 overflow-y-auto">
          <div className="flex justify-end items-center">
            {extractedData.length > 0 && (
              <div className="flex gap-2 items-center">
                {copyStatus === 'copied' && (
                  <span className="text-xs text-green-500 animate-pulse">
                    Copied!
                  </span>
                )}
                <button
                  onClick={handleCopy}
                  title="Copy values to clipboard"
                  className="p-2 secondary !min-h-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                </button>
                <button
                  onClick={handleDownload}
                  title="Download verified_data.json"
                  className="p-2 secondary !min-h-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" x2="12" y1="15" y2="3" />
                  </svg>
                </button>
              </div>
            )}
          </div>

          {extractedData.length > 0 ? (
            extractedData.map((item, index) => (
              <div key={index} className="flex flex-col gap-1 text-sm">
                <label className="font-bold capitalize">{item.label}</label>
                <input
                  type="text"
                  value={item.value || ''}
                  placeholder={
                    item.value === '' ? '(No text detected)' : undefined
                  }
                  onChange={(e) => handleValueChange(index, e.target.value)}
                  onFocus={() => setHoveredExtractedDataIndex(index)}
                  onBlur={() => setHoveredExtractedDataIndex(null)}
                  className="bg-[var(--input-color)] p-2 rounded-md border border-[var(--border-color)] focus:border-[var(--accent-color)] focus:outline-none placeholder:italic placeholder:text-[var(--text-color-secondary)]"
                />
              </div>
            ))
          ) : (
            <div className="text-sm text-center text-[var(--text-color-secondary)] p-4">
              Send a request to see the extracted data for verification.
            </div>
          )}
        </div>
      )}

      {activeTab === 'rawJson' && (
        <div className="flex flex-col gap-4 overflow-auto grow">
          <div className="flex flex-col h-1/2">
            <h2 className="text-sm font-bold mb-2 uppercase shrink-0">
              API Request
            </h2>
            <pre
              className="bg-[var(--input-color)] p-2 rounded-md overflow-auto text-xs grow"
              aria-live="polite">
              <code>
                {requestJson ||
                  'Send a request to see the API call details here.'}
              </code>
            </pre>
          </div>
          <div className="flex flex-col h-1/2">
            <h2 className="text-sm font-bold mb-2 uppercase shrink-0">
              API Response (Verified)
            </h2>
            <pre
              className="bg-[var(--input-color)] p-2 rounded-md overflow-auto text-xs grow"
              aria-live="polite">
              <code>
                {extractedData.length > 0
                  ? JSON.stringify(extractedData, null, 2)
                  : responseJson}
              </code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}