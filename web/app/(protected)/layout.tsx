import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getCurrentSession } from "@/lib/auth";
import AppNavigation from "@/components/AppNavigation";
import ProductFooter from "@/components/ProductFooter";
import { appPath } from "@/lib/paths";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getCurrentSession();
  if (!session?.user?.id) redirect(appPath("/login"));
  return (
    <div className="app-shell grid-backdrop">
      <AppNavigation email={session.user.email} />
      <main id="main" className="app-main terminal-enter">
        {children}
      </main>
      <ProductFooter />
    </div>
  );
}
