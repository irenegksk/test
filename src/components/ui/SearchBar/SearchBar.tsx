import { InputHTMLAttributes, KeyboardEvent } from "react";

export interface SearchBarProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: () => void;
  placeholder?: string;
}

function SearchIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M16.5 16.5L21 21"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SearchBar({
  value,
  onChange,
  onSearch,
  placeholder = "지금 듣고 싶은 음악이 검색해주세요",
  className,
  ...props
}: SearchBarProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") onSearch?.();
  };

  return (
    <div
      className={[
        "inline-flex items-center",
        "h-[40px] w-full",
        "pl-[var(--spacing-xl)] pr-[var(--spacing-xs)]",
        "border border-solid border-[color:var(--border-accent)]",
        "rounded-full overflow-hidden",
        "bg-[var(--surface-white)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <input
        type="search"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={[
          "flex-1 min-w-0 bg-transparent",
          "text-[length:var(--font-size-13)] font-[number:var(--font-weight-400)]",
          "font-[family-name:var(--font-family-1)]",
          "leading-[var(--line-height-16)]",
          "text-[color:var(--text-primary-black)]",
          "placeholder:text-[color:var(--text-light-grey)]",
          "focus:outline-none",
          "[&::-webkit-search-cancel-button]:hidden",
        ].join(" ")}
        {...props}
      />
      <button
        type="button"
        onClick={onSearch}
        aria-label="검색"
        className={[
          "flex-shrink-0 flex items-center justify-center",
          "w-[40px] h-[40px]",
          "text-[color:var(--icon-accent)]",
          "cursor-pointer focus-visible:outline-none",
        ].join(" ")}
      >
        <SearchIcon />
      </button>
    </div>
  );
}
