import { useId } from 'react';
import { SvgXml } from 'react-native-svg';

/** The website's V logo (src/components/site-shell.tsx Logo()); scripts/make-icons.mjs draws the app icon from the same markup. */
export const LOGO_SVG =
  '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dvlg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7cc4ff"/><stop offset=".5" stop-color="#b18cff"/><stop offset="1" stop-color="#ff8fb1"/></linearGradient></defs><rect x="3" y="3" width="26" height="26" rx="8" fill="url(#dvlg)"/><path d="M10 11l6 11 6-11" fill="none" stroke="#121212" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function Logo({ size }: { size: number }) {
  // On the web every logo shares one document, and a gradient id that repeats inside a hidden stacked screen paints nothing.
  const id = `dvlg${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return <SvgXml xml={LOGO_SVG.replaceAll('dvlg', id)} width={size} height={size} accessibilityLabel="Design Vault" />;
}
