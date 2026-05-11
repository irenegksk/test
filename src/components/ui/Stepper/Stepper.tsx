import { HTMLAttributes } from "react";

export interface StepperProps extends HTMLAttributes<HTMLDivElement> {
  onPrev?: () => void;
  onNext?: () => void;
  disablePrev?: boolean;
  disableNext?: boolean;
}

function ChevronLeft() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 4L6 8L10 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 4L10 8L6 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ARROW_BASE = [
  "flex items-center justify-center",
  "w-[18px] h-[16px]",
  "bg-[var(--surface-white)]",
  "border border-solid border-[color:var(--border-default)]",
  "text-[color:var(--icon-grey)]",
  "cursor-pointer disabled:cursor-not-allowed",
  "transition-colors duration-150",
  "focus-visible:outline-none",
  "hover:border-[color:var(--border-grey)] hover:z-[1]",
  "focus-visible:border-[color:var(--border-grey)] focus-visible:z-[1]",
  "disabled:opacity-40",
].join(" ");

export function Stepper({
  onPrev,
  onNext,
  disablePrev = false,
  disableNext = false,
  className,
  ...props
}: StepperProps) {
  return (
    <div
      className={["inline-flex items-center relative", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={disablePrev}
        aria-label="이전"
        // -1px margin으로 우측 버튼과 테두리 공유
        style={{ marginRight: "-1px" }}
        className={[
          ARROW_BASE,
          "rounded-tl-[var(--radius-sm)] rounded-bl-[var(--radius-sm)]",
        ].join(" ")}
      >
        <ChevronLeft />
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={disableNext}
        aria-label="다음"
        className={[
          ARROW_BASE,
          "rounded-tr-[var(--radius-sm)] rounded-br-[var(--radius-sm)]",
        ].join(" ")}
      >
        <ChevronRight />
      </button>
    </div>
  );
}
