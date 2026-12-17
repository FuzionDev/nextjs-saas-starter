import { desc } from "drizzle-orm";
import { requireUser } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { getT } from "@/lib/i18n/server";

export default async function AdminPage() {
  await requireUser("admin");
  const t = await getT();
  const rows = await db
    .select({ id: users.id, name: users.name, email: users.email, role: users.role, createdAt: users.createdAt })
    .from(users)
    .orderBy(desc(users.createdAt))
    .limit(100);

  return (
    <section className="mx-auto w-full max-w-3xl">
      <h1 className="text-2xl font-semibold">{t.users}</h1>
      <table className="mt-6 w-full text-left text-sm">
        <thead className="text-gray-500">
          <tr>
            <th className="py-2">{t.name}</th>
            <th>{t.email}</th>
            <th>{t.role}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t">
              <td className="py-2">{row.name}</td>
              <td>{row.email}</td>
              <td>{row.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
