import type { AnchorHTMLAttributes, ComponentType, ReactNode } from "react";

/**
 * Props every link renderer receives. The library never imports a router:
 * a consumer passes its own component (for example next/link) as `linkAs`.
 */
export interface LinkRendererProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children?: ReactNode;
}

export type LinkComponent = ComponentType<LinkRendererProps> | "a";

export function externalLinkProps(external?: boolean) {
  return external ? { target: "_blank", rel: "noreferrer" } : {};
}
