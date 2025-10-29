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

// Fix: Use useSetAtom for write-only atom setters.
import {useSetAtom} from 'jotai';
import {
  BoundingBoxes2DAtom,
  BoundingBoxMasksAtom,
  BumpSessionAtom,
  ErrorAtom,
  ExtractedDataAtom,
  ImageSentAtom,
  PdfCurrentPageAtom,
  PdfDocProxyAtom,
  PdfFileAtom,
  PdfNumPagesAtom,
  PointsAtom,
  RequestJsonAtom,
  ResponseJsonAtom,
  SourceFilenameAtom,
} from './atoms';

export function useResetState() {
  // Fix: Use useSetAtom for all setters to avoid typing issues.
  const setImageSent = useSetAtom(ImageSentAtom);
  const setBoundingBoxes2D = useSetAtom(BoundingBoxes2DAtom);
  const setBoundingBoxMasks = useSetAtom(BoundingBoxMasksAtom);
  const setPoints = useSetAtom(PointsAtom);
  const setBumpSession = useSetAtom(BumpSessionAtom);
  const setRequestJson = useSetAtom(RequestJsonAtom);
  const setResponseJson = useSetAtom(ResponseJsonAtom);
  const setExtractedData = useSetAtom(ExtractedDataAtom);
  const setPdfFile = useSetAtom(PdfFileAtom);
  const setPdfDoc = useSetAtom(PdfDocProxyAtom);
  const setPdfNumPages = useSetAtom(PdfNumPagesAtom);
  const setPdfCurrentPage = useSetAtom(PdfCurrentPageAtom);
  const setSourceFilename = useSetAtom(SourceFilenameAtom);
  const setError = useSetAtom(ErrorAtom);

  return () => {
    setImageSent(false);
    setBoundingBoxes2D([]);
    setBoundingBoxMasks([]);
    setBumpSession((prev) => prev + 1);
    setPoints([]);
    setRequestJson('');
    setResponseJson('');
    setExtractedData([]);
    setPdfFile(null);
    setPdfDoc(null);
    setPdfNumPages(0);
    setPdfCurrentPage(1);
    setSourceFilename(null);
    setError(null);
  };
}