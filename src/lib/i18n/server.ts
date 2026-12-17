import "server-only";
import { cookies, headers } from "next/headers";
import { defaultLocale, getDictionary, isLocale, locales, type Locale } from "./dictionaries";

export const LOCALE_COOKIE = "locale";

/** Locale from the cookie, then the browser's Accept-Language header, then the default. */
export async function getLocale(): Promise<Locale> {
  const fromCookie = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (isLocale(fromCookie)) return fromCookie;

  const accept = (await headers()).get("accept-language") ?? "";
  const preferred = accept
    .split(",")
    .map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase())
    .find((code) => (locales as readonly string[]).includes(code));
  return isLocale(preferred) ? preferred : defaultLocale;
}

export async function getT() {
  return getDictionary(await getLocale());
}
