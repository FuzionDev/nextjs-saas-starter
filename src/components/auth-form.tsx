"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { FormState } from "@/lib/auth/actions";

type Labels = { title: string; submit: string; email: string; password: string; name?: string; switchText: string; switchLink: string };

export function AuthForm({
  action,
  labels,
  switchHref,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  labels: Labels;
  switchHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="mx-auto flex w-full max-w-sm flex-col gap-4">
      <h1 className="text-2xl font-semibold">{labels.title}</h1>
      {labels.name && (
        <label className="flex flex-col gap-1 text-sm">
          {labels.name}
          <input name="name" required autoComplete="name" className="rounded-md border px-3 py-2" />
        </label>
      )}
      <label className="flex flex-col gap-1 text-sm">
        {labels.email}
        <input name="email" type="email" required autoComplete="email" className="rounded-md border px-3 py-2" />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {labels.password}
        <input
          name="password"
          type="password"
          required
          minLength={labels.name ? 10 : undefined}
          autoComplete={labels.name ? "new-password" : "current-password"}
          className="rounded-md border px-3 py-2"
        />
      </label>
      {state?.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-black px-4 py-2 text-white disabled:opacity-50 dark:bg-white dark:text-black"
      >
        {labels.submit}
      </button>
      <p className="text-sm text-gray-500">
        {labels.switchText}{" "}
        <Link href={switchHref} className="underline">
          {labels.switchLink}
        </Link>
      </p>
    </form>
  );
}
