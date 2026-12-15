"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { appPath } from "@/lib/paths";
import {
  Brand,
  Button,
  ButtonLink,
  FormField,
  GoogleMark,
  Input,
  Notice,
  Panel,
  PasswordInput,
  Prompt,
  SiteFooter,
} from "@nullbreach/ui";

const REPOSITORY_URL = "https://github.com/wavival/nullbreach";
const API_DOCS_URL = `${REPOSITORY_URL}/blob/dev/web/docs/api.md`;

type LoginFormProps = { locale: "en" | "es"; googleEnabled: boolean };

const copy = {
  en: {
    title: "Welcome back",
    email: "Email",
    password: "Password",
    forgot: "Forgot your password?",
    invalidCredentials: "Invalid email or password.",
    signingIn: "Signing in…",
    signIn: "Sign in",
    google: "Continue with Google",
    googleUnavailable: "Google sign-in is not configured.",
    googleFailed: "Could not start Google sign-in. Please try again.",
    newHere: "New here?",
    createAccount: "Create an account",
    backHome: "Back to home",
    landing: "Landing",
    api: "API docs",
    language: "ES",
    languageLabel: "Cambiar a español",
    showPassword: "Show password",
    hidePassword: "Hide password",
  },
  es: {
    title: "Bienvenida de nuevo",
    email: "Correo electrónico",
    password: "Contraseña",
    forgot: "¿Olvidaste tu contraseña?",
    invalidCredentials: "Correo electrónico o contraseña inválidos.",
    signingIn: "Iniciando sesión…",
    signIn: "Iniciar sesión",
    google: "Continuar con Google",
    googleUnavailable: "El acceso con Google no está configurado.",
    googleFailed: "No se pudo iniciar sesión con Google. Inténtalo de nuevo.",
    newHere: "¿Aún no tienes cuenta?",
    createAccount: "Crear una cuenta",
    backHome: "Volver al inicio",
    landing: "Inicio",
    api: "Documentación API",
    language: "EN",
    languageLabel: "Switch to English",
    showPassword: "Mostrar contraseña",
    hidePassword: "Ocultar contraseña",
  },
} as const;

export default function LoginForm({ locale, googleEnabled }: LoginFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const text = copy[locale];
  const localizedPath = (path: string) => appPath(path);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(event.currentTarget);
    const result = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    });
    setLoading(false);
    if (result?.error) setError(text.invalidCredentials);
    else router.push(appPath("/dashboard"));
  }

  async function googleLogin() {
    if (!googleEnabled) return;
    setGoogleLoading(true);
    setError(null);
    try {
      const result = await signIn("google", {
        callbackUrl: appPath("/dashboard"),
        redirect: true,
      });
      if (result?.error) {
        setError(text.googleFailed);
        setGoogleLoading(false);
      }
    } catch {
      setError(text.googleFailed);
      setGoogleLoading(false);
    }
  }

  return (
    <main className="grid-backdrop p-6">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-[28rem] flex-col">
        <header className="flex items-center justify-between border-b border-border py-4">
          <Brand href={appPath("/")} size="sm" />
          <nav
            aria-label={
              locale === "es" ? "Navegación del login" : "Login navigation"
            }
          >
            <ButtonLink
              variant="outline"
              size="sm"
              href={locale === "es" ? appPath("/login") : appPath("/en/login")}
              aria-label={text.languageLabel}
            >
              {text.language}
            </ButtonLink>
          </nav>
        </header>
        <div className="flex flex-1 flex-col justify-center py-8">
          <Panel as="div">
            <form onSubmit={submit} className="space-y-4">
              <Prompt user="root@nullbreach">auth login</Prompt>
              <h1 className="font-mono text-h2">{text.title}</h1>
              <FormField id="login-email" label={text.email}>
                <Input
                  id="login-email"
                  required
                  name="email"
                  type="email"
                  autoComplete="email"
                />
              </FormField>
              <FormField id="login-password" label={text.password}>
                <PasswordInput
                  id="login-password"
                  required
                  name="password"
                  minLength={8}
                  autoComplete="current-password"
                  showLabel={text.showPassword}
                  hideLabel={text.hidePassword}
                />
              </FormField>
              <a
                className="block text-right text-body-sm text-primary"
                href={localizedPath("/forgot-password")}
              >
                {text.forgot}
              </a>
              {error && <Notice tone="error">{error}</Notice>}
              <Button type="submit" fullWidth disabled={loading}>
                {loading ? text.signingIn : text.signIn}
              </Button>
              <Button
                variant="outline"
                fullWidth
                icon={<GoogleMark />}
                disabled={!googleEnabled || loading || googleLoading}
                onClick={googleLogin}
                title={googleEnabled ? undefined : text.googleUnavailable}
              >
                {googleEnabled ? text.google : text.googleUnavailable}
              </Button>
              <p className="text-body-sm text-foreground-muted">
                {text.newHere}{" "}
                <a className="text-primary" href={localizedPath("/register")}>
                  {text.createAccount}
                </a>
              </p>
            </form>
          </Panel>
          <ButtonLink
            variant="outline"
            fullWidth
            className="mt-4"
            href={appPath("/")}
          >
            {text.backHome}
          </ButtonLink>
        </div>
        <SiteFooter
          groups={[
            {
              label:
                locale === "es" ? "Enlaces secundarios" : "Secondary links",
              links: [
                { label: "github", href: REPOSITORY_URL, external: true },
                { label: text.api, href: API_DOCS_URL, external: true },
                { label: text.landing, href: appPath("/") },
              ],
            },
          ]}
          bottom="© 2026 NullBreach"
        />
      </div>
    </main>
  );
}
