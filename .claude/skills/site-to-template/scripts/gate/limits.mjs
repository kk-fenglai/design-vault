// Calibrated against the 100 packages in template-inbox/ on 2026-12-20 (largest today in brackets);
// evidence in docs/superpowers/specs/2026-12-20-gate-calibration.md. The owner confirms these in the PR.
export const LIMITS = {
  previewHtmlBytes: 512 * 1024, // [196 KB]
  previewZipBytes: 20 * 1024 * 1024, // [8.6 MB]
  coverBytes: 300 * 1024, // [160 KB]
  pageWeightBytes: 30 * 1024 * 1024, // [28.4 MB] total transfer at 1440, local only
  loadMs: 5_000, // [2.9 s] load event at 1440, local only
};
