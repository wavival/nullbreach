import { cn } from "@/lib/cn";

export interface PageLoaderProps {
  className?: string;
}

/**
 * Full-screen splash that types the wordmark. Decorative: the consumer hides
 * it by setting `data-hidden` on `[data-page-loader]` once the page is ready.
 */
export function PageLoader({ className }: PageLoaderProps) {
  return (
    <div
      data-page-loader=""
      aria-hidden="true"
      className={cn(
        "fixed inset-0 z-(--nb-z-loader) grid place-items-center bg-bg opacity-100 transition-opacity duration-200 data-[hidden]:pointer-events-none data-[hidden]:opacity-0",
        className,
      )}
    >
      <span className="inline-block w-0 animate-type overflow-hidden font-mono text-h3 font-bold whitespace-nowrap text-foreground">
        <span className="text-primary">[null</span>breach
        <span className="text-primary">]</span>
      </span>
    </div>
  );
}
