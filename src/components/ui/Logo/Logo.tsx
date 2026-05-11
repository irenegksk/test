import { ImgHTMLAttributes } from "react";
import logoSrc from "../../../assets/logo-melon.png";

export interface LogoProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** 렌더링 너비 (기본값: Figma 원본 130px) */
  width?: number | string;
}

export function Logo({
  width = 130,
  alt = "Melon",
  className,
  style,
  ...props
}: LogoProps) {
  return (
    <img
      src={logoSrc}
      alt={alt}
      width={width}
      className={className}
      style={{ display: "block", ...style }}
      {...props}
    />
  );
}
