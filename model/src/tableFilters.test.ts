import {
  type AxisId,
  canonicalizeJson,
  createGlobalPObjectId,
  createPlDataTableStateV2,
  type PlDataTableFilterSpecLeaf,
  type PlDataTableStateV2CacheEntry,
  type PlDataTableStateV2Normalized,
  upgradePlDataTableStateV2,
} from "@platforma-sdk/model";
import { describe, expect, test } from "vitest";
import { sampleExportFilters } from "./tableFilters";
import type { SampleExportSelection } from "./types";

const sampleAxis: AxisId = {
  name: "pl7.app/sampleId",
  type: "String",
  domain: { "pl7.app/blockId": "BLOCK_SAMPLES_00000000001" },
};
const chainAxis: AxisId = { name: "pl7.app/vdj/chain", type: "String" };

const dataset = createGlobalPObjectId("BLOCK_CLONOTYPING_0000001", "pl7.app/vdj/anchor");
const abundance = createGlobalPObjectId("BLOCK_CLONOTYPING_0000001", "pl7.app/vdj/abundance");
const cdr3 = createGlobalPObjectId("BLOCK_CLONOTYPING_0000001", "pl7.app/vdj/cdr3");
const subset = { id: createGlobalPObjectId("BLOCK_LABELING_000000001", "pl7.app/vdj/subset") };

/** The settings a user leaves on one source of the By sample table, sample sheet included. */
function usedEntry(sourceId: string, sample: string): PlDataTableStateV2CacheEntry {
  return {
    sourceId,
    gridState: {
      sort: {
        sortModel: [{ colId: canonicalizeJson({ type: "column", id: abundance }), sort: "desc" }],
      },
    },
    sorting: [
      {
        column: { type: "column", id: abundance },
        ascending: false,
        naAndAbsentAreLeastValues: true,
      },
    ],
    hiddenColIds: [{ type: "column", id: cdr3 }],
    sheetsState: [
      { axisId: sampleAxis, value: sample },
      { axisId: chainAxis, values: ["IGH", "IGK"] },
    ],
    filtersState: {
      id: 1,
      type: "and",
      filters: [{ id: 2, type: "greaterThan", column: { type: "column", id: abundance }, x: 10 }],
    },
    defaultFiltersState: null,
    searchString: "CASS",
  };
}

/** The By sample table after the user worked in it: two sources seen, the second one shown. */
function savedState(): PlDataTableStateV2Normalized {
  const state = createPlDataTableStateV2();
  return {
    ...state,
    stateCache: [usedEntry("previous-source", "S9"), usedEntry(dataset, "S1")],
    pTableParams: { ...state.pTableParams, sourceId: dataset },
  };
}

/** The same entry with the sample sheet gone and everything else left as the user set it. */
function withoutSampleSheet(entry: PlDataTableStateV2CacheEntry): PlDataTableStateV2CacheEntry {
  return { ...entry, sheetsState: [{ axisId: chainAxis, values: ["IGH", "IGK"] }] };
}

const selected: SampleExportSelection = { type: "samples", sampleIds: ["S1", "S2"] };
const selectionLeaf: PlDataTableFilterSpecLeaf = {
  type: "inSet",
  column: { type: "axis", id: sampleAxis },
  value: ["S1", "S2"],
};
const subsetLeaf: PlDataTableFilterSpecLeaf = {
  type: "isNotNA",
  column: { type: "column", id: subset.id },
};

const states: [string, () => PlDataTableStateV2Normalized][] = [
  ["fresh table", createPlDataTableStateV2],
  ["saved table", savedState],
];
const selections: [string, SampleExportSelection, PlDataTableFilterSpecLeaf[]][] = [
  ["all samples", { type: "all" }, []],
  ["selected samples", selected, [selectionLeaf]],
];
const subsets: [string, typeof subset | undefined, PlDataTableFilterSpecLeaf[]][] = [
  ["no subset", undefined, []],
  ["subset", subset, [subsetLeaf]],
];

const cases = states.flatMap(([stateName, makeState]) =>
  selections.flatMap(([selectionName, selection, selectionLeaves]) =>
    subsets.map(([subsetName, subsetColumn, subsetLeaves]) => ({
      name: `${stateName}, ${selectionName}, ${subsetName}`,
      makeState,
      selection,
      subsetColumn,
      leaves: [...selectionLeaves, ...subsetLeaves],
    })),
  ),
);

describe("sampleExportFilters", () => {
  test.each(cases)("$name: fixed filters carry the selection and the subset", (c) => {
    const { fixedFilters } = sampleExportFilters(
      c.makeState(),
      sampleAxis,
      c.selection,
      c.subsetColumn,
    );
    expect(fixedFilters).toEqual(
      c.leaves.length === 0 ? undefined : { type: "and", filters: c.leaves },
    );
  });

  test.each(cases)("$name: the state loses only the sample sheet", (c) => {
    const input = c.makeState();
    const { tableState } = sampleExportFilters(input, sampleAxis, c.selection, c.subsetColumn);
    expect(tableState).toEqual({
      ...input,
      stateCache: input.stateCache.map(withoutSampleSheet),
    });
  });

  test.each(cases)("$name: the input state is left unchanged", (c) => {
    const input = c.makeState();
    const before = structuredClone(input);
    sampleExportFilters(input, sampleAxis, c.selection, c.subsetColumn);
    expect(input).toEqual(before);
  });

  test.each(cases)("$name: the table reads the state as it is given", (c) => {
    const { tableState } = sampleExportFilters(
      c.makeState(),
      sampleAxis,
      c.selection,
      c.subsetColumn,
    );
    expect(upgradePlDataTableStateV2(tableState)).toEqual(tableState);
  });

  test("keeps the user's filters, search, sorting, hidden columns and other sheets", () => {
    const { tableState } = sampleExportFilters(savedState(), sampleAxis, selected, subset);
    const shown = upgradePlDataTableStateV2(tableState).stateCache.find(
      (entry) => entry.sourceId === dataset,
    );
    const used = usedEntry(dataset, "S1");
    expect(shown?.filtersState).toEqual(used.filtersState);
    expect(shown?.searchString).toBe("CASS");
    expect(shown?.sorting).toEqual(used.sorting);
    expect(shown?.gridState).toEqual(used.gridState);
    expect(shown?.hiddenColIds).toEqual(used.hiddenColIds);
    expect(shown?.sheetsState).toEqual([{ axisId: chainAxis, values: ["IGH", "IGK"] }]);
  });

  test("exports the selected samples, not the one the sheet shows", () => {
    const selection: SampleExportSelection = { type: "samples", sampleIds: ["S2", "S3"] };
    const { tableState, fixedFilters } = sampleExportFilters(savedState(), sampleAxis, selection);
    const sheetAxes = upgradePlDataTableStateV2(tableState).stateCache.flatMap((entry) =>
      entry.sheetsState.map((sheet) => sheet.axisId),
    );
    expect(sheetAxes).not.toContainEqual(sampleAxis);
    expect(fixedFilters).toEqual({
      type: "and",
      filters: [{ type: "inSet", column: { type: "axis", id: sampleAxis }, value: ["S2", "S3"] }],
    });
  });
});
