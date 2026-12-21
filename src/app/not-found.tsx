import { NotFoundPanel } from "@/components/not-found-panel";
import SiteLayout from "./(site)/layout";

/** 乱输的地址(以及非站长访问 /admin 改写来的地址)也套前台外壳,和模板 404 看起来一样 */
export default function NotFound() {
  return (
    <SiteLayout>
      <NotFoundPanel />
    </SiteLayout>
  );
}
