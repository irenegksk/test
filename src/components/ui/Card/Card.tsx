import { HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react";

export type CardLayout = "vertical" | "horizontal";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  layout?: CardLayout;
  /** @deprecated Figma 디자인에서 제거됨 — 무시됩니다 */
  size?: "lg" | "sm";
  imageSrc?: string;
  imageAlt?: string;
  cardTitle?: ReactNode;
  subtitle?: ReactNode;
  /** 카테고리 텍스트 (예: "멜론TV") — vertical: 부제목 아래, horizontal: 오른쪽 */
  badge?: ReactNode;
  /** horizontal 전용 우측 액션 슬롯 */
  action?: ReactNode;
  clickable?: boolean;
}

export function Card({
  layout = "vertical",
  size: _size,
  imageSrc,
  imageAlt = "",
  cardTitle,
  subtitle,
  badge,
  action,
  clickable = false,
  className,
  onClick,
  ...props
}: CardProps) {
  const isHorizontal = layout === "horizontal";
  const isInteractive = clickable || Boolean(onClick);

  const containerClasses = [
    "relative overflow-hidden font-[family-name:var(--font-family-1)]",
    isHorizontal
      ? "flex flex-row items-center gap-[var(--spacing-sm)] px-[var(--spacing-md)]"
      : "flex flex-col gap-[var(--spacing-xs)]",
    isInteractive
      ? "cursor-pointer transition-colors duration-150 hover:bg-[var(--surface-light-grey)] active:bg-[var(--surface-grey)]"
      : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // Figma: vertical=h-148px / horizontal=h-73px w-110px
  const imageWrapperClasses = isHorizontal
    ? "h-[73px] w-[110px] shrink-0 overflow-hidden bg-[var(--surface-grey)]"
    : "h-[148px] w-full overflow-hidden bg-[var(--surface-grey)]";

  return (
    <div
      className={containerClasses}
      role={isInteractive ? "button" : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        isInteractive
          ? (e: KeyboardEvent<HTMLDivElement>) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick?.(e as unknown as MouseEvent<HTMLDivElement>);
              }
            }
          : undefined
      }
      {...props}
    >
      {/* 썸네일 */}
      <div className={imageWrapperClasses}>
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="text-[color:var(--text-light-grey)] text-[length:var(--font-size-10)]">
              No Image
            </span>
          </div>
        )}
      </div>

      {isHorizontal ? (
        /* horizontal: 제목/부제목 왼쪽 flex-1, 배지+액션 오른쪽 */
        <div className="flex flex-1 min-w-0 items-center gap-[var(--spacing-sm)]">
          <div className="flex flex-col gap-[var(--spacing-xxs)] flex-1 min-w-0">
            {cardTitle && (
              <p className="m-0 text-[length:var(--font-size-12)] font-[number:var(--font-weight-700)] leading-[var(--line-height-16)] text-[color:var(--text-grey)] truncate">
                {cardTitle}
              </p>
            )}
            {subtitle && (
              <p className="m-0 text-[length:var(--font-size-12)] font-[number:var(--font-weight-400)] leading-[var(--line-height-16)] text-[color:var(--text-light-grey)] truncate">
                {subtitle}
              </p>
            )}
          </div>
          {(badge || action) && (
            <div className="shrink-0 flex items-center gap-[var(--spacing-xxs)]">
              {badge && (
                <span className="text-[length:var(--font-size-10)] font-[number:var(--font-weight-400)] leading-[var(--line-height-18)] text-[color:var(--surface-secondary)]">
                  {badge}
                </span>
              )}
              {action}
            </div>
          )}
        </div>
      ) : (
        /* vertical: 제목 / 부제목 / 배지 세로 스택 */
        <div className="flex flex-col gap-[var(--spacing-xxs)] w-full">
          {cardTitle && (
            <p className="m-0 text-[length:var(--font-size-12)] font-[number:var(--font-weight-700)] leading-[var(--line-height-16)] text-[color:var(--text-grey)] truncate">
              {cardTitle}
            </p>
          )}
          {subtitle && (
            <p className="m-0 text-[length:var(--font-size-12)] font-[number:var(--font-weight-400)] leading-[var(--line-height-16)] text-[color:var(--text-light-grey)] truncate">
              {subtitle}
            </p>
          )}
          {badge && (
            <span className="text-[length:var(--font-size-10)] font-[number:var(--font-weight-400)] leading-[var(--line-height-18)] text-[color:var(--surface-secondary)]">
              {badge}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
