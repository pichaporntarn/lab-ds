import type { CSSProperties, ReactNode } from "react";

/*
 * Blocks for the Foundations docs pages. They take the raw text of
 * packages/ui/src/styles/theme.css (imported with ?raw in the MDX) and read the token names
 * and values from it, so the pages never hold a second copy of the theme.
 * Swatches paint with the live CSS variables from the library stylesheet.
 */

type Vars = Record<string, string>;

/** Custom properties declared directly inside the first `<selector> { ... }` block. */
function readBlock(css: string, selector: string): Vars {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) return {};
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("\n}", start));
  const vars: Vars = {};
  for (const m of body.matchAll(/--([\w-]+):\s*([^;]+);/g)) vars[m[1]!] = m[2]!.trim();
  return vars;
}

const mono: CSSProperties = {
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
  fontSize: 12,
};
const muted: CSSProperties = { color: "rgba(0,0,0,0.5)" };
const h3: CSSProperties = {
  fontSize: 17,
  fontWeight: 700,
  margin: "28px 0 10px",
  textTransform: "capitalize",
};

function Code({ children }: { children: ReactNode }) {
  return (
    <code style={{ ...mono, background: "rgba(0,0,0,0.05)", borderRadius: 4, padding: "1px 5px" }}>
      {children}
    </code>
  );
}

/* ---------------------------------------------------------------------------
 * Colors
 * ------------------------------------------------------------------------- */

function groupOf(name: string): string {
  if (name === "background" || name === "foreground") return "base";
  if (name === "border" || name === "input" || name === "ring") return "borders and focus";
  if (name === "product-surface") return "product";
  return name.split("-")[0]!;
}

function Chip({ name, dark }: { name: string; dark?: boolean }) {
  return (
    <div
      className={dark ? "dark" : undefined}
      style={{
        background: "var(--background)",
        padding: 6,
        borderRadius: 10,
        border: "1px solid rgba(127,127,127,0.25)",
      }}
    >
      <div style={{ height: 44, borderRadius: 6, background: `var(--${name})` }} />
    </div>
  );
}

export function ColorTokens({ css }: { css: string }) {
  const light = readBlock(css, ":root");
  const dark = readBlock(css, ".dark");
  const utilities = new Set(Object.keys(readBlock(css, "@theme inline")));
  const names = Object.keys(light).filter((n) => /^(oklch|#|rgb|hsl)/.test(light[n]!));

  const groups = new Map<string, string[]>();
  for (const n of names) groups.set(groupOf(n), [...(groups.get(groupOf(n)) ?? []), n]);

  return (
    <div>
      {[...groups].map(([group, members]) => (
        <section key={group}>
          <h3 style={h3}>{group}</h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            {members.map((n) => (
              <div key={n}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                  <Chip name={n} />
                  <Chip name={n} dark />
                </div>
                <div style={{ marginTop: 6, fontWeight: 600, fontSize: 13 }}>--{n}</div>
                {utilities.has(`color-${n}`) && (
                  <div style={{ ...mono, ...muted }}>
                    bg-{n} · text-{n}
                  </div>
                )}
                <div style={{ ...mono, ...muted, fontSize: 11 }}>light {light[n]}</div>
                <div style={{ ...mono, ...muted, fontSize: 11 }}>dark {dark[n] ?? "(same)"}</div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Radius
 * ------------------------------------------------------------------------- */

export function RadiusTokens({ css }: { css: string }) {
  const base = readBlock(css, ":root").radius;
  const scale = Object.entries(readBlock(css, "@theme inline")).filter(([k]) =>
    k.startsWith("radius-"),
  );

  return (
    <div>
      <p style={{ fontSize: 14 }}>
        Base: <Code>--radius: {base}</Code>. Every step below is calculated from it, so changing{" "}
        <Code>--radius</Code> rescales all corners.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: 16,
        }}
      >
        {scale.map(([name, value]) => (
          <div key={name}>
            <div
              style={{
                height: 80,
                background: "var(--muted)",
                border: "1px solid var(--border)",
                borderRadius: value,
              }}
            />
            <div style={{ marginTop: 6, fontWeight: 600, fontSize: 13 }}>
              rounded-{name.slice("radius-".length)}
            </div>
            <div style={{ ...mono, ...muted, fontSize: 11 }}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Typography
 *
 * Inline styles, not Tailwind classes: Storybook's docs typography is unlayered
 * CSS, so it beats the library utilities (which live in a cascade layer).
 * ------------------------------------------------------------------------- */

function fontStacks(css: string) {
  const theme = readBlock(css, "@theme inline");
  return {
    sans: theme["font-sans"] ?? "",
    heading: theme["font-heading"] ?? "",
    mono: theme["font-mono"] ?? "",
  };
}

export function FontFamilies({ css }: { css: string }) {
  const stacks = fontStacks(css);
  const families = [
    { utility: "font-sans", role: "Body text and every component", value: stacks.sans },
    { utility: "font-heading", role: "Headings", value: stacks.heading },
    { utility: "font-mono", role: "Code", value: stacks.mono },
  ];
  return (
    <div style={{ display: "grid", gap: 16 }}>
      {families.map((f) => (
        <div
          key={f.utility}
          style={{ border: "1px solid rgba(0,0,0,0.1)", borderRadius: 12, padding: 16 }}
        >
          <div style={{ fontFamily: f.value, fontSize: 28, lineHeight: 1.3 }}>
            The quick brown fox jumps over the lazy dog
          </div>
          <div style={{ marginTop: 8, fontSize: 13 }}>
            <strong>{f.utility}</strong> <span style={muted}>· {f.role}</span>
          </div>
          <div style={{ ...mono, ...muted, fontSize: 11 }}>{f.value}</div>
        </div>
      ))}
    </div>
  );
}

const weights = [
  { label: "400 Regular", utility: "font-normal", weight: 400 },
  { label: "500 Medium", utility: "font-medium", weight: 500 },
  { label: "600 Semibold", utility: "font-semibold", weight: 600 },
];

export function FontWeights({ css }: { css: string }) {
  const stacks = fontStacks(css);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 120px",
        gap: 8,
        alignItems: "baseline",
      }}
    >
      {weights.map((w) => (
        <div key={w.label} style={{ display: "contents" }}>
          <div style={{ fontFamily: stacks.sans, fontWeight: w.weight, fontSize: 20 }}>
            Inter {w.label}
          </div>
          <div style={{ fontFamily: stacks.heading, fontWeight: w.weight, fontSize: 20 }}>
            Poppins {w.label}
          </div>
          <Code>{w.utility}</Code>
        </div>
      ))}
    </div>
  );
}

const scale = [
  { utility: "text-xs", size: 12, line: 16 },
  { utility: "text-sm", size: 14, line: 20 },
  { utility: "text-base", size: 16, line: 24 },
  { utility: "text-lg", size: 18, line: 28 },
  { utility: "text-xl", size: 20, line: 28 },
  { utility: "text-2xl", size: 24, line: 32 },
  { utility: "text-3xl", size: 30, line: 36 },
];

export function TypeScale({ css }: { css: string }) {
  const { sans } = fontStacks(css);
  return (
    <div>
      {scale.map((s) => (
        <div
          key={s.utility}
          style={{
            display: "grid",
            gridTemplateColumns: "110px 110px 1fr",
            alignItems: "baseline",
            gap: 12,
            padding: "8px 0",
            borderBottom: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          <Code>{s.utility}</Code>
          <span style={{ ...mono, ...muted, fontSize: 11 }}>
            {s.size}px / {s.line}px
          </span>
          <span style={{ fontFamily: sans, fontSize: s.size, lineHeight: `${s.line}px` }}>
            Save changes
          </span>
        </div>
      ))}
    </div>
  );
}
