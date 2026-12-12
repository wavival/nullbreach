"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { appPath } from "@/lib/paths";
import {
  Button,
  FormField,
  Notice,
  Panel,
  PasswordInput,
  Prompt,
} from "@nullbreach/ui";

export default function ResetPasswordPage() {
  const [token] = useState(() =>
    typeof window === "undefined"
      ? ""
      : (new URLSearchParams(window.location.search).get("token") ?? ""),
  );
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== confirm) return setMessage("Passwords do not match.");
    setLoading(true);
    const response = await fetch(appPath("/api/auth/reset-password"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });
    const data = await response.json();
    setMessage(data.message ?? data.error);
    setLoading(false);
  }
  return (
    <main
      id="main"
      className="grid-backdrop grid min-h-screen place-items-center p-6"
    >
      <Panel as="div" className="w-full max-w-[28rem]">
        <form onSubmit={submit} className="space-y-4">
          <Prompt user="root@nullbreach">auth reset --apply</Prompt>
          <h1 className="font-mono text-h2">Choose a new password</h1>
          <FormField id="reset-password" label="New password">
            <PasswordInput
              id="reset-password"
              required
              name="password"
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </FormField>
          <FormField id="reset-confirm" label="Confirm password">
            <PasswordInput
              id="reset-confirm"
              required
              name="confirmPassword"
              minLength={8}
              autoComplete="new-password"
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
            />
          </FormField>
          {message && <Notice>{message}</Notice>}
          <Button type="submit" fullWidth disabled={loading || !token}>
            {loading ? "Updating…" : "Update password"}
          </Button>
          <Link
            className="block text-center text-body-sm text-primary"
            href={appPath("/login")}
          >
            Back to sign in
          </Link>
        </form>
      </Panel>
    </main>
  );
}
