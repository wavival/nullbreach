"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  Button,
  FormField,
  Input,
  Notice,
  Panel,
  Prompt,
} from "@nullbreach/ui";
import { appPath } from "@/lib/paths";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const response = await fetch(appPath("/api/auth/forgot-password"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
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
          <Prompt user="root@nullbreach">auth reset</Prompt>
          <h1 className="font-mono text-h2">Reset password</h1>
          <p className="text-body text-foreground-muted">
            Enter your email and we will send a reset link if the account
            exists.
          </p>
          <FormField id="forgot-email" label="Email">
            <Input
              id="forgot-email"
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </FormField>
          {message && <Notice>{message}</Notice>}
          <Button type="submit" fullWidth disabled={loading}>
            {loading ? "Sending…" : "Send reset link"}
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
