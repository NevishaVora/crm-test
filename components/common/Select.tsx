"use client";

import clsx from "clsx";

interface Option {
  label: string;
  value: string;
}

interface Props
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: Option[];
  error?: string;
}

export default function Select({
  label,
  options,
  error,
  className,
  ...props
}: Props) {
  return (
    <div className="w-full">

      {label && (
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          {label}
        </label>
      )}

      <select
        {...props}
        className={clsx(
          "h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-slate-700 outline-none transition-all",
          "focus:border-blue-600 focus:ring-4 focus:ring-blue-100",
          error &&
            "border-red-500 focus:border-red-500 focus:ring-red-100",
          className
        )}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p className="mt-2 text-sm font-medium text-red-600">
          {error}
        </p>
      )}

    </div>
  );
}