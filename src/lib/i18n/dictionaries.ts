export const locales = ["en", "de", "fr", "it"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
};

const en = {
  tagline: "A production-ready starting point for your SaaS.",
  intro: "Next.js, TypeScript, PostgreSQL, sessions, roles, translations and Docker, wired together.",
  signIn: "Sign in",
  signUp: "Create account",
  signOut: "Sign out",
  email: "Email",
  password: "Password",
  name: "Name",
  dashboard: "Dashboard",
  admin: "Admin",
  welcome: "Welcome back",
  role: "Role",
  users: "Users",
  noAccount: "No account yet?",
  haveAccount: "Already have an account?",
};

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  en,
  de: {
    tagline: "Ein produktionsreifer Startpunkt für dein SaaS.",
    intro: "Next.js, TypeScript, PostgreSQL, Sessions, Rollen, Übersetzungen und Docker, fertig verbunden.",
    signIn: "Anmelden",
    signUp: "Konto erstellen",
    signOut: "Abmelden",
    email: "E-Mail",
    password: "Passwort",
    name: "Name",
    dashboard: "Dashboard",
    admin: "Admin",
    welcome: "Willkommen zurück",
    role: "Rolle",
    users: "Benutzer",
    noAccount: "Noch kein Konto?",
    haveAccount: "Bereits ein Konto?",
  },
  fr: {
    tagline: "Un point de départ prêt pour la production pour votre SaaS.",
    intro: "Next.js, TypeScript, PostgreSQL, sessions, rôles, traductions et Docker, déjà reliés.",
    signIn: "Se connecter",
    signUp: "Créer un compte",
    signOut: "Se déconnecter",
    email: "E-mail",
    password: "Mot de passe",
    name: "Nom",
    dashboard: "Tableau de bord",
    admin: "Admin",
    welcome: "Bon retour",
    role: "Rôle",
    users: "Utilisateurs",
    noAccount: "Pas encore de compte ?",
    haveAccount: "Vous avez déjà un compte ?",
  },
  it: {
    tagline: "Un punto di partenza pronto per la produzione per il tuo SaaS.",
    intro: "Next.js, TypeScript, PostgreSQL, sessioni, ruoli, traduzioni e Docker, già collegati.",
    signIn: "Accedi",
    signUp: "Crea account",
    signOut: "Esci",
    email: "E-mail",
    password: "Password",
    name: "Nome",
    dashboard: "Dashboard",
    admin: "Admin",
    welcome: "Bentornato",
    role: "Ruolo",
    users: "Utenti",
    noAccount: "Non hai ancora un account?",
    haveAccount: "Hai già un account?",
  },
};

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
