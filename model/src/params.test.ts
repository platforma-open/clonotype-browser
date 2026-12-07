import type { BlockParams } from "@platforma-open/milaboratories.clonotype-browser-3.kind";
import {
  createGlobalPObjectId,
  createPlDataTableStateV2,
  type PlDataTableStateV2,
} from "@platforma-sdk/model";
import { describe, expect, test } from "vitest";
import { blockDataModel } from "./dataModel";
import { applyParams, deriveTemplateParams } from "./params";
import type { AnnotationSpecUi, BlockData } from "./types";

const dataset = createGlobalPObjectId("BLOCK_CLONOTYPING_0000001", "pl7.app/vdj/anchor");
const subset = createGlobalPObjectId("BLOCK_LABELING_000000001", "pl7.app/vdj/subset");

const defaults = (): BlockData => blockDataModel.getDefaultData().data;

/** Params as the block receives them: they cross a JSON boundary, which drops undefined keys. */
const viaJson = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

function annotationScript(): AnnotationSpecUi {
  return {
    title: "Expanded clones",
    defaultValue: "Other",
    steps: [
      {
        id: 1,
        label: "Expanded",
        filter: {
          id: 2,
          type: "and",
          name: "Abundance",
          isExpanded: true,
          filters: [
            { id: 3, type: "greaterThan", column: dataset, x: 10 },
            { id: 4, type: "patternEquals", column: dataset, value: "IGHV3-23" },
          ],
        },
      },
      {
        id: 5,
        label: "Rare",
        filter: { id: 6, type: "or", filters: [] },
      },
    ],
  } as AnnotationSpecUi;
}

/** A table the user has opened, picked a sheet value in, searched and sorted. */
function usedTableState(): PlDataTableStateV2 {
  const state = createPlDataTableStateV2();
  return {
    ...state,
    stateCache: [
      {
        sourceId: dataset,
        gridState: {},
        sorting: [],
        hiddenColIds: [],
        sheetsState: [{ axisId: { name: "pl7.app/sampleId", type: "String" }, value: "S1" }],
        filtersState: null,
        defaultFiltersState: null,
        searchString: "CASS",
      },
    ],
    pTableParams: { ...state.pTableParams, sourceId: dataset },
  };
}

/** Everything set: the params' fields and the state they do not describe. */
function filled(): BlockData {
  return {
    inputAnchor: dataset,
    filterRef: subset,
    settingsOpen: false,
    overlapTableState: usedTableState(),
    sampleTableState: usedTableState(),
    statsTableState: usedTableState(),
    annotationSpecUi: annotationScript(),
    sampleExport: { type: "samples", sampleIds: ["S1", "S2"] },
  };
}

/** The view state of a block, which params never touch. */
function viewState(data: BlockData) {
  return {
    ...data,
    inputAnchor: undefined,
    filterRef: undefined,
    annotationSpecUi: undefined,
  };
}

const dataCases: [string, () => BlockData][] = [
  ["defaults", defaults],
  ["filled", filled],
  ["dataset only, with view state", () => ({ ...filled(), filterRef: undefined })],
  [
    "dataset without annotations",
    () => ({ ...defaults(), inputAnchor: dataset, annotationSpecUi: { title: "", steps: [] } }),
  ],
];

const paramsCases: [string, () => BlockParams][] = [
  ["empty", () => ({})],
  ["full", () => deriveTemplateParams(filled())],
  ["dataset only", () => ({ inputAnchor: dataset })],
  ["annotations only", () => ({ annotationSpecUi: annotationScript() })],
  [
    "another dataset and script",
    () => ({
      inputAnchor: createGlobalPObjectId("BLOCK_CLONOTYPING_0000002", "pl7.app/vdj/anchor"),
      annotationSpecUi: { title: "Second", steps: [] },
    }),
  ],
];

describe("applyParams(d, templateParams(d)) is d", () => {
  test.each(dataCases)("%s", (_, make) => {
    const data = make();
    const params = viaJson(deriveTemplateParams(data));
    expect(applyParams(data, params)).toEqual(data);
  });
});

describe("templateParams(applyParams(d, p)) does not depend on d", () => {
  for (const [paramsName, makeParams] of paramsCases) {
    test.each(dataCases)(`params ${paramsName}, data %s`, (_, make) => {
      const params = viaJson(makeParams());
      expect(viaJson(deriveTemplateParams(applyParams(make(), params)))).toEqual(
        viaJson(deriveTemplateParams(applyParams(defaults(), params))),
      );
    });
  }
});

describe("applyParams", () => {
  test("on defaults gives what init used to build from the params", () => {
    const params = viaJson(deriveTemplateParams(filled()));
    expect(applyParams(defaults(), params)).toEqual({
      inputAnchor: dataset,
      filterRef: subset,
      settingsOpen: true,
      overlapTableState: createPlDataTableStateV2(),
      sampleTableState: createPlDataTableStateV2(),
      statsTableState: createPlDataTableStateV2(),
      annotationSpecUi: annotationScript(),
      sampleExport: { type: "samples", sampleIds: [] },
    });
  });

  test("unsets the fields absent from the params", () => {
    const result = applyParams(filled(), viaJson({}));
    expect(result.inputAnchor).toBeUndefined();
    expect(result.filterRef).toBeUndefined();
    expect(result.annotationSpecUi).toEqual({ title: "", steps: [] });
  });

  test("keeps the settings panel, table states and export selection", () => {
    const data = filled();
    for (const [, makeParams] of paramsCases) {
      expect(viewState(applyParams(data, viaJson(makeParams())))).toEqual(viewState(data));
    }
  });
});
