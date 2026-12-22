# @platforma-open/milaboratories.clonotype-browser-3.ui

## 2.4.1

### Patch Changes

- bb133e8: Upgrade the SDK to 1.99. The sample export reads column labels through `resolveColumnLabels`, so a header that names the value of a split axis shows the value's label.
- Updated dependencies [bb133e8]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.4.1

## 2.4.0

### Patch Changes

- a823df2: Upgrade the SDK to 1.97. The subset and export selection filters now reach the tables as fixed filters, and the export drops the sample sheet from the table state.
- Updated dependencies [8ce55ec]
- Updated dependencies [a823df2]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.4.0

## 2.3.2

### Patch Changes

- @platforma-open/milaboratories.clonotype-browser-3.model@2.3.2

## 2.3.1

### Patch Changes

- @platforma-open/milaboratories.clonotype-browser-3.model@2.3.1

## 2.3.0

### Minor Changes

- 32a9333: Accept a subset filter (e.g. a Repertoire Labeling label or Lead Selection picks) with the input dataset. The dataset list is built with buildDatasetOptions (requireEnrichments: false), with the same dataset labels as before.

  On a subset run everything covers only the subset's clonotypes: the Overlap and By sample tables, the By sample export, the annotation stats, and the annotations and per-label subset columns the block computes and exports. Exported columns of a subset run carry `pl7.app/inputSubset` in their domain and a trace rooted in the subset. Unfiltered runs are unchanged.

  How this differs from the other blocks updated for subsets: the annotation rules run on the full dataset and the result is then cut to the subset, rather than the input being restricted before the computation. Each clonotype's label depends only on its own values, so the result is the same. The tables keep reading the full dataset and hide the rows outside the subset with a filter the user cannot remove, so the dataset's own columns and links stay available in the views.

### Patch Changes

- Updated dependencies [32a9333]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.3.0

## 2.1.0

### Minor Changes

- e19e738: By sample page: Export opens a dialog to pick the samples to export — the current sample, several, or all of them — into one file with a Sample column. The page's filters, hidden columns and sorting carry over.

### Patch Changes

- Updated dependencies [e19e738]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.2.0

## 2.0.10

### Patch Changes

- Updated dependencies [5d64dcb]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.1.1

## 2.0.9

### Patch Changes

- Updated dependencies [6150866]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.1.0

## 2.0.8

### Patch Changes

- 9286b0c: update sdk
- Updated dependencies [9286b0c]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.0.8

## 2.0.7

### Patch Changes

- 3055f6d: SDK Update
- Updated dependencies [3055f6d]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.0.7

## 2.0.6

### Patch Changes

- 2bb6a30: Migration to the new SDK versions. Restore the released annotation filter behavior: per-sample abundance columns are offered as single entries without a sample picker or per-sample split.
- Updated dependencies [2bb6a30]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.0.6

## 2.0.5

### Patch Changes

- f54d8fe: SDK Upgrade, fix page title
- Updated dependencies [f54d8fe]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.0.5

## 2.0.4

### Patch Changes

- ebda7f8: Migrate the block onto the structurer (block-tools 2.11.1) with a full SDK
  upgrade: model/ui-vue 1.79.15, workflow-tengo 6.6.3, tengo-builder 4.0.9,
  test 1.79.15. Canonical tool-managed layout (tsconfig, oxlint/oxfmt, turbo,
  block index, test-scope lint/fmt). No behavior change.
- Updated dependencies [ebda7f8]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.0.4

## 2.0.3

### Patch Changes

- 8618c84: SDK update
- Updated dependencies [8618c84]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.0.3

## 2.0.2

### Patch Changes

- b8ba916: Update SDK
- 1603c3a: update dependencies
- Updated dependencies [b8ba916]
- Updated dependencies [1603c3a]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.0.2

## 2.0.1

### Patch Changes

- d298e28: dont show column header linker postfix
- Updated dependencies [d298e28]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.0.1

## 2.0.0

### Major Changes

- a2ec81f: Support peptides

### Patch Changes

- Updated dependencies [6523b2c]
- Updated dependencies [a2ec81f]
- Updated dependencies [bccd98a]
  - @platforma-open/milaboratories.clonotype-browser-3.model@2.0.0

## 1.3.0

### Minor Changes

- 6a42056: update sdk and replace workflow export to pframedriver export

### Patch Changes

- Updated dependencies [6a42056]
  - @platforma-open/milaboratories.clonotype-browser-3.model@1.3.0

## 1.2.0

### Minor Changes

- 3753a29: export only visible columns

### Patch Changes

- Updated dependencies [3753a29]
  - @platforma-open/milaboratories.clonotype-browser-3.model@1.2.0

## 1.1.5

### Patch Changes

- e363360: fix stucked values in dropdown

## 1.1.4

### Patch Changes

- 6a9a242: Publish pending changes from #24: SDK bump (model 1.65.10, ui-vue 1.66.0) and AnnotationModal prop/v-model refactor. Also bump `@platforma-sdk/block-tools` to 2.7.11.
- Updated dependencies [6a9a242]
  - @platforma-open/milaboratories.clonotype-browser-3.model@1.1.4

## 1.1.3

### Patch Changes

- 96c7232: Migration to createTable v3 API
- Updated dependencies [96c7232]
  - @platforma-open/milaboratories.clonotype-browser-3.model@1.1.3

## 1.1.2

### Patch Changes

- d25c939: Update sdk
- Updated dependencies [d25c939]
  - @platforma-open/milaboratories.clonotype-browser-3.model@1.1.2

## 1.1.1

### Patch Changes

- Updated dependencies [219d5e8]
  - @platforma-open/milaboratories.clonotype-browser-3.model@1.1.1

## 1.1.0

### Minor Changes

- 0e6b850: add per sample page

### Patch Changes

- Updated dependencies [0e6b850]
  - @platforma-open/milaboratories.clonotype-browser-3.model@1.1.0

## 1.0.2

### Patch Changes

- Updated dependencies [6b9dab5]
  - @platforma-open/milaboratories.clonotype-browser-3.model@1.0.2

## 1.0.1

### Patch Changes

- 950a4cd: migrate to new annotations schema and ui filters
- 8ba9261: release
- cfc1d27: Init commit
- Updated dependencies [950a4cd]
- Updated dependencies [8ba9261]
- Updated dependencies [cfc1d27]
  - @platforma-open/milaboratories.clonotype-browser-3.model@1.0.1
