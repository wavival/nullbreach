import type { ReactNode } from "react";
import { DisplayHeading } from "@/atoms/display-heading";
import { IconTile } from "@/atoms/icon-tile";
import { WindowFrame } from "@/molecules/window-frame";

export interface FeatureCardProps {
  /** Window title, `nullbreach chat`. */
  command: string;
  icon: ReactNode;
  title: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Interactive terminal window that presents one feature. */
export function FeatureCard({
  command,
  icon,
  title,
  children,
  className,
}: FeatureCardProps) {
  return (
    <WindowFrame
      as="article"
      title={command}
      padded={false}
      interactive
      className={className}
      bodyClassName="flex min-h-[13.5rem] flex-col items-start gap-md p-xl"
    >
      <IconTile aria-hidden="true">{icon}</IconTile>
      <DisplayHeading level={3} size="card">
        {title}
      </DisplayHeading>
      <p className="text-body text-foreground-muted">{children}</p>
    </WindowFrame>
  );
}
