import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-route-deep text-paper hover:bg-[#8a2a16] disabled:bg-[#6b4b41] disabled:text-paper",
    secondary:
      "border border-rule bg-paper-raised text-ink hover:border-ink-soft hover:bg-paper disabled:text-ink-soft/70",
    ghost:
      "text-ink-soft hover:text-ink hover:bg-paper-raised disabled:text-ink-soft/70",
  };

  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
