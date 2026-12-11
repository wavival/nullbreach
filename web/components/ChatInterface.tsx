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

export type ChatEntry = {
  id: string;
  question: string;
  response: string;
  created_at: string;
};

export default function ChatInterface({
  onCreated,
}: {
  onCreated: (entry: ChatEntry) => void;
}) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    setError(null);
    setAnswer(null);
    try {
      const response = await fetch(appPath("/api/chat"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error ?? "Unable to send the message.");
      setAnswer(data.response);
      setQuestion("");
      onCreated({
        id: data.id,
        question,
        response: data.response,
        created_at: data.timestamp,
      });
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Unable to send the message.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Panel>
      <Prompt>nullbreach chat</Prompt>
      <h1 className="mt-2 font-mono text-h3">Security chat</h1>
      <p className="mt-1 text-body text-foreground-muted">
        Ask about vulnerabilities, security controls, or secure coding.
      </p>
      <form onSubmit={submit} className="mt-5 space-y-3">
        <label className="block text-body font-medium" htmlFor="question">
          Your question
        </label>
        <Textarea
          id="question"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          rows={6}
          placeholder="How should I prevent SQL injection?"
        />
        {error && <Notice tone="error">{error}</Notice>}
        {answer && <OutputBlock aria-live="polite">{answer}</OutputBlock>}
        <Button type="submit" disabled={loading}>
          {loading ? "Thinking…" : "Ask NullBreach"}
        </Button>
      </form>
    </Panel>
  );
}
