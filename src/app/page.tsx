import Link from "next/link";
import { getT } from "@/lib/i18n/server";

export default async function Home() {
  const t = await getT();
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">{t.tagline}</h1>
      <p className="text-lg text-gray-600 dark:text-gray-400">{t.intro}</p>
      <div className="flex gap-3">
        <Link href="/register" className="rounded-md bg-black px-4 py-2 text-white dark:bg-white dark:text-black">
          {t.signUp}
        </Link>
        <Link href="/login" className="rounded-md border px-4 py-2">
          {t.signIn}
        </Link>
      </div>
    </section>
  );
}
