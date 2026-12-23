import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AccountPanel } from "@/components/account-panel";
import { currentUser } from "@/lib/auth";
import { itemText } from "@/lib/i18n";
import { getLocale, getMessages } from "@/lib/locale";
import { getItem } from "@/lib/store";
import { inviteCount } from "@/lib/users";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).account.title, robots: { index: false } };
}

export default async function AccountPage() {
  const user = await currentUser();
  if (!user) redirect("/login?next=/account");
  const [invited, freeItem, locale] = await Promise.all([
    inviteCount(user.id),
    user.freeItemId ? getItem(user.freeItemId) : null,
    getLocale(),
  ]);
  return (
    <AccountPanel
      email={user.email}
      isAdmin={user.isAdmin}
      unlockedAll={user.unlockedAll}
      inviteCode={user.inviteCode}
      invited={invited}
      freeItem={
        user.freeItemId
          ? { id: user.freeItemId, title: freeItem && itemText(freeItem, locale).title, published: freeItem?.status === "published" }
          : null
      }
      marketing={user.marketingOptIn}
      hasPassword={user.hasPassword}
    />
  );
}
