import { ScopePage, scopeMetadata } from "../scope-page";

export const generateMetadata = () => scopeMetadata("section");

export default function SectionsPage() {
  return <ScopePage scope="section" />;
}
