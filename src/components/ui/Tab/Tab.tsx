import {
  Children,
  createContext,
  Fragment,
  HTMLAttributes,
  KeyboardEvent,
  ReactNode,
  useCallback,
  useContext,
  useId,
  useRef,
  useState,
} from "react";
import { Icon, IconColor } from "../Icon/Icon";

// ── 타입 ───────────────────────────────────────────────────────

export type TabSize = "sm" | "md" | "lg";

export interface TabContextValue {
  activeValue: string;
  setActiveValue: (value: string) => void;
  baseId: string;
  size: TabSize;
}

const TabContext = createContext<TabContextValue | null>(null);

function useTabContext(): TabContextValue {
  const ctx = useContext(TabContext);
  if (!ctx)
    throw new Error("Tab 컴포넌트는 반드시 TabGroup 안에서 사용해야 합니다.");
  return ctx;
}

// ── TabGroup ───────────────────────────────────────────────────

export interface TabGroupProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  /** 탭 사이즈: lg(기본) | md | sm */
  size?: TabSize;
  children: ReactNode;
}

export function TabGroup({
  defaultValue = "",
  value,
  onChange,
  size = "lg",
  children,
  className,
  ...props
}: TabGroupProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : internalValue;
  const baseId = useId();

  const setActiveValue = useCallback(
    (next: string) => {
      if (!isControlled) setInternalValue(next);
      onChange?.(next);
    },
    [isControlled, onChange]
  );

  return (
    <TabContext.Provider value={{ activeValue, setActiveValue, baseId, size }}>
      <div
        className={["font-[family-name:var(--font-family-1)]", className]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        {children}
      </div>
    </TabContext.Provider>
  );
}

// ── TabList ────────────────────────────────────────────────────

export interface TabListProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  "aria-label"?: string;
}

export function TabList({
  children,
  className,
  "aria-label": ariaLabel,
  ...props
}: TabListProps) {
  const { size } = useTabContext();
  const tabListRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const tabs = tabListRef.current?.querySelectorAll<HTMLButtonElement>(
      '[role="tab"]:not([disabled])'
    );
    if (!tabs || tabs.length === 0) return;

    const currentIndex = Array.from(tabs).findIndex(
      (tab) => tab === document.activeElement
    );
    let nextIndex: number | null = null;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) tabs[nextIndex].focus();
  };

  // sm/md: 탭 사이에 | 구분선 삽입
  const hasDividers = size === "sm" || size === "md";
  const childArray = Children.toArray(children);

  const containerClass = [
    "flex flex-row items-center",
    size === "lg" &&
      "border-b border-solid border-[color:var(--border-default)]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={tabListRef}
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className={containerClass}
      {...props}
    >
      {hasDividers
        ? childArray.map((child, i) => (
            <Fragment key={i}>
              {i > 0 && (
                <span
                  aria-hidden
                  className="shrink-0 w-px h-[8px] bg-[color:var(--grey-300)]"
                />
              )}
              {child}
            </Fragment>
          ))
        : children}
    </div>
  );
}

// ── TabItem ────────────────────────────────────────────────────

export interface TabItemProps extends HTMLAttributes<HTMLButtonElement> {
  value: string;
  disabled?: boolean;
  /** Icon 컴포넌트 name prop과 동일한 SVG 스프라이트 id */
  icon?: string;
  children: ReactNode;
}

export function TabItem({
  value,
  disabled = false,
  icon,
  children,
  className,
  onClick,
  ...props
}: TabItemProps) {
  const { activeValue, setActiveValue, baseId, size } = useTabContext();
  const isActive = activeValue === value;

  const tabId = `${baseId}-tab-${value}`;
  const panelId = `${baseId}-panel-${value}`;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled) {
      setActiveValue(value);
      onClick?.(e);
    }
  };

  // 사이즈별 아이콘 색상
  const iconColor: IconColor = disabled
    ? "disabled"
    : isActive
    ? size === "sm"
      ? "black"
      : "accent"
    : "grey";

  // 사이즈별 텍스트 색상
  const textColorClass = disabled
    ? size === "md"
      ? "text-[color:var(--text-light-grey)]"
      : "text-[color:var(--text-disabled)]"
    : isActive
    ? size === "sm"
      ? "text-[color:var(--text-primary-black)]"
      : "text-[color:var(--text-accent)]"
    : size === "lg"
    ? [
        "text-[color:var(--text-grey)]",
        "hover:text-[color:var(--text-secondary-dark-grey)]",
      ].join(" ")
    : "text-[color:var(--text-secondary-dark-grey)]";

  // 사이즈별 active indicator (border-b)
  const indicatorClass =
    isActive && !disabled
      ? size === "sm"
        ? "border-b border-solid border-[color:var(--border-grey)]"
        : size === "lg"
        ? "border-b-2 border-solid border-[color:var(--border-accent)] mb-[-1px]"
        : ""
      : "";

  // 사이즈별 레이아웃/타이포그래피
  const sizeClass = (() => {
    if (size === "lg")
      return [
        "px-[var(--spacing-xxs)] py-[var(--spacing-sm)]",
        "text-[length:var(--font-size-17)] leading-[28px]",
        "font-[number:var(--font-weight-700)]",
      ].join(" ");
    if (size === "sm")
      return [
        "px-[var(--spacing-xxs)]",
        "h-[var(--spacing-md)]",
        "text-[length:var(--font-size-13)] leading-[var(--line-height-16)]",
        "font-[number:var(--font-weight-700)]",
      ].join(" ");
    // md
    return [
      "p-[var(--spacing-xs)]",
      "text-[length:var(--font-size-13)] leading-[var(--line-height-16)]",
      "font-[number:var(--font-weight-700)]",
    ].join(" ");
  })();

  return (
    <button
      id={tabId}
      role="tab"
      aria-selected={isActive}
      aria-controls={panelId}
      aria-disabled={disabled}
      disabled={disabled}
      tabIndex={isActive ? 0 : -1}
      onClick={handleClick}
      className={[
        "relative inline-flex items-center justify-center gap-[var(--spacing-xxs)]",
        "min-w-0 shrink-0",
        "bg-transparent border-0 outline-none",
        "cursor-pointer disabled:cursor-not-allowed",
        "whitespace-nowrap select-none",
        "font-[family-name:var(--font-family-1)]",
        "transition-colors duration-150",
        sizeClass,
        textColorClass,
        indicatorClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {icon && <Icon name={icon} size="sm" color={iconColor} aria-hidden />}
      {children}
    </button>
  );
}

// ── TabPanel ───────────────────────────────────────────────────

export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  children: ReactNode;
}

export function TabPanel({
  value,
  children,
  className,
  ...props
}: TabPanelProps) {
  const { activeValue, baseId } = useTabContext();
  const isActive = activeValue === value;
  const tabId = `${baseId}-tab-${value}`;
  const panelId = `${baseId}-panel-${value}`;

  if (!isActive) return null;

  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      tabIndex={0}
      className={[
        "pt-[var(--spacing-md)]",
        "font-[family-name:var(--font-family-1)]",
        "focus-visible:outline-none",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
