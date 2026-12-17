import { AuthForm } from "@/components/auth-form";
import { register } from "@/lib/auth/actions";
import { getT } from "@/lib/i18n/server";

export default async function RegisterPage() {
  const t = await getT();
  return (
    <AuthForm
      action={register}
      switchHref="/login"
      labels={{
        title: t.signUp,
        submit: t.signUp,
        name: t.name,
        email: t.email,
        password: t.password,
        switchText: t.haveAccount,
        switchLink: t.signIn,
      }}
    />
  );
}
