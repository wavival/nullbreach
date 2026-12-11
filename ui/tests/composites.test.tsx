import { render, screen, within } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  FormField,
  Input,
  Notice,
  OutputBlock,
  Panel,
  Prose,
  Textarea,
  SiteFooter,
  SiteHeader,
  TagList,
  WindowFrame,
  describedBy,
} from "@/index";

describe("FormField", () => {
  it("wires label, hint and error to the control", () => {
    render(
      <FormField id="email" label="Email" hint="Work email" error="Required">
        <Input
          id="email"
          aria-describedby={describedBy("email", { hint: 1, error: 1 })}
        />
      </FormField>,
    );
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAccessibleDescription("Work email Required");
    expect(screen.getByRole("alert")).toHaveTextContent("Required");
  });

  it("has no description without hint or error", () => {
    expect(describedBy("x")).toBeUndefined();
  });
});

describe("WindowFrame and Panel", () => {
  it("render on the server with their titles", () => {
    const html = renderToStaticMarkup(
      <>
        <WindowFrame title="nullbreach / scan" as="article" interactive>
          body
        </WindowFrame>
        <WindowFrame padded={false}>untitled</WindowFrame>
        <Panel as="aside" command="history --recent" heading="Recent">
          list
        </Panel>
        <Panel headingLevel={3} heading="Small" />
        <Panel>bare</Panel>
      </>,
    );
    expect(html).toContain("<article");
    expect(html).toContain("nullbreach / scan");
    expect(html).toContain("<aside");
    expect(html).toContain("<h3");
  });
});

describe("TagList", () => {
  it("renders a labelled list", () => {
    render(<TagList label="Issues" items={["XSS", "SQLi"]} />);
    const list = screen.getByRole("list", { name: "Issues" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
  });
});

describe("SiteHeader", () => {
  it("marks the current item and renders actions", () => {
    render(
      <SiteHeader
        brandHref="/"
        navLabel="Main"
        items={[
          { label: "chat", href: "/chat", current: true },
          { label: "repo", href: "https://example.com", external: true },
        ]}
        actions={<button type="button">Sign out</button>}
      />,
    );
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "chat" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(nav).getByRole("link", { name: "repo" })).toHaveAttribute(
      "target",
      "_blank",
    );
    expect(screen.getByRole("button", { name: "Sign out" })).toBeVisible();
  });

  it("renders only the brand without items or actions", () => {
    render(<SiteHeader brandHref="/" navLabel="Main" />);
    expect(screen.queryByRole("navigation")).toBeNull();
  });
});

describe("SiteFooter", () => {
  it("renders groups with titles and the bottom line", () => {
    render(
      <SiteFooter
        brandHref="/"
        tagline="AI assistant."
        groups={[
          {
            label: "Resources",
            title: "Resources",
            links: [
              {
                label: "repository",
                href: "https://example.com",
                external: true,
              },
              { label: "landing", href: "/" },
            ],
          },
          { label: "Untitled", links: [] },
        ]}
        bottom="MIT"
      />,
    );
    expect(screen.getByRole("heading", { name: "Resources" })).toBeVisible();
    expect(screen.getByText("# AI assistant.")).toBeVisible();
    expect(screen.getByText("MIT")).toBeVisible();
  });

  it("renders without tagline or bottom", () => {
    const html = renderToStaticMarkup(<SiteFooter groups={[]} />);
    expect(html).toContain("<footer");
  });
});

describe("Textarea, Notice and OutputBlock", () => {
  it("render with roles and code styling", () => {
    render(
      <>
        <label htmlFor="code">Code</label>
        <Textarea id="code" code />
        <Textarea aria-label="Plain" />
        <Notice tone="error">Bad input</Notice>
        <Notice>Sent</Notice>
        <OutputBlock>result</OutputBlock>
      </>,
    );
    expect(screen.getByLabelText("Code").className).toContain("font-mono");
    expect(screen.getByLabelText("Plain").className).not.toContain("font-mono");
    expect(screen.getByRole("alert")).toHaveTextContent("Bad input");
    expect(screen.getByRole("status")).toHaveTextContent("Sent");
    expect(screen.getByText("result")).toBeVisible();
  });
});

describe("Prose", () => {
  it("wraps rendered markdown", () => {
    const html = renderToStaticMarkup(
      <Prose className="extra">
        <h2>Title</h2>
      </Prose>,
    );
    expect(html).toContain("extra");
    expect(html).toContain("<h2>Title</h2>");
  });
});
