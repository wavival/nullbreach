import { ButtonLink, Prompt } from "@nullbreach/ui";
import NextLink from "@/components/NextLink";
import { appPath } from "@/lib/paths";

export default function NotFound() {
  return (
    <main className="grid-backdrop grid place-items-center p-6 text-center">
      <div>
        <Prompt>404</Prompt>
        <h1 className="mt-2 font-mono text-h2">Page not found</h1>
        <ButtonLink
          className="mt-6"
          variant="ghost"
          prompt
          href={appPath("/")}
          linkAs={NextLink}
        >
          home
        </ButtonLink>
      </div>
    </main>
  );
}
