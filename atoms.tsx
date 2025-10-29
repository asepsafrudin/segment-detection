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

import {atom} from 'jotai';
// Fix: Remove `imageOptions` import as it's no longer used for initial atom value.
import {
  colors,
  defaultPromptParts,
  defaultPrompts,
} from './consts';
import {
  BoundingBox2DType,
  BoundingBoxMaskType,
  DetectTypes,
  ExtractedDataItem,
  PointingType,
} from './Types';

// Fix: Initialize `ImageSrcAtom` with null to avoid dependency on async `imageOptions`.
// Fix: Use type assertion to ensure atom is writable when initialized with null.
export const ImageSrcAtom = atom(null as string | null);

// Fix: Use type assertion to ensure atom is writable when initialized with null.
export const PdfFileAtom = atom(null as File | null);
// Fix: Use type assertion to ensure atom is writable when initialized with null.
export const PdfDocProxyAtom = atom(null as any); // Using any for PDFDocumentProxy type
export const PdfNumPagesAtom = atom<number>(0);
export const PdfCurrentPageAtom = atom<number>(1);

export const ImageSentAtom = atom(false);

export const BoundingBoxes2DAtom = atom<BoundingBox2DType[]>([]);

export const PromptsAtom = atom<Record<DetectTypes, string[]>>({
  ...defaultPromptParts,
});
export const CustomPromptsAtom = atom<Record<DetectTypes, string>>({
  ...defaultPrompts,
});

export const RevealOnHoverModeAtom = atom<boolean>(true);

export const BoundingBoxMasksAtom = atom<BoundingBoxMaskType[]>([]);

export const PointsAtom = atom<PointingType[]>([]);

export const TemperatureAtom = atom<number>(0.5);

export const DrawModeAtom = atom<boolean>(false);

export const DetectTypeAtom = atom<DetectTypes>('2D bounding boxes');

export const BumpSessionAtom = atom(0);

export const InitFinishedAtom = atom(true);

export const IsUploadedImageAtom = atom(false);

export const RequestJsonAtom = atom('');

export const ResponseJsonAtom = atom('');

export const ActiveColorAtom = atom<string>(colors[0]);

export const LinesAtom = atom<[[number, number][], string][]>([]);

export const HoverEnteredAtom = atom(false);

export const SelectedModelAtom = atom('gemini-robotics-er-1.5-preview');

// Fix: Use type assertion to ensure atom is writable when initialized with null.
export const HoveredBoxAtom = atom(null as number | null);

export const IsLoadingAtom = atom(false);

export const IsThinkingEnabledAtom = atom(false);

export const ExtractedDataAtom = atom<ExtractedDataItem[]>([]);

// Fix: Use type assertion to ensure atom is writable when initialized with null.
export const HoveredExtractedDataIndexAtom = atom(null as number | null);

export const BoundingBoxes3DAtom = atom<any[]>([]);
export const FovAtom = atom(75);
export const SourceFilenameAtom = atom(null as string | null);

// Fix: Use type assertion to ensure atom is writable when initialized with null.
export const ErrorAtom = atom(null as string | null);
