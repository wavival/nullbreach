export const NAVIGATION = [
  { label: "intro", href: "/" },
  { label: "getting-started", href: "/getting-started/" },
  { label: "architecture", href: "/architecture/" },
  { label: "api", href: "/api/" },
  { label: "ui", href: "/ui/" },
] as const;

export function isCurrent(href: string, pathname: string): boolean {
  const normalize = (path: string) => (path.endsWith("/") ? path : `${path}/`);
  return normalize(href) === normalize(pathname);
}
