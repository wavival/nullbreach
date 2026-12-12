import type { Meta, StoryObj } from "@storybook/react-vite";
import { ButtonLink } from "@/atoms/button";
import { CommandLine } from "@/atoms/command-line";
import { DisplayHeading } from "@/atoms/display-heading";
import { Eyebrow } from "@/atoms/eyebrow";
import { PageLoader } from "@/atoms/page-loader";
import { SectionLabel } from "@/atoms/section-label";
import { Text } from "@/atoms/text";
import { BulletList } from "@/molecules/bullet-list";
import { FeatureCard } from "@/molecules/feature-card";
import { JsonBlock } from "@/molecules/json-block";
import { MetricList } from "@/molecules/metric-list";
import { ProfileCard } from "@/molecules/profile-card";
import { SectionHeading } from "@/molecules/section-heading";
import { StepList } from "@/molecules/step-list";
import { Surface } from "@/molecules/surface";
import { WindowFrame } from "@/molecules/window-frame";
import { FindingsPanel } from "@/organisms/findings-panel";
import { SiteHeader } from "@/organisms/site-header";
import {
  Cluster,
  Grid,
  GridItem,
  SplitLayout,
  Stack,
} from "@/templates/layout";
import { Section } from "@/templates/section";

const meta = {
  title: "Templates/Landing",
  component: Section,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Header: Story = {
  render: () => (
    <SiteHeader
      sticky
      width="content"
      brandHref="#"
      navLabel="Main navigation"
      items={[
        { label: "features", href: "#features" },
        { label: "how-it-works", href: "#how" },
      ]}
      languages={[
        { lang: "es", href: "#es", label: "es" },
        { lang: "en", href: "#en", label: "en", current: true },
      ]}
      cta={{ label: "sign in", href: "#login" }}
      menuLabel="Open menu"
    />
  ),
};

export const Hero: Story = {
  render: () => (
    <Section spacing="hero" scanlines>
      <WindowFrame title="nullbreach / scan" padded={false}>
        <SplitLayout>
          <Stack gap="lg">
            <CommandLine>scan --target ./src</CommandLine>
            <Eyebrow>✦ AI-powered cybersecurity assistant</Eyebrow>
            <DisplayHeading level={1} caret>
              Find vulnerabilities before attackers do.
            </DisplayHeading>
            <Text lead marker="# ">
              Static analysis and an AI chat that reason about OWASP.
            </Text>
            <Cluster>
              <ButtonLink size="lg" href="#login" prompt>
                sign in
              </ButtonLink>
              <ButtonLink size="lg" variant="ghost" href="#features" prompt>
                see features
              </ButtonLink>
            </Cluster>
          </Stack>
          <FindingsPanel
            label="Findings summary"
            counts={{ critical: 3, high: 7, medium: 12, low: 21 }}
            findings={[
              {
                severity: "critical",
                title: "SQL injection",
                location: "api/users.ts:42",
              },
              { severity: "high", title: "XSS", location: "render.tsx:88" },
            ]}
            progress={{ value: 72, label: "scanning… 72%" }}
          />
        </SplitLayout>
      </WindowFrame>
    </Section>
  ),
};

export const Features: Story = {
  render: () => (
    <Section>
      <SectionHeading
        label="$ ls ./tools"
        title="Offensive and defensive security, in one place"
        description="Tools for developers and security teams."
      />
      <Grid>
        <GridItem>
          <FeatureCard
            command="nullbreach chat"
            icon="▢"
            title="Cybersecurity chat"
          >
            Discuss vulnerabilities with actionable context.
          </FeatureCard>
        </GridItem>
        <GridItem span="half">
          <WindowFrame as="article" title="stack.json" padded={false}>
            <JsonBlock
              command="cat stack.json"
              entries={{ ai: "OpenAI API", auth: "JWT" }}
            />
          </WindowFrame>
        </GridItem>
        <GridItem span="half">
          <Surface as="article">
            <Stack>
              <SectionLabel>$ info --technical</SectionLabel>
              <BulletList
                items={["Per-user history.", "Severity and remediation."]}
              />
            </Stack>
          </Surface>
        </GridItem>
        <GridItem span="full">
          <MetricList
            items={[
              { value: "OWASP", label: "Top 10 coverage" },
              { value: "SAST", label: "Code analysis" },
            ]}
          />
        </GridItem>
      </Grid>
    </Section>
  ),
};

export const Steps: Story = {
  render: () => (
    <Section tone="band" scanlines>
      <SectionHeading
        variant="plain"
        label="$ history --steps"
        title="Three steps"
      />
      <StepList
        steps={[
          {
            command: "auth login",
            title: "Create your account",
            description: "Register and sign in.",
          },
          {
            command: "scan ./src",
            title: "Ask or analyze",
            description: "Send code to the analyzer.",
          },
        ]}
      />
    </Section>
  ),
};

export const Profile: Story = {
  render: () => (
    <Section spacing="end" centered aria-label="About">
      <ProfileCard
        image={{
          src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E",
          alt: "Portrait placeholder",
        }}
        label="$ whoami"
        name="Author"
        link={{ href: "https://example.com", label: "@author" }}
      >
        Full-stack developer.
      </ProfileCard>
    </Section>
  ),
};

export const Loader: Story = {
  render: () => <PageLoader />,
};
