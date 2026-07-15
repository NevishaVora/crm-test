import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  loading?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={clsx(
        "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50",

        {
          "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20":
            variant === "primary",

          "bg-slate-900 text-white hover:bg-slate-800":
            variant === "secondary",

          "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100":
            variant === "outline",

          "bg-red-600 text-white hover:bg-red-700":
            variant === "danger",

          "bg-green-600 text-white hover:bg-green-700":
            variant === "success",

          "h-10 px-4 text-sm": size === "sm",

          "h-12 px-6 text-base": size === "md",

          "h-14 px-8 text-lg": size === "lg",

          "w-full": fullWidth,
        },

        className
      )}
      {...props}
    >
      {loading ? (
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
      ) : (
        children
      )}
    </button>
  );
}