import type { Meta, StoryObj } from "@storybook/react-vite";

// ─── 데이터 ───────────────────────────────────────────────

const primitiveGroups: Record<string, { name: string; hex: string }[]> = {
  "Primary (Brand Green)": [
    { name: "--primary-50", hex: "#e5fdf2" },
    { name: "--primary-100", hex: "#ccfae5" },
    { name: "--primary-200", hex: "#99f2ba" },
    { name: "--primary-300", hex: "#66e690" },
    { name: "--primary-400", hex: "#33d966" },
    { name: "--primary-500", hex: "#00cd3c" },
    { name: "--primary-600", hex: "#009930" },
    { name: "--primary-700", hex: "#007a26" },
    { name: "--primary-800", hex: "#005c1c" },
    { name: "--primary-900", hex: "#003d12" },
  ],
  Grey: [
    { name: "--grey-50", hex: "#f9f9f9" },
    { name: "--grey-100", hex: "#f2f2f2" },
    { name: "--grey-200", hex: "#dddddd" },
    { name: "--grey-300", hex: "#bbbbbb" },
    { name: "--grey-400", hex: "#999999" },
    { name: "--grey-500", hex: "#888888" },
    { name: "--grey-600", hex: "#666666" },
    { name: "--grey-700", hex: "#505050" },
    { name: "--grey-800", hex: "#333333" },
    { name: "--grey-900", hex: "#1a1a1a" },
  ],
  Red: [
    { name: "--red-50", hex: "#fff5f5" },
    { name: "--red-100", hex: "#ffeaeb" },
    { name: "--red-200", hex: "#ffd5d6" },
    { name: "--red-300", hex: "#ffbfc1" },
    { name: "--red-400", hex: "#ffa8ab" },
    { name: "--red-500", hex: "#ff9295" },
    { name: "--red-600", hex: "#d94c5e" },
    { name: "--red-700", hex: "#aa2535" },
    { name: "--red-800", hex: "#801020" },
    { name: "--red-900", hex: "#4d0008" },
  ],
  Green: [
    { name: "--green-50", hex: "#f3f9e9" },
    { name: "--green-100", hex: "#e2efc7" },
    { name: "--green-200", hex: "#c4e090" },
    { name: "--green-300", hex: "#add464" },
    { name: "--green-400", hex: "#9cca42" },
    { name: "--green-500", hex: "#8ac121" },
    { name: "--green-600", hex: "#6e9a1a" },
    { name: "--green-700", hex: "#537414" },
    { name: "--green-800", hex: "#374d0d" },
    { name: "--green-900", hex: "#1c2707" },
  ],
  Blue: [
    { name: "--blue-50", hex: "#e6f7ff" },
    { name: "--blue-100", hex: "#ccf0ff" },
    { name: "--blue-200", hex: "#99e6f2" },
    { name: "--blue-300", hex: "#66c9e8" },
    { name: "--blue-400", hex: "#33b5e5" },
    { name: "--blue-500", hex: "#00a1f1" },
    { name: "--blue-600", hex: "#0078d7" },
    { name: "--blue-700", hex: "#0058b3" },
    { name: "--blue-800", hex: "#003a6b" },
    { name: "--blue-900", hex: "#001a33" },
  ],
  Yellow: [
    { name: "--yellow-50", hex: "#fff7d6" },
    { name: "--yellow-100", hex: "#ffe7b8" },
    { name: "--yellow-200", hex: "#fde9a8" },
    { name: "--yellow-300", hex: "#fbe88b" },
    { name: "--yellow-400", hex: "#f7d96b" },
    { name: "--yellow-500", hex: "#f2c94c" },
    { name: "--yellow-600", hex: "#d97700" },
    { name: "--yellow-700", hex: "#a65a00" },
    { name: "--yellow-800", hex: "#6b4a00" },
    { name: "--yellow-900", hex: "#3a2a00" },
  ],
  "White (opacity)": [
    { name: "--white-10", hex: "#ffffff1a" },
    { name: "--white-20", hex: "#ffffff33" },
    { name: "--white-30", hex: "#ffffff4d" },
    { name: "--white-40", hex: "#ffffff66" },
    { name: "--white-50", hex: "#ffffff80" },
    { name: "--white-60", hex: "#ffffff99" },
    { name: "--white-70", hex: "#ffffffb2" },
    { name: "--white-80", hex: "#ffffffcc" },
    { name: "--white-90", hex: "#ffffffe5" },
    { name: "--white-100", hex: "#ffffff" },
  ],
  "Black (opacity)": [
    { name: "--black-10", hex: "#0000001a" },
    { name: "--black-20", hex: "#00000033" },
    { name: "--black-30", hex: "#0000004d" },
    { name: "--black-40", hex: "#00000066" },
    { name: "--black-50", hex: "#00000080" },
    { name: "--black-60", hex: "#00000099" },
    { name: "--black-70", hex: "#000000b2" },
    { name: "--black-80", hex: "#000000cc" },
    { name: "--black-90", hex: "#000000e5" },
    { name: "--black-100", hex: "#000000" },
  ],
  General: [{ name: "--general-900", hex: "#131927" }],
};

const semanticGroups: Record<string, { name: string; ref: string }[]> = {
  Surface: [
    { name: "--surface-white", ref: "--white-100" },
    { name: "--surface-light-grey", ref: "--grey-50" },
    { name: "--surface-grey", ref: "--grey-100" },
    { name: "--surface-accent", ref: "--primary-500" },
    { name: "--surface-secondary", ref: "--green-500" },
    { name: "--surface-active", ref: "--primary-600" },
    { name: "--surface-pressed", ref: "--primary-700" },
    { name: "--surface-black", ref: "--black-100" },
  ],
  Text: [
    { name: "--text-primary-black", ref: "--black-100" },
    { name: "--text-primary-white", ref: "--white-100" },
    { name: "--text-secondary-dark-grey", ref: "--grey-700" },
    { name: "--text-grey", ref: "--grey-600" },
    { name: "--text-light-grey", ref: "--grey-300" },
    { name: "--text-disabled", ref: "--grey-400" },
    { name: "--text-accent", ref: "--primary-500" },
    { name: "--text-success", ref: "--primary-500" },
    { name: "--text-info", ref: "--blue-500" },
    { name: "--text-warning", ref: "--yellow-500" },
    { name: "--text-error", ref: "--red-500" },
    { name: "--text-secondary", ref: "--green-500" },
    { name: "--text-secondary-white", ref: "--white-20" },
    { name: "--text-color-primary-black", ref: "--general-900" },
  ],
  Icon: [
    { name: "--icon-white", ref: "--white-100" },
    { name: "--icon-black", ref: "--black-100" },
    { name: "--icon-accent", ref: "--primary-500" },
    { name: "--icon-grey", ref: "--grey-600" },
    { name: "--icon-light-grey", ref: "--grey-300" },
    { name: "--icon-disabled", ref: "--grey-400" },
    { name: "--icon-success", ref: "--primary-500" },
    { name: "--icon-info", ref: "--blue-500" },
    { name: "--icon-warning", ref: "--yellow-500" },
    { name: "--icon-error", ref: "--red-500" },
    { name: "--icon-secondary", ref: "--green-500" },
  ],
  Border: [
    { name: "--border-default", ref: "--grey-200" },
    { name: "--border-divider", ref: "--grey-100" },
    { name: "--border-accent", ref: "--primary-500" },
    { name: "--border-focused", ref: "--primary-800" },
    { name: "--border-secondary", ref: "--green-500" },
    { name: "--border-grey", ref: "--grey-600" },
    { name: "--border-disabled", ref: "--grey-400" },
  ],
};

const shadowTokens = [
  { name: "--shadow-small", value: "0px 2px 4px 0px #0000000d" },
  { name: "--shadow-medium", value: "0px 4px 12px 0px #00000014" },
  { name: "--shadow-large", value: "0px 8px 24px 0px #0000001f" },
];

// ─── 하위 컴포넌트 ───────────────────────────────────────────

function Swatch({ name, hex }: { name: string; hex: string }) {
  const needsBorder =
    hex.toLowerCase().includes("ffffff") ||
    hex === "#f9f9f9" ||
    hex === "#f2f2f2";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 8,
          flexShrink: 0,
          background: `var(${name})`,
          border: needsBorder ? "1px solid #e0e0e0" : "none",
          backgroundImage: needsBorder
            ? "linear-gradient(45deg,#ccc 25%,transparent 25%),linear-gradient(-45deg,#ccc 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#ccc 75%),linear-gradient(-45deg,transparent 75%,#ccc 75%)"
            : "none",
          backgroundSize: "8px 8px",
          backgroundPosition: "0 0,0 4px,4px -4px,-4px 0",
        }}
      />
      <div style={{ minWidth: 0 }}>
        <code
          style={{
            display: "block",
            fontSize: 12,
            fontWeight: 600,
            color: "#1a1a1a",
          }}
        >
          {name}
        </code>
        <span style={{ fontSize: 11, color: "#888", fontFamily: "monospace" }}>
          {hex}
        </span>
      </div>
    </div>
  );
}

function SemanticSwatch({ name, ref: refVar }: { name: string; ref: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 8,
          flexShrink: 0,
          background: `var(${name})`,
          border: "1px solid #e0e0e0",
        }}
      />
      <div>
        <code
          style={{
            display: "block",
            fontSize: 12,
            fontWeight: 600,
            color: "#1a1a1a",
          }}
        >
          {name}
        </code>
        <span style={{ fontSize: 11, color: "#888", fontFamily: "monospace" }}>
          → {refVar}
        </span>
      </div>
    </div>
  );
}

function GroupSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section style={{ marginBottom: 40 }}>
      <h3
        style={{
          margin: "0 0 16px",
          fontSize: 13,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "#888",
          borderBottom: "1px solid #eee",
          paddingBottom: 8,
        }}
      >
        {title}
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 12,
        }}
      >
        {children}
      </div>
    </section>
  );
}

// ─── 스토리 컴포넌트 ─────────────────────────────────────────

function PrimitivesStory() {
  return (
    <div style={{ fontFamily: "var(--font-family-1, sans-serif)", padding: 8 }}>
      <p style={{ color: "#888", fontSize: 13, marginBottom: 32 }}>
        원시 색상 팔레트. 직접 사용 금지 — Semantic 토큰을 통해 참조하세요.
      </p>
      {Object.entries(primitiveGroups).map(([group, tokens]) => (
        <GroupSection key={group} title={group}>
          {tokens.map((t) => (
            <Swatch key={t.name} name={t.name} hex={t.hex} />
          ))}
        </GroupSection>
      ))}
    </div>
  );
}

function SemanticsStory() {
  return (
    <div style={{ fontFamily: "var(--font-family-1, sans-serif)", padding: 8 }}>
      <p style={{ color: "#888", fontSize: 13, marginBottom: 32 }}>
        의미 색상 토큰. 컴포넌트에서는 이 토큰만 사용하세요.
      </p>
      {Object.entries(semanticGroups).map(([group, tokens]) => (
        <GroupSection key={group} title={group}>
          {tokens.map((t) => (
            <SemanticSwatch key={t.name} name={t.name} ref={t.ref} />
          ))}
        </GroupSection>
      ))}

      <section style={{ marginBottom: 40 }}>
        <h3
          style={{
            margin: "0 0 16px",
            fontSize: 13,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "#888",
            borderBottom: "1px solid #eee",
            paddingBottom: 8,
          }}
        >
          Shadow
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 16,
          }}
        >
          {shadowTokens.map((t) => (
            <div
              key={t.name}
              style={{ display: "flex", alignItems: "center", gap: 16 }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 8,
                  flexShrink: 0,
                  background: "#fff",
                  boxShadow: `var(${t.name})`,
                }}
              />
              <div>
                <code
                  style={{
                    display: "block",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#1a1a1a",
                  }}
                >
                  {t.name}
                </code>
                <span
                  style={{
                    fontSize: 11,
                    color: "#888",
                    fontFamily: "monospace",
                    wordBreak: "break-all",
                  }}
                >
                  {t.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── Meta & Stories ──────────────────────────────────────────

const meta: Meta = {
  title: "Design Tokens/Colors",
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj;

export const Primitives: Story = {
  name: "Primitives — 색상 팔레트",
  render: () => <PrimitivesStory />,
};

export const Semantics: Story = {
  name: "Semantics — Surface · Text · Icon · Border · Shadow",
  render: () => <SemanticsStory />,
};
