import { render, screen, within } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Cluster,
  CommandLine,
  Container,
  DisplayHeading,
  Eyebrow,
  FeatureCard,
  FindingsPanel,
  Grid,
  GridItem,
  IconTile,
  JsonBlock,
  LanguageSwitch,
  MetricList,
  PageLoader,
  ProfileCard,
  ScanProgress,
  Section,
  SectionHeading,
  SiteFooter,
  SiteHeader,
  SplitLayout,
  Stack,
  StepList,
  Surface,
  Tag,
  Text,
} from "@/index";

describe("landing atoms", () => {
  it("render the prompt, heading levels and markers", () => {
    render(
      <>
        <CommandLine user="me@box" path="/tmp">
          ls
        </CommandLine>
        <DisplayHeading level={1} caret>
          Title
        </DisplayHeading>
        <DisplayHeading level={3} size="card" prompt={false}>
          Card
        </DisplayHeading>
        <Text lead marker="# ">
          Lead
        </Text>
        <Text tone="default">Plain</Text>
        <Eyebrow>tag</Eyebrow>
        <IconTile size="sm">01</IconTile>
      </>,
    );
    expect(screen.getByText("me@box")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "> Title",
    );
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
      /^Card$/,
    );
    expect(screen.getByText("Lead")).toHaveTextContent("# Lead");
  });

  it("marks the loader decorative and hideable", () => {
    const html = renderToStaticMarkup(<PageLoader />);
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain("data-page-loader");
  });
});

describe("landing molecules", () => {
  it("lists metrics, steps and JSON entries", () => {
    render(
      <>
        <MetricList items={[{ value: "OWASP", label: "Top 10" }]} />
        <StepList
          steps={[{ command: "scan", title: "Scan", description: "Go" }]}
        />
        <JsonBlock command="cat a.json" entries={{ a: "1", b: "2" }} />
        <JsonBlock entries={{ only: "x" }} />
      </>,
    );
    expect(screen.getByText("OWASP").tagName).toBe("DT");
    expect(screen.getByRole("listitem")).toHaveTextContent(
      "01$ nullbreach scan",
    );
    expect(screen.getByText(/cat a.json/)).toBeInTheDocument();
  });

  it("marks the current language", () => {
    render(
      <LanguageSwitch
        options={[
          { lang: "es", href: "/", label: "es" },
          { lang: "en", href: "/en", label: "en", current: true },
        ]}
      />,
    );
    const group = screen.getByRole("group", { name: "Language / Idioma" });
    expect(within(group).getByText("en")).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(group).getByText("es")).not.toHaveAttribute("aria-current");
  });

  it("renders headings, cards, profile and progress", () => {
    render(
      <>
        <SectionHeading label="$ ls" title="Tools" description="All" />
        <SectionHeading variant="plain" title="Plain" />
        <FeatureCard command="nb chat" icon="▢" title="Chat">
          Talk
        </FeatureCard>
        <ProfileCard
          image={{ src: "/p.webp", alt: "Portrait" }}
          name="Author"
          link={{ href: "https://example.com", label: "@a" }}
        >
          Bio
        </ProfileCard>
        <ProfileCard image={{ src: "/q.webp", alt: "Other" }} name="Bare" />
        <ScanProgress value={140} label="done" />
        <Surface padding="md">s</Surface>
      </>,
    );
    expect(screen.getByRole("heading", { name: "Tools" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Portrait" })).toHaveAttribute(
      "loading",
      "lazy",
    );
    expect(screen.getByRole("link", { name: "@a" })).toHaveAttribute(
      "rel",
      "noreferrer",
    );
  });
});

describe("FindingsPanel", () => {
  it("shows only the given severities in order", () => {
    render(
      <FindingsPanel
        label="Findings"
        counts={{ low: 1, critical: 2 }}
        findings={[{ severity: "high", title: "XSS", location: "a.ts:1" }]}
      />,
    );
    const panel = screen.getByRole("group", { name: "Findings" });
    expect(panel).toHaveTextContent("XSS");
    expect(panel.textContent?.indexOf("2")).toBeLessThan(
      panel.textContent?.indexOf("1") ?? 0,
    );
  });
});

describe("SiteHeader landing options", () => {
  it("collapses navigation and repeats the call to action in the menu", () => {
    render(
      <SiteHeader
        sticky
        width="content"
        brandHref="#"
        navLabel="Main"
        items={[{ label: "features", href: "#f" }]}
        languages={[{ lang: "en", href: "/en", label: "en", current: true }]}
        cta={{ label: "sign in", href: "/login", external: true }}
        menuLabel="Open menu"
      />,
    );
    expect(screen.getAllByRole("link", { name: /sign in/ })).toHaveLength(2);
    expect(screen.getByLabelText("Open menu")).toBeInTheDocument();
  });
});

describe("layout atoms", () => {
  it("render on the server", () => {
    const html = renderToStaticMarkup(
      <>
        <Section id="a" scanlines>
          <Grid>
            <GridItem span="full">x</GridItem>
            <GridItem span="half">y</GridItem>
            <GridItem>z</GridItem>
          </Grid>
        </Section>
        <Section tone="band" spacing="end" centered>
          <SplitLayout>
            <Stack gap="sm" padding="xl">
              a
            </Stack>
            <Cluster gap="lg">b</Cluster>
          </SplitLayout>
        </Section>
        <Section spacing="hero">h</Section>
        <Container>c</Container>
      </>,
    );
    expect(html).toContain('id="a"');
    expect(html.match(/<section/g)).toHaveLength(3);
  });
});

describe("landing parity options", () => {
  it("puts bottom links on the legal line of the footer", () => {
    render(
      <SiteFooter
        inset={false}
        groups={[
          {
            label: "Product",
            title: "Product",
            links: [{ label: "login", href: "/login" }],
          },
        ]}
        bottomLinks={{
          label: "Profiles",
          links: [
            {
              label: "instagram",
              href: "https://instagram.com/x",
              external: true,
            },
          ],
        }}
        bottom="MIT"
      />,
    );
    const legal = screen.getByText("MIT").parentElement as HTMLElement;
    expect(
      within(legal).getByRole("navigation", { name: "Profiles" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("contentinfo").className).not.toContain("px-lg");
  });

  it("keeps the inset by default", () => {
    render(<SiteFooter groups={[]} />);
    expect(screen.getByRole("contentinfo").className).toContain("px-lg");
  });

  it("drops the top padding of a continued section", () => {
    const html = renderToStaticMarkup(<Section spacing="continued">c</Section>);
    expect(html).toContain("pb-section");
    expect(html).not.toContain("py-section");
  });

  it("keeps a nowrap cluster on one row", () => {
    const html = renderToStaticMarkup(
      <>
        <Cluster nowrap>a</Cluster>
        <Cluster>b</Cluster>
      </>,
    );
    const [nowrap, wrap] = html.split("</div>");
    expect(nowrap).not.toContain("flex-wrap");
    expect(wrap).toContain("flex-wrap");
  });

  it("uses the compact display size on narrow screens", () => {
    render(<DisplayHeading level={1}>Hero</DisplayHeading>);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.className).toContain("text-display-compact");
    expect(heading.className).toContain("sm:text-display");
  });

  it("renders tags at the tag size", () => {
    render(<Tag>XSS</Tag>);
    expect(screen.getByText("XSS").className).toContain("text-tag");
  });
});
