import Link from "next/link";
import type { LinkRendererProps } from "@nullbreach/ui";

/** Adapter that lets @nullbreach/ui links navigate with the Next.js router. */
export default function NextLink({ href, ...props }: LinkRendererProps) {
  return <Link href={href} {...props} />;
}
