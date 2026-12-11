import { Panel } from "@nullbreach/ui";
import type { ChatEntry } from "@/components/ChatInterface";

export default function HistorySidebar({ history }: { history: ChatEntry[] }) {
  return (
    <Panel as="aside" command="history --recent" heading="Recent questions">
      {history.length === 0 ? (
        <p className="mt-3 text-body text-foreground-muted">
          Your last ten questions will appear here.
        </p>
      ) : (
        <ul className="mt-3 space-y-3">
          {history.map((item) => (
            <li
              key={item.id}
              className="border-b border-border pb-3 last:border-0"
            >
              <p className="text-body font-medium">{item.question}</p>
              <time className="text-body-sm text-foreground-subtle">
                {new Date(item.created_at).toLocaleString()}
              </time>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
