import { Prompt } from "@nullbreach/ui";

export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading NullBreach"
      className="grid min-h-screen place-items-center bg-bg p-6"
    >
      <Prompt user="root@nullbreach">
        loading<span className="loading-dots">...</span>
      </Prompt>
    </main>
  );
}
