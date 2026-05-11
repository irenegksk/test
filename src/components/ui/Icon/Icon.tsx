import { SVGAttributes } from "react";

export type IconSize = "sm" | "md" | "lg" | "xl";
export type IconColor =
  | "black"
  | "white"
  | "accent"
  | "grey"
  | "light-grey"
  | "disabled"
  | "success"
  | "info"
  | "warning"
  | "error"
  | "secondary";

export interface IconProps extends SVGAttributes<SVGSVGElement> {
  /** 아이콘 이름 (SVG symbols에서 사용하는 id) */
  name: string;
  /** 아이콘 크기: sm=16px, md=20px, lg=24px, xl=32px */
  size?: IconSize;
  /** 아이콘 색상 — --icon-* 디자인 토큰에 대응 */
  color?: IconColor;
  /** 접근성 레이블 (aria-label). 없으면 aria-hidden=true */
  label?: string;
}

const SIZE_PX: Record<IconSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
};

const COLOR_VAR: Record<IconColor, string> = {
  black: "var(--icon-black)",
  white: "var(--icon-white)",
  accent: "var(--icon-accent)",
  grey: "var(--icon-grey)",
  "light-grey": "var(--icon-light-grey)",
  disabled: "var(--icon-disabled)",
  success: "var(--icon-success)",
  info: "var(--icon-info)",
  warning: "var(--icon-warning)",
  error: "var(--icon-error)",
  secondary: "var(--icon-secondary)",
};

/**
 * SVG 스프라이트 기반 아이콘 컴포넌트.
 * `name` prop에 아이콘 id를 전달하면 `/icons/sprite.svg#<name>`을 참조합니다.
 * 단독 SVG path를 직접 children으로 넘길 수도 있습니다.
 */
export function Icon({
  name,
  size = "md",
  color = "black",
  label,
  className,
  style,
  children,
  ...props
}: IconProps) {
  const px = SIZE_PX[size];
  const fill = COLOR_VAR[color];

  const a11yProps = label
    ? { role: "img" as const, "aria-label": label }
    : { "aria-hidden": true as const };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill={fill}
      style={{ flexShrink: 0, display: "inline-block", ...style }}
      className={className}
      {...a11yProps}
      {...props}
    >
      {children ?? <use href={`/icons/sprite.svg#${name}`} />}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// 내장 아이콘 모음 (Figma 멜론 디자인시스템 아이콘 세트 기준)
// ─────────────────────────────────────────────────────────

/** 검색 아이콘 */
export function IconSearch(props: Omit<IconProps, "name" | "children">) {
  return (
    <Icon name="search" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.5 3a7.5 7.5 0 1 0 4.55 13.463l4.743 4.744a1 1 0 0 0 1.414-1.414l-4.744-4.744A7.5 7.5 0 0 0 10.5 3ZM5 10.5a5.5 5.5 0 1 1 11 0 5.5 5.5 0 0 1-11 0Z"
      />
    </Icon>
  );
}

/** 홈 아이콘 */
export function IconHome(props: Omit<IconProps, "name" | "children">) {
  return (
    <Icon name="home" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.293 2.293 12H5v9h5v-6h4v6h5v-9h2.707L12 2.293ZM12 4.121l8 8V19h-3v-6H7v6H4v-6.879l8-8Z"
      />
    </Icon>
  );
}

/** 뒤로 가기(화살표 왼쪽) 아이콘 */
export function IconArrowLeft(props: Omit<IconProps, "name" | "children">) {
  return (
    <Icon name="arrow-left" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15.707 4.293a1 1 0 0 1 0 1.414L9.414 12l6.293 6.293a1 1 0 0 1-1.414 1.414l-7-7a1 1 0 0 1 0-1.414l7-7a1 1 0 0 1 1.414 0Z"
      />
    </Icon>
  );
}

/** 닫기(X) 아이콘 */
export function IconClose(props: Omit<IconProps, "name" | "children">) {
  return (
    <Icon name="close" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5.293 5.293a1 1 0 0 1 1.414 0L12 10.586l5.293-5.293a1 1 0 1 1 1.414 1.414L13.414 12l5.293 5.293a1 1 0 0 1-1.414 1.414L12 13.414l-5.293 5.293a1 1 0 0 1-1.414-1.414L10.586 12 5.293 6.707a1 1 0 0 1 0-1.414Z"
      />
    </Icon>
  );
}

/** 더보기(점 3개 가로) 아이콘 */
export function IconMore(props: Omit<IconProps, "name" | "children">) {
  return (
    <Icon name="more" {...props}>
      <circle cx="5" cy="12" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="19" cy="12" r="1.5" />
    </Icon>
  );
}

/** 하트(좋아요) 아이콘 */
export function IconHeart(props: Omit<IconProps, "name" | "children">) {
  return (
    <Icon name="heart" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 4.528C10.7-1.172 2 1.528 2 8.028c0 3.5 2 6 10 11 8-5 10-7.5 10-11 0-6.5-8.7-9.2-10-3.5Z"
      />
    </Icon>
  );
}

/** 플레이(재생) 아이콘 */
export function IconPlay(props: Omit<IconProps, "name" | "children">) {
  return (
    <Icon name="play" {...props}>
      <path d="M6 4.75a.75.75 0 0 0-1.125.65v13.2a.75.75 0 0 0 1.125.65l11.5-6.6a.75.75 0 0 0 0-1.3L6 4.75Z" />
    </Icon>
  );
}

/** 일시정지 아이콘 */
export function IconPause(props: Omit<IconProps, "name" | "children">) {
  return (
    <Icon name="pause" {...props}>
      <rect x="5" y="4" width="4" height="16" rx="1" />
      <rect x="15" y="4" width="4" height="16" rx="1" />
    </Icon>
  );
}

/** 설정(기어) 아이콘 */
export function IconSettings(props: Omit<IconProps, "name" | "children">) {
  return (
    <Icon name="settings" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm-2 4a2 2 0 1 1 4 0 2 2 0 0 1-4 0Z"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.318 2.5a2 2 0 0 0-1.932 1.487l-.24.896a7.975 7.975 0 0 0-1.148.664l-.907-.27A2 2 0 0 0 3.72 6.389L2.572 8.389a2 2 0 0 0 .427 2.51l.7.608a8.12 8.12 0 0 0 0 1.986l-.7.608a2 2 0 0 0-.427 2.51l1.148 2a2 2 0 0 0 2.37.611l.908-.27c.363.249.746.468 1.148.664l.24.896A2 2 0 0 0 10.318 21.5h2.364a2 2 0 0 0 1.932-1.487l.24-.896a7.99 7.99 0 0 0 1.148-.664l.908.27a2 2 0 0 0 2.37-.611l1.147-2a2 2 0 0 0-.426-2.51l-.7-.608a8.14 8.14 0 0 0 0-1.986l.7-.608a2 2 0 0 0 .426-2.51l-1.147-2a2 2 0 0 0-2.37-.612l-.908.27a7.98 7.98 0 0 0-1.148-.663l-.24-.896A2 2 0 0 0 12.682 2.5h-2.364ZM9.77 4.372A.5.5 0 0 1 10.253 4h3.494a.5.5 0 0 1 .483.372l.353 1.32.252.11a6 6 0 0 1 1.422.823l.212.163 1.326-.394a.5.5 0 0 1 .592.153l1.748 3.04a.5.5 0 0 1-.107.628l-1.026.89.028.283a6.1 6.1 0 0 1 0 1.424l-.028.283 1.026.89a.5.5 0 0 1 .107.628l-1.748 3.04a.5.5 0 0 1-.592.153l-1.326-.394-.212.163a6 6 0 0 1-1.422.823l-.252.11-.353 1.32A.5.5 0 0 1 13.747 20h-3.494a.5.5 0 0 1-.483-.372l-.353-1.32-.252-.11a6 6 0 0 1-1.422-.823l-.212-.163-1.326.394a.5.5 0 0 1-.592-.152L4.365 14.41a.5.5 0 0 1 .107-.628l1.026-.89-.028-.283a6.12 6.12 0 0 1 0-1.424l.028-.283-1.026-.89a.5.5 0 0 1-.107-.628l1.748-3.04a.5.5 0 0 1 .592-.153l1.326.394.212-.163a6 6 0 0 1 1.422-.823l.252-.11.353-1.32Z"
      />
    </Icon>
  );
}

/** 사용자(프로필) 아이콘 */
export function IconUser(props: Omit<IconProps, "name" | "children">) {
  return (
    <Icon name="user" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM6 7a6 6 0 1 1 12 0A6 6 0 0 1 6 7Zm-2 9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2a1 1 0 1 1-2 0v-2a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v2a1 1 0 1 1-2 0v-2Z"
      />
    </Icon>
  );
}

/** 알림(벨) 아이콘 */
export function IconBell(props: Omit<IconProps, "name" | "children">) {
  return (
    <Icon name="bell" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2a7 7 0 0 0-7 7v3.586l-1.707 1.707A1 1 0 0 0 4 16h16a1 1 0 0 0 .707-1.707L19 12.586V9a7 7 0 0 0-7-7Zm-5 7a5 5 0 0 1 10 0v4h2l-1 1H6l-1-1h2V9Zm3 9a2 2 0 0 0 4 0h-4Z"
      />
    </Icon>
  );
}

/** 공유 아이콘 */
export function IconShare(props: Omit<IconProps, "name" | "children">) {
  return (
    <Icon name="share" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18 2a3 3 0 1 0-2.372 2.934L9.44 9.116a3 3 0 1 0 0 5.768l6.188 4.182A3 3 0 1 0 18 22a3 3 0 0 0-2.95-3l-5.712-3.858a3.007 3.007 0 0 0 0-2.284L15.05 9.002A3 3 0 0 0 18 2ZM17 5a1 1 0 1 0-2 0 1 1 0 0 0 2 0ZM6 13a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm11 7a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"
      />
    </Icon>
  );
}
