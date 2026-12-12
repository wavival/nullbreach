import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { LinkRendererProps } from "@/index";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
  Brand,
  Button,
  ButtonLink,
  GoogleMark,
  Input,
  Label,
  PasswordInput,
  Prompt,
  SeverityBadge,
  SeverityDot,
  SkipLink,
  Tag,
  TerminalLink,
  cn,
} from "@/index";

function RouterLink({ children, ...props }: LinkRendererProps) {
  return (
    <a data-router="true" {...props}>
      {children}
    </a>
  );
}

describe("server rendering", () => {
  it("renders every atom without a DOM", () => {
    const html = renderToStaticMarkup(
      <>
        <Brand />
        <Button prompt>go</Button>
        <ButtonLink href="/x" external>
          docs
        </ButtonLink>
        <GoogleMark />
        <Label htmlFor="a">A</Label>
        <Input id="a" />
        <PasswordInput id="p" />
        <Prompt user="root@nullbreach">init</Prompt>
        <SeverityBadge severity="critical">3</SeverityBadge>
        <SeverityDot severity="low" />
        <SkipLink />
        <Tag>xss</Tag>
        <TerminalLink href="/chat" current>
          chat
        </TerminalLink>
      </>,
    );
    expect(html).toContain('type="button"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noreferrer"');
    expect(html).toContain('type="password"');
    expect(html).toContain("root@nullbreach:~$ init");
    expect(html).toContain("CRIT");
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('href="#main"');
  });
});

describe("Button", () => {
  it("calls onClick when enabled only", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Save</Button>);
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("applies variant, size and width classes", () => {
    render(
      <Button variant="ghost" size="lg" fullWidth>
        Wide
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Wide" });
    expect(button.className).toContain("border-border");
    expect(button.className).toContain("w-full");
  });

  it("renders a link through the consumer's router component", () => {
    render(
      <ButtonLink href="/dashboard" linkAs={RouterLink} variant="outline">
        Open
      </ButtonLink>,
    );
    const link = screen.getByRole("link", { name: "Open" });
    expect(link).toHaveAttribute("data-router", "true");
    expect(link).not.toHaveAttribute("target");
  });
});

describe("Brand", () => {
  it("is a named link when given an href and plain text otherwise", () => {
    const { rerender } = render(<Brand href="/" linkAs={RouterLink} />);
    expect(screen.getByRole("link", { name: "NullBreach" })).toHaveAttribute(
      "data-router",
    );
    rerender(<Brand size="sm" />);
    expect(screen.queryByRole("link")).toBeNull();
  });
});

describe("PasswordInput", () => {
  it("toggles visibility with translated labels", async () => {
    const user = userEvent.setup();
    render(
      <>
        <label htmlFor="pw">Contraseña</label>
        <PasswordInput
          id="pw"
          showLabel="Mostrar contraseña"
          hideLabel="Ocultar contraseña"
          showText="mostrar"
          hideText="ocultar"
        />
      </>,
    );
    const input = screen.getByLabelText("Contraseña");
    expect(input).toHaveAttribute("type", "password");
    await user.click(
      screen.getByRole("button", { name: "Mostrar contraseña" }),
    );
    expect(input).toHaveAttribute("type", "text");
    const toggle = screen.getByRole("button", { name: "Ocultar contraseña" });
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(toggle).toHaveTextContent("ocultar");
  });
});

describe("TerminalLink", () => {
  it("omits the prompt and current marker when asked", () => {
    render(
      <TerminalLink href="/a" prompt={false}>
        plain
      </TerminalLink>,
    );
    const link = screen.getByRole("link", { name: "plain" });
    expect(link).not.toHaveAttribute("aria-current");
    expect(link.textContent).toBe("plain");
  });
});

describe("Prompt", () => {
  it("renders a bare symbol with no user or command", () => {
    render(<Prompt symbol="#" data-testid="p" />);
    expect(screen.getByTestId("p").textContent).toBe("#");
  });
});

describe("cn", () => {
  it("keeps only truthy class names", () => {
    expect(cn("a", false, null, undefined, "b")).toBe("a b");
  });
});
