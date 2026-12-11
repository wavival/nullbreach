"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@nullbreach/ui";
import LogoutButton from "@/components/LogoutButton";
import NextLink from "@/components/NextLink";
import { appPath } from "@/lib/paths";

export default function AppNavigation({ email }: { email?: string | null }) {
  const pathname = usePathname();
  const dashboardPath = appPath("/dashboard");
  const analyzePath = appPath("/analyze");
  return (
    <SiteHeader
      className="bg-surface"
      brandHref={dashboardPath}
      navLabel="Application navigation"
      linkAs={NextLink}
      items={[
        {
          label: "chat",
          href: dashboardPath,
          current: pathname === dashboardPath,
        },
        {
          label: "analyze",
          href: analyzePath,
          current: pathname === analyzePath,
        },
      ]}
      actions={
        <>
          <span className="hidden font-mono text-body-sm text-foreground-muted sm:block">
            {email}
          </span>
          <LogoutButton />
        </>
      }
    />
  );
}
