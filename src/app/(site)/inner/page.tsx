import { ScopePage, scopeMetadata } from "../scope-page";

export const generateMetadata = () => scopeMetadata("inner");

export default function InnerPage() {
  return <ScopePage scope="inner" />;
}
