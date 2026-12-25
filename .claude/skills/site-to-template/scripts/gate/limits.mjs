// Calibrated against the 100 packages in template-inbox/ on 2026-12-20 (largest today in brackets);
// evidence in docs/superpowers/specs/2026-12-20-gate-calibration.md. The owner confirms these in the PR.
export const LIMITS = {
  previewHtmlBytes: 512 * 1024, // [196 KB]
  previewZipBytes: 20 * 1024 * 1024, // [8.6 MB]
  coverBytes: 300 * 1024, // [160 KB]
  pageWeightBytes: 30 * 1024 * 1024, // [28.4 MB] total transfer at 1440, local only
  pageWeightWarnBytes: 10 * 1024 * 1024, // reminder only; the owner decides the blocking line
  loadMs: 5_000, // [2.9 s] load event at 1440, local only
};

// What check 14 without a menu button and checks 16 to 22 do when they find something: "block" stops the upload, "remind" only prints. Change it here and nowhere else.
export const LEVELS = {
  "menu-not-found": "remind", // nothing was tested: shown as SKIP, never as passed
  "text-cut": "block",
  "edge-gap": "block", // only under MIN_MARGIN; between that and the suggested gap it always reminds
  "control-overlap": "remind",
  "text-overlap": "remind", // part of check 18; the owner decides whether it blocks
  "label-wrap": "remind",
  placeholder: "block", // only lines that cannot be anything but a leftover; the rest always reminds
  "page-weight": "remind",
  "copied-css": "block", // the templates listed in copied-css-known.mjs are only reminded about plain text
};
