"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { appPath } from "@/lib/paths";
import { signIn } from "next-auth/react";
import {
  Button,
  FormField,
  GoogleMark,
  Input,
  Notice,
  Panel,
  PasswordInput,
  Prompt,
} from "@nullbreach/ui";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    if (password !== form.get("confirmPassword"))
      return setError("Passwords do not match.");
    setLoading(true);
    setError(null);
    const response = await fetch(appPath("/api/auth/register"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), password }),
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) setError(data.error ?? "Unable to create account.");
    else router.push(appPath("/login"));
  }
  async function googleRegister() {
    await signIn("google", { callbackUrl: appPath("/dashboard") });
  }
  return (
    <main
      id="main"
      className="grid-backdrop grid min-h-screen place-items-center p-6"
    >
      <Panel as="div" className="w-full max-w-[28rem]">
        <form onSubmit={submit} className="space-y-4">
          <Prompt user="root@nullbreach">auth register</Prompt>
          <h1 className="font-mono text-h2">Create account</h1>
          <FormField id="register-email" label="Email">
            <Input
              id="register-email"
              required
              name="email"
              type="email"
              autoComplete="email"
            />
          </FormField>
          <FormField id="register-password" label="Password">
            <PasswordInput
              id="register-password"
              required
              name="password"
              minLength={8}
              autoComplete="new-password"
            />
          </FormField>
          <FormField id="register-confirm" label="Confirm password">
            <PasswordInput
              id="register-confirm"
              required
              name="confirmPassword"
              minLength={8}
              autoComplete="new-password"
            />
          </FormField>
          {error && <Notice tone="error">{error}</Notice>}
          <Button type="submit" fullWidth disabled={loading}>
            {loading ? "Creating…" : "Create account"}
          </Button>
          <Button
            variant="outline"
            fullWidth
            icon={<GoogleMark />}
            onClick={googleRegister}
          >
            Continue with Google
          </Button>
          <p className="text-body-sm text-foreground-muted">
            Already registered?{" "}
            <Link className="text-primary" href={appPath("/login")}>
              Sign in
            </Link>
          </p>
        </form>
      </Panel>
    </main>
  );
}
