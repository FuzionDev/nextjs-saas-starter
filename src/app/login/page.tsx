import { AuthForm } from "@/components/auth-form";
import { login } from "@/lib/auth/actions";
import { getT } from "@/lib/i18n/server";

export default async function LoginPage() {
  const t = await getT();
  return (
    <AuthForm
      action={login}
      switchHref="/register"
      labels={{ title: t.signIn, submit: t.signIn, email: t.email, password: t.password, switchText: t.noAccount, switchLink: t.signUp }}
    />
  );
}
