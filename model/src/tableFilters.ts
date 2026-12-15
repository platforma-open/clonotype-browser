import type {
  AxisId,
  ColumnRecipe,
  createPlDataTableOptionsV3,
  PlDataTableFilterSpecLeaf,
  PlDataTableStateV2,
} from "@platforma-sdk/model";
import { matchAxisId, upgradePlDataTableStateV2 } from "@platforma-sdk/model";
import type { SampleExportSelection } from "./types";

/** Keeps the rows whose clonotype is in the subset. */
export function inSubset(subset: Pick<ColumnRecipe, "id">): PlDataTableFilterSpecLeaf {
  return { type: "isNotNA", column: { type: "column", id: subset.id } };
}

/**
 * Table state and filters of the export table. The By sample table shows one
 * sample through a sheet on the sample axis; that sheet is dropped and the
 * export selection filters the samples instead.
 */
export function sampleExportFilters(
  tableState: PlDataTableStateV2,
  sampleAxis: AxisId,
  selection: SampleExportSelection,
  subset?: Pick<ColumnRecipe, "id">,
): Pick<createPlDataTableOptionsV3, "tableState" | "fixedFilters"> {
  const selectionFilter: PlDataTableFilterSpecLeaf | undefined =
    selection.type === "all"
      ? undefined
      : { type: "inSet", column: { type: "axis", id: sampleAxis }, value: selection.sampleIds };
  const subsetFilter = subset === undefined ? undefined : inSubset(subset);
  const leaves = [selectionFilter, subsetFilter].filter((f) => f !== undefined);
  const state = upgradePlDataTableStateV2(tableState);
  return {
    tableState: {
      ...state,
      stateCache: state.stateCache.map((entry) => ({
        ...entry,
        sheetsState: entry.sheetsState.filter((sheet) => !matchAxisId(sampleAxis, sheet.axisId)),
      })),
    },
    fixedFilters: leaves.length > 0 ? { type: "and", filters: leaves } : undefined,
  };
}
