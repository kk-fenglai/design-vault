import { ScopePage, scopeMetadata } from "../scope-page";

export const generateMetadata = () => scopeMetadata("site");

export default function SitesPage() {
  return <ScopePage scope="site" />;
}
