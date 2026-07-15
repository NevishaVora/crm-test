import clsx from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  variant?:
    | "primary"
    | "success"
    | "warning"
    | "danger"
    | "secondary";
  size?: "sm" | "md";
}

export default function Badge({
  children,
  variant = "primary",
  size = "md",
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full font-semibold",

        {
          "px-2.5 py-1 text-xs": size === "sm",
          "px-3 py-1.5 text-sm": size === "md",

          "bg-blue-100 text-blue-700":
            variant === "primary",

          "bg-green-100 text-green-700":
            variant === "success",

          "bg-yellow-100 text-yellow-700":
            variant === "warning",

          "bg-red-100 text-red-700":
            variant === "danger",

          "bg-slate-100 text-slate-700":
            variant === "secondary",
        }
      )}
    >
      {children}
    </span>
  );
}