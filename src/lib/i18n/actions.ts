"use server";

import { cookies } from "next/headers";
import { isLocale } from "./dictionaries";
import { LOCALE_COOKIE } from "./server";

export async function setLocale(formData: FormData) {
  const locale = String(formData.get("locale"));
  if (!isLocale(locale)) return;
  (await cookies()).set(LOCALE_COOKIE, locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
}
