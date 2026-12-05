import { ScopePage, scopeMetadata } from "../scope-page";

export const generateMetadata = () => scopeMetadata("inner");

export default async function InnerPage({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  return <ScopePage scope="inner" category={(await searchParams).cat} />;
}
