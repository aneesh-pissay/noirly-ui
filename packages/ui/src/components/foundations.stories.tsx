import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Foundations",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const ramp = [
  ["--bg-deep", "Sidebar, deepest surface"],
  ["--bg", "Page"],
  ["--surface", "Card"],
  ["--surface-2", "Raised: active row, input, avatar"],
  ["--surface-3", "Track: switch, progress"],
];

const text = [
  ["--text", "Primary"],
  ["--text-secondary", "Secondary"],
  ["--text-muted", "Muted: meta and captions"],
];

function Swatch({ token, note }: { token: string; note: string }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="h-10 w-10 shrink-0 rounded-[var(--r-sm)] shadow-[inset_0_0_0_1px_var(--hairline)]"
        style={{ background: `var(${token})` }}
      />
      <span className="flex flex-col">
        <span className="meta text-[var(--text)]">{token}</span>
        <span className="text-[0.8125rem] text-[var(--text-secondary)]">{note}</span>
      </span>
    </div>
  );
}

export const Overview: Story = {
  render: () => (
    <div className="mx-auto flex max-w-3xl flex-col gap-12 py-8">
      <header className="flex flex-col gap-2">
        <p className="eyebrow">Noirly UI 0.4</p>
        <h1 className="page-title">A desk at night with one lamp on</h1>
        <p className="lede">
          Graphite surfaces, paper-grey type, and one lit accent that marks where you are. Every
          palette shares the same ramp; only the accent changes.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="section-title">Surfaces</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {ramp.map(([t, n]) => (
            <Swatch key={t} token={t!} note={n!} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="section-title">Text</h2>
        <div className="flex flex-col gap-2">
          {text.map(([t, n]) => (
            <p key={t} style={{ color: `var(${t})` }} className="text-[0.9375rem]">
              {n} <span className="meta">{t}</span>
            </p>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="section-title">Where you are</h2>
        <p className="copy max-w-[36rem]">
          The accent appears as a 2px rule on the active nav row, the underline of the selected
          tab and the hairline of the focused field. It does not fill buttons or colour labels.
        </p>
        <div className="flex max-w-xs flex-col gap-1">
          <a className="nav-item" aria-current="page" href="#">
            Overview
          </a>
          <a className="nav-item" href="#">
            Transactions
          </a>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="section-title">Type</h2>
        <p className="display-lg">₹4,82,910</p>
        <p className="page-title">Page title, Fraunces 500</p>
        <p className="section-title">Section title, Hanken 500</p>
        <p className="copy">Body copy, Hanken 400 in the secondary text role.</p>
        <p className="meta">Meta, JetBrains Mono 12 · 2026-03-14 · INV-2041</p>
      </section>
    </div>
  ),
};
