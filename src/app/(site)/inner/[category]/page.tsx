import { CategoryPage, categoryMetadata, type CategoryProps } from "../../category-page";

export const generateMetadata = (props: CategoryProps) => categoryMetadata("inner", props);

export default function Page(props: CategoryProps) {
  return <CategoryPage scope="inner" {...props} />;
}
