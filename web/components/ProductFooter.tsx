import { SiteFooter } from "@nullbreach/ui";
import NextLink from "@/components/NextLink";
import { appPath } from "@/lib/paths";

const REPOSITORY_URL = "https://github.com/wavival/nullbreach";
const API_DOCS_URL = `${REPOSITORY_URL}/blob/dev/internal/api.md`;

export default function ProductFooter() {
  return (
    <SiteFooter
      brandHref={appPath("/")}
      tagline="AI-powered cybersecurity assistant."
      linkAs={NextLink}
      groups={[
        {
          label: "Product resources",
          links: [
            { label: "repository", href: REPOSITORY_URL, external: true },
            { label: "api-docs", href: API_DOCS_URL, external: true },
            { label: "landing", href: appPath("/") },
          ],
        },
      ]}
      bottom={`MIT · © ${new Date().getFullYear()} NullBreach · Valentina Ramírez`}
    />
  );
}
