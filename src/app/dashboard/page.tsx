import { requireUser } from "@/lib/auth/session";
import { getT } from "@/lib/i18n/server";

export default async function DashboardPage() {
  const [user, t] = await Promise.all([requireUser(), getT()]);
  return (
    <section className="mx-auto w-full max-w-3xl">
      <h1 className="text-2xl font-semibold">
        {t.welcome}, {user.name}
      </h1>
      <dl className="mt-6 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2 text-sm">
        <dt className="text-gray-500">{t.email}</dt>
        <dd>{user.email}</dd>
        <dt className="text-gray-500">{t.role}</dt>
        <dd>{user.role}</dd>
      </dl>
    </section>
  );
}
