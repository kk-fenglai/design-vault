import { ScopePage, scopeMetadata } from "../scope-page";

export const generateMetadata = () => scopeMetadata("section");

export default async function SectionsPage({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  return <ScopePage scope="section" category={(await searchParams).cat} />;
}
