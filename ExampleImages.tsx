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
// Fix: Import `useEffect` and `useState` to handle async data loading.
import React, {useEffect, useState} from 'react';
import {ImageSrcAtom, IsUploadedImageAtom, SourceFilenameAtom} from './atoms';
import {imageOptionsPromise} from './consts';
import {useResetState} from './hooks';

export function ExampleImages() {
  // Fix: Use useSetAtom for write-only state to resolve typing issue.
  const setImageSrc = useSetAtom(ImageSrcAtom);
  const [, setIsUploadedImage] = useAtom(IsUploadedImageAtom);
  const setSourceFilename = useSetAtom(SourceFilenameAtom);
  const resetState = useResetState();
  // Fix: Use component state to store asynchronously loaded image options.
  const [imageOptions, setImageOptions] = useState<
    {url: string; name: string}[]
  >([]);

  // Fix: Load image options asynchronously and set the initial image.
  useEffect(() => {
    imageOptionsPromise.then((options) => {
      setImageOptions(options);
      if (options.length > 0) {
        setImageSrc(options[0].url);
        setSourceFilename(options[0].name);
      }
    });
  }, [setImageSrc, setSourceFilename]);

  return (
    <div className="hidden lg:flex flex-wrap items-start gap-3 shrink-0 w-[190px]">
      {imageOptions.map((imageInfo) => (
        <button
          key={imageInfo.url}
          className="p-0 w-[36px] h-[36px] lg:w-[56px] lg:h-[56px] relative overflow-hidden"
          onClick={() => {
            setIsUploadedImage(false);
            setImageSrc(imageInfo.url);
            setSourceFilename(imageInfo.name);
            resetState();
          }}>
          <img
            src={imageInfo.url}
            className="absolute left-0 top-0 w-full h-full object-cover"
          />
        </button>
      ))}
    </div>
  );
}
