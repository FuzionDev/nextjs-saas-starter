import { setLocale } from "@/lib/i18n/actions";
import { localeNames, locales, type Locale } from "@/lib/i18n/dictionaries";

export function LocaleSwitcher({ current }: { current: Locale }) {
  return (
    <form action={setLocale} className="flex gap-2 text-sm">
      {locales.map((locale) => (
        <button
          key={locale}
          name="locale"
          value={locale}
          aria-pressed={locale === current}
          className={locale === current ? "font-semibold underline" : "text-gray-500 hover:underline"}
        >
          {localeNames[locale]}
        </button>
      ))}
    </form>
  );
}
