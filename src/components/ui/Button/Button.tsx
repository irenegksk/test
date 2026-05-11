import { ButtonHTMLAttributes } from "react";

export type ButtonSize = "lg" | "md" | "sm";
export type ButtonVariant = "filled" | "outline";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: ButtonSize;
  variant?: ButtonVariant;
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  lg: "h-[52px] px-[var(--spacing-xl)]",
  md: "h-[40px] px-[var(--spacing-md)]",
  sm: "h-[24px] px-[var(--spacing-xs)]",
};

// sm uses Regular weight; lg/md use SemiBold — as specified in Figma Type tokens
const TYPOGRAPHY_CLASSES: Record<ButtonSize, string> = {
  lg: "text-[length:var(--font-size-15)] font-[number:var(--font-weight-600)] leading-[var(--spacing-lg)]",
  md: "text-[length:var(--font-size-15)] font-[number:var(--font-weight-600)] leading-[var(--spacing-lg)]",
  sm: "text-[length:var(--font-size-12)] font-[number:var(--font-weight-400)] leading-[var(--line-height-18)]",
};

const FILLED_CLASSES = [
  "bg-[var(--surface-accent)] text-[color:var(--text-primary-white)] border-0",
  "enabled:hover:bg-[var(--surface-active)]",
  // focused: darker bg + 3px ring
  "focus-visible:bg-[var(--surface-pressed)] focus-visible:[box-shadow:0_0_0_3px_var(--border-default)]",
  "enabled:active:bg-[var(--primary-800)]",
  "disabled:bg-[var(--surface-grey)] disabled:text-[color:var(--text-disabled)]",
].join(" ");

const OUTLINE_CLASSES = [
  "bg-[var(--surface-light-grey)] text-[color:var(--text-secondary-dark-grey)]",
  "border-[1.5px] border-solid border-[color:var(--border-default)]",
  "enabled:hover:bg-[var(--surface-grey)]",
  "focus-visible:bg-[var(--surface-white)] focus-visible:border-[color:var(--border-focused)] focus-visible:[box-shadow:var(--shadow-medium)]",
  "enabled:active:bg-[var(--surface-grey)] enabled:active:border-[color:var(--border-grey)]",
  "disabled:bg-transparent disabled:text-[color:var(--text-disabled)]",
].join(" ");

export function Button({
  size = "lg",
  variant = "filled",
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        "inline-flex items-center justify-center",
        "rounded-[var(--radius-xs)]",
        "cursor-pointer disabled:cursor-not-allowed",
        "transition-colors duration-150",
        "font-[family-name:var(--font-family-1)]",
        "whitespace-nowrap select-none",
        "focus-visible:outline-none",
        SIZE_CLASSES[size],
        TYPOGRAPHY_CLASSES[size],
        variant === "filled" ? FILLED_CLASSES : OUTLINE_CLASSES,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
