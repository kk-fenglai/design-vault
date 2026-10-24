import { ScopePage, scopeMetadata } from "../scope-page";

export const generateMetadata = () => scopeMetadata("site");

export default async function SitesPage({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  return <ScopePage scope="site" category={(await searchParams).cat} />;
}
