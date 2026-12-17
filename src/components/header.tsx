import Link from "next/link";
import { logout } from "@/lib/auth/actions";
import { getCurrentUser } from "@/lib/auth/session";
import { getLocale } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { LocaleSwitcher } from "./locale-switcher";

export async function Header() {
  const [user, locale] = await Promise.all([getCurrentUser(), getLocale()]);
  const t = getDictionary(locale);

  return (
    <header className="flex items-center justify-between border-b px-6 py-4">
      <Link href="/" className="font-semibold">
        SaaS Starter
      </Link>
      <nav className="flex items-center gap-4 text-sm">
        <LocaleSwitcher current={locale} />
        {user ? (
          <>
            <Link href="/dashboard">{t.dashboard}</Link>
            {user.role === "admin" && <Link href="/admin">{t.admin}</Link>}
            <form action={logout}>
              <button className="underline">{t.signOut}</button>
            </form>
          </>
        ) : (
          <Link href="/login">{t.signIn}</Link>
        )}
      </nav>
    </header>
  );
}
