import type { Meta, StoryObj } from "@storybook/react-vite";

// ─── 데이터 ───────────────────────────────────────────────

const fontSizeTokens = [
  { name: "--font-size-10", px: 10 },
  { name: "--font-size-12", px: 12 },
  { name: "--font-size-13", px: 13 },
  { name: "--font-size-15", px: 15 },
  { name: "--font-size-17", px: 17 },
];

const fontWeightTokens = [
  { name: "--font-weight-400", weight: 400, label: "Regular" },
  { name: "--font-weight-600", weight: 600, label: "SemiBold" },
  { name: "--font-weight-700", weight: 700, label: "Bold" },
];

const lineHeightTokens = [
  { name: "--line-height-14", px: 14, pairedSize: "--font-size-12" },
  { name: "--line-height-16", px: 16, pairedSize: "--font-size-13" },
  { name: "--line-height-18", px: 18, pairedSize: "--font-size-15" },
  { name: "--line-height-58", px: 58, pairedSize: "--font-size-17" },
];

// Figma 복합 텍스트 스타일
const textStyles = [
  {
    label: "H1",
    figma: "Text Font/H1",
    family: "Inter",
    size: 48,
    weight: 600,
    lineHeight: 58,
    sample: "음악이 흐르는 곳, 멜론",
  },
  {
    label: "H5",
    figma: "Text Font/H5",
    family: "Inter",
    size: 24,
    weight: 600,
    lineHeight: 28,
    sample: "오늘의 추천 플레이리스트",
  },
  {
    label: "B1. Body",
    figma: "Text Font/B1. Body",
    family: "Inter",
    size: 16,
    weight: 400,
    lineHeight: 24,
    sample:
      "당신의 하루를 채워줄 음악을 발견해보세요. 멜론이 엄선한 곡들을 지금 만나보세요.",
  },
  {
    label: "Pretendard / SemiBold",
    figma: "www.melon.com/Pretendard/SemiBold",
    family: "Pretendard",
    size: 13,
    weight: 600,
    lineHeight: 16,
    sample: "차트 1위 · 지금 바로 듣기",
  },
  {
    label: "Pretendard / Bold",
    figma: "www.melon.com/Pretendard/Bold",
    family: "Pretendard",
    size: 12,
    weight: 700,
    lineHeight: 14,
    sample: "멜론 TOP 100",
  },
  {
    label: "Pretendard / Regular",
    figma: "www.melon.com/Pretendard/Regular",
    family: "Pretendard",
    size: 12,
    weight: 400,
    lineHeight: 14,
    sample: "아티스트 · 앨범 · 발매일",
  },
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

function TokenBadge({ children }: { children: React.ReactNode }) {
  return (
    <code
      style={{
        fontSize: 10,
        background: "#f2f2f2",
        color: "#505050",
        padding: "2px 6px",
        borderRadius: 4,
        fontFamily: "monospace",
      }}
    >
      {children}
    </code>
  );
}

function TypographyStory() {
  return (
    <div
      style={{
        fontFamily: 'var(--font-family-1, "Pretendard", sans-serif)',
        padding: 8,
      }}
    >
      {/* Figma 텍스트 스타일 */}
      <section style={{ marginBottom: 48 }}>
        <SectionTitle>Figma 텍스트 스타일</SectionTitle>
        <p style={{ color: "#888", fontSize: 13, margin: "0 0 24px" }}>
          Figma의 복합 Font 변수 — 각 컴포넌트에서 Primitive 토큰을 조합해
          구현합니다.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {textStyles.map((style) => (
            <div
              key={style.label}
              style={{
                padding: "20px 0",
                borderBottom: "1px solid var(--border-divider)",
                display: "grid",
                gridTemplateColumns: "160px 1fr",
                gap: 24,
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: 13,
                    color: "#1a1a1a",
                    marginBottom: 4,
                  }}
                >
                  {style.label}
                </div>
                <div style={{ fontSize: 11, color: "#999", marginBottom: 6 }}>
                  {style.family}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  <TokenBadge>{style.size}px</TokenBadge>
                  <TokenBadge>{style.weight}</TokenBadge>
                  <TokenBadge>lh {style.lineHeight}</TokenBadge>
                </div>
              </div>
              <div
                style={{
                  fontSize: style.size,
                  fontWeight: style.weight,
                  lineHeight: `${style.lineHeight}px`,
                  color: "var(--text-primary-black)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: style.size >= 24 ? "nowrap" : "normal",
                }}
              >
                {style.sample}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Font Size 토큰 */}
      <section style={{ marginBottom: 48 }}>
        <SectionTitle>Font Size 토큰</SectionTitle>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {fontSizeTokens.map(({ name, px }) => (
            <div
              key={name}
              style={{
                display: "grid",
                gridTemplateColumns: "180px 1fr",
                gap: 24,
                alignItems: "center",
                padding: "12px 0",
                borderBottom: "1px solid var(--border-divider)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <TokenBadge>{name}</TokenBadge>
                <span style={{ fontSize: 12, color: "#999" }}>{px}px</span>
              </div>
              <span
                style={{
                  fontSize: `var(${name})`,
                  fontWeight:
                    "var(--font-weight-400)" as React.CSSProperties["fontWeight"],
                  color: "var(--text-primary-black)",
                  lineHeight: 1.4,
                }}
              >
                멜론 TOP 100 · 지금 가장 핫한 음악
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Font Weight 토큰 */}
      <section style={{ marginBottom: 48 }}>
        <SectionTitle>Font Weight 토큰</SectionTitle>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {fontWeightTokens.map(({ name, weight, label }) => (
            <div
              key={name}
              style={{
                display: "grid",
                gridTemplateColumns: "180px 1fr",
                gap: 24,
                alignItems: "center",
                padding: "16px 0",
                borderBottom: "1px solid var(--border-divider)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <TokenBadge>{name}</TokenBadge>
                <span style={{ fontSize: 12, color: "#999" }}>{label}</span>
              </div>
              <span
                style={{
                  fontSize: "var(--font-size-15)",
                  fontWeight:
                    `var(${name})` as React.CSSProperties["fontWeight"],
                  color: "var(--text-primary-black)",
                }}
              >
                오늘의 추천 — 당신을 위한 플레이리스트
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Line Height 토큰 */}
      <section>
        <SectionTitle>Line Height 토큰</SectionTitle>
        <p style={{ color: "#888", fontSize: 13, margin: "0 0 24px" }}>
          짝을 이루는 폰트 사이즈와 함께 멀티라인 예시.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {lineHeightTokens.map(({ name, px, pairedSize }) => (
            <div
              key={name}
              style={{
                padding: 16,
                border: "1px solid var(--border-divider)",
                borderRadius: 8,
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  marginBottom: 12,
                  flexWrap: "wrap",
                }}
              >
                <TokenBadge>{name}</TokenBadge>
                <TokenBadge>{pairedSize}</TokenBadge>
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: `var(${pairedSize})`,
                  lineHeight: `var(${name})`,
                  color: "var(--text-primary-black)",
                }}
              >
                지금 이 순간 당신의 기분에 딱 맞는 음악을 멜론에서 찾아보세요.
                {px >= 24 && " 매일 새롭게 업데이트되는 플레이리스트."}
              </p>
              <div style={{ marginTop: 8, fontSize: 11, color: "#bbb" }}>
                line-height: {px}px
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
  title: "Design Tokens/Typography",
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj;

export const AllTypography: Story = {
  name: "Font Size · Weight · Line Height",
  render: () => <TypographyStory />,
};
