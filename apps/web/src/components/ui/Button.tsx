import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  fullWidth = false,
): string {
  return [
    "btn",
    `btn--${variant}`,
    size === "md" ? "" : `btn--${size}`,
    fullWidth ? "btn--block" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${buttonClass(variant, size, fullWidth)} ${className}`.trim()}
      {...props}
    />
  );
}

export { Button, buttonClass };
