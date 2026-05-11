import type { Meta, StoryObj } from "@storybook/react-vite";

// ─── 데이터 ───────────────────────────────────────────────

const spacingTokens = [
  { name: "--spacing-xxs", label: "xxs", px: 4 },
  { name: "--spacing-xs", label: "xs", px: 8 },
  { name: "--spacing-sm", label: "sm", px: 12 },
  { name: "--spacing-md", label: "md", px: 16 },
  { name: "--spacing-lg", label: "lg", px: 20 },
  { name: "--spacing-xl", label: "xl", px: 24 },
  { name: "--spacing-2xl", label: "2xl", px: 32 },
  { name: "--spacing-3xl", label: "3xl", px: 40 },
];

const radiusTokens = [
  { name: "--radius-none", label: "none", px: 0 },
  { name: "--radius-xxs", label: "xxs", px: 2 },
  { name: "--radius-xs", label: "xs", px: 4 },
  { name: "--radius-sm", label: "sm", px: 8 },
  { name: "--radius-lg", label: "lg", px: 16 },
];

// ─── 컴포넌트 ────────────────────────────────────────────────

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3
      style={{
        margin: "0 0 20px",
        fontSize: 13,
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "0.08em",
        color: "#888",
        borderBottom: "1px solid #eee",
        paddingBottom: 8,
      }}
    >
      {children}
    </h3>
  );
}

function SpacingStory() {
  const maxPx = 40;
  return (
    <div style={{ fontFamily: "var(--font-family-1, sans-serif)", padding: 8 }}>
      <section style={{ marginBottom: 48 }}>
        <SectionTitle>Spacing</SectionTitle>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {spacingTokens.map(({ name, label, px }) => (
            <div
              key={name}
              style={{ display: "flex", alignItems: "center", gap: 16 }}
            >
              {/* 레이블 */}
              <div style={{ width: 32, textAlign: "right", flexShrink: 0 }}>
                <span
                  style={{ fontSize: 12, fontWeight: 600, color: "#1a1a1a" }}
                >
                  {label}
                </span>
              </div>
              {/* 바 */}
              <div
                style={{
                  position: "relative",
                  flex: 1,
                  height: 28,
                  background: "#f5f5f5",
                  borderRadius: 4,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${(px / maxPx) * 100}%`,
                    background: "var(--primary-500)",
                    borderRadius: 4,
                    minWidth: px > 0 ? 4 : 0,
                  }}
                />
              </div>
              {/* 값 */}
              <div style={{ width: 120, flexShrink: 0 }}>
                <code style={{ fontSize: 12, color: "#505050" }}>{name}</code>
                <span style={{ marginLeft: 8, fontSize: 12, color: "#999" }}>
                  {px}px
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: 48 }}>
        <SectionTitle>Radius</SectionTitle>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
          {radiusTokens.map(({ name, label, px }) => (
            <div
              key={name}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 80,
                  height: 80,
                  background: "var(--primary-100)",
                  border: "2px solid var(--primary-400)",
                  borderRadius: `var(${name})`,
                }}
              />
              <div style={{ textAlign: "center" }}>
                <code
                  style={{
                    display: "block",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#1a1a1a",
                  }}
                >
                  {label}
                </code>
                <span style={{ fontSize: 11, color: "#888" }}>{px}px</span>
                <br />
                <span
                  style={{
                    fontSize: 10,
                    color: "#bbb",
                    fontFamily: "monospace",
                  }}
                >
                  {name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>패딩 시각화</SectionTitle>
        <p style={{ color: "#888", fontSize: 13, margin: "0 0 20px" }}>
          같은 콘텐츠에 각 스페이싱 토큰을 패딩으로 적용했을 때의 차이.
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
            alignItems: "flex-start",
          }}
        >
          {spacingTokens.map(({ name, label, px }) => (
            <div
              key={name}
              style={{
                display: "inline-flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
              }}
            >
              <div
                style={{
                  padding: `var(${name})`,
                  background: "var(--primary-50)",
                  border: "1px dashed var(--primary-300)",
                  borderRadius: 6,
                  display: "inline-block",
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 4,
                    background: "var(--primary-500)",
                  }}
                />
              </div>
              <code style={{ fontSize: 11, color: "#505050" }}>{label}</code>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── Meta & Stories ──────────────────────────────────────────

const meta: Meta = {
  title: "Design Tokens/Spacing",
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj;

export const SpacingAndRadius: Story = {
  name: "Spacing · Radius",
  render: () => <SpacingStory />,
};
