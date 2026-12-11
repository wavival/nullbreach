"use client";

import { FormEvent, useState } from "react";
import { appPath } from "@/lib/paths";
import {
  Button,
  Notice,
  OutputBlock,
  Panel,
  Prompt,
  Textarea,
} from "@nullbreach/ui";

export default function CodeAnalyzer() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await fetch(appPath("/api/analyze"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error ?? "Unable to analyze code.");
      setResult(data.vulnerabilities);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Unable to analyze code.",
      );
    } finally {
      setLoading(false);
    }
  }
  return (
    <Panel className="mx-auto w-full max-w-[72rem]">
      <Prompt>nullbreach scan ./src</Prompt>
      <h1 className="mt-2 font-mono text-h3">OWASP code analyzer</h1>
      <p className="mt-1 text-body text-foreground-muted">
        Paste a snippet for an AI-assisted security review.
      </p>
      <form onSubmit={submit} className="mt-5 space-y-3">
        <label className="block text-body font-medium" htmlFor="source-code">
          Source code
        </label>
        <Textarea
          id="source-code"
          code
          value={code}
          onChange={(event) => setCode(event.target.value)}
          rows={16}
          spellCheck={false}
          placeholder="// Paste code here"
        />
        {error && <Notice tone="error">{error}</Notice>}
        {result && <OutputBlock aria-live="polite">{result}</OutputBlock>}
        <Button type="submit" disabled={loading}>
          {loading ? "Analyzing…" : "Analyze code"}
        </Button>
      </form>
    </Panel>
  );
}
