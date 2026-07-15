import { ReactNode } from "react";

interface PageTitleProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export default function PageTitle({
  title,
  subtitle,
  action,
}: PageTitleProps) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

      <div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            {subtitle}
          </p>
        )}

      </div>

      {action && (
        <div className="flex flex-wrap items-center gap-3">
          {action}
        </div>
      )}

    </div>
  );
}