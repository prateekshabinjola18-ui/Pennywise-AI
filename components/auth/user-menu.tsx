import { LogOutButton } from "@/components/auth/log-out-button";
import { getUser } from "@/lib/auth/user";

/** The user's name and log out button at the bottom of the sidebar. */
export async function UserMenu() {
  const user = await getUser();
  if (!user) return null;

  return (
    <>
      <p className="truncate px-2.5 text-sm font-medium">{user.fullName}</p>
      <LogOutButton className="h-9 w-full justify-start" />
    </>
  );
}
