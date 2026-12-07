import type { BlockParams } from "@platforma-open/milaboratories.clonotype-browser-3.kind";
import type { AnnotationSpecUi, BlockData } from "./types";

/**
 * The fields a template supplies, handed back exactly as they sit in live state —
 * the inverse of {@link applyParams}. The dataset and subset are column ids, whose
 * block ids the SDK rewrites on the way out and resolves again on the way in.
 */
export function deriveTemplateParams(data: BlockData): BlockParams {
  return {
    inputAnchor: data.inputAnchor,
    filterRef: data.filterRef,
    annotationSpecUi: data.annotationSpecUi,
  };
}

/** The annotation script of a block nothing has annotated yet. */
export function emptyAnnotationSpec(): AnnotationSpecUi {
  return { title: "", steps: [] };
}

/**
 * Puts params onto block data — the inverse of {@link deriveTemplateParams}. A block
 * created from params gets them on top of its defaults; a block reconfigured by them
 * gets them on top of its current data.
 *
 * The dataset, the subset and the annotation script are the params' own: one absent
 * from them is unset, and an absent script is the empty one. The settings panel, the
 * table states and the samples picked for export are kept from the data.
 */
export function applyParams(data: BlockData, params: BlockParams): BlockData {
  return {
    ...data,
    inputAnchor: params.inputAnchor,
    filterRef: params.filterRef,
    annotationSpecUi: params.annotationSpecUi ?? emptyAnnotationSpec(),
  };
}
