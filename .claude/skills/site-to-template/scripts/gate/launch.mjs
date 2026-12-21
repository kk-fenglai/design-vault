import { chromium } from "playwright-core";

// S2T_CHROME (a Chromium binary) wins; otherwise installed Chrome (GitHub runners have it); otherwise Playwright's bundled Chromium.
export async function launch() {
  if (process.env.S2T_CHROME) return chromium.launch({ executablePath: process.env.S2T_CHROME, args: ["--no-sandbox"] });
  try {
    return await chromium.launch({ channel: "chrome" });
  } catch {
    return chromium.launch({ args: ["--no-sandbox"] });
  }
}
