import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ProseProps = HTMLAttributes<HTMLDivElement>;

/** Typography for long-form rendered Markdown (headings, lists, code, tables). */
export function Prose({ className, ...props }: ProseProps) {
  return (
    <div
      className={cn(
        "max-w-[48rem] text-body-lg leading-relaxed text-foreground",
        "[&_h1]:mb-lg [&_h1]:font-mono [&_h1]:text-h2",
        "[&_h2]:mb-md [&_h2]:mt-2xl [&_h2]:font-mono [&_h2]:text-h3",
        "[&_h3]:mb-sm [&_h3]:mt-xl [&_h3]:font-mono [&_h3]:text-h4",
        "[&_p]:my-md [&_ul]:my-md [&_ul]:list-disc [&_ul]:pl-xl [&_ol]:my-md [&_ol]:list-decimal [&_ol]:pl-xl [&_li]:my-xs",
        "[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-primary-hover",
        "[&_code]:rounded [&_code]:bg-surface-alt [&_code]:px-xs [&_code]:font-mono [&_code]:text-code",
        "[&_pre]:my-lg [&_pre]:overflow-x-auto [&_pre]:rounded [&_pre]:border [&_pre]:border-border [&_pre]:bg-bg-deep [&_pre]:p-lg [&_pre_code]:bg-transparent [&_pre_code]:p-0",
        "[&_table]:my-lg [&_table]:w-full [&_table]:border-collapse [&_table]:text-body [&_th]:border-b [&_th]:border-border [&_th]:p-sm [&_th]:text-left [&_th]:font-mono [&_td]:border-b [&_td]:border-border/60 [&_td]:p-sm",
        "[&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:pl-lg [&_blockquote]:text-foreground-muted",
        className,
      )}
      {...props}
    />
  );
}
