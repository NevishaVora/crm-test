import { ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  padding?: "none" | "sm" | "md" | "lg";
}

export default function Card({
  children,
  className,
  title,
  subtitle,
  action,
  padding = "md",
}: CardProps) {
  return (
    <div
      className={clsx(
        "overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg",
        className
      )}
    >
      {(title || action) && (
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
          <div>
            {title && (
              <h2 className="text-xl font-bold text-slate-900">
                {title}
              </h2>
            )}

            {subtitle && (
              <p className="mt-1 text-sm text-slate-500">
                {subtitle}
              </p>
            )}
          </div>

          {action && (
            <div className="ml-4">
              {action}
            </div>
          )}
        </div>
      )}

      <div
        className={clsx({
          "p-0": padding === "none",
          "p-4": padding === "sm",
          "p-6": padding === "md",
          "p-8": padding === "lg",
        })}
      >
        {children}
      </div>
    </div>
  );
}