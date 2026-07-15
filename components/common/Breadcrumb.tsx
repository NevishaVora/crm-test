"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({
  items,
}: BreadcrumbProps) {
  return (
    <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm">

      {items.map((item, index) => {
        const last = index === items.length - 1;

        return (
          <div
            key={index}
            className="flex items-center gap-2"
          >
            {item.href && !last ? (
              <Link
                href={item.href}
                className="font-medium text-slate-500 transition hover:text-blue-600"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={`font-medium ${
                  last
                    ? "text-slate-900"
                    : "text-slate-500"
                }`}
              >
                {item.label}
              </span>
            )}

            {!last && (
              <ChevronRight
                size={16}
                className="text-slate-400"
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}