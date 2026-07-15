"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

import { sidebarItems } from "@/constants/sidebar";

interface MobileSidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileSidebar({
  open,
  onClose,
}: MobileSidebarProps) {
  const pathname = usePathname();

  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
      />

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-50 flex h-screen w-[85%] max-w-[320px] flex-col bg-white shadow-2xl transition-transform duration-300 lg:hidden">

        {/* Header */}
        <div className="flex h-16 sm:h-20 items-center justify-between border-b border-slate-200 px-4 sm:px-6">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-blue-800 text-base sm:text-lg font-bold text-white">
              C
            </div>

            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                CRM
              </h2>

              <p className="text-[11px] sm:text-xs text-slate-500">
                Business Dashboard
              </p>
            </div>

          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 transition hover:bg-slate-100"
          >
            <X size={20} className="sm:h-[22px] sm:w-[22px]" />
          </button>

        </div>

        {/* Menu */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-5 sm:py-6">

          <p className="mb-4 px-3 sm:px-4 text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-slate-400">
            Main Menu
          </p>

          <div className="space-y-2">

            {sidebarItems.map((item) => {
              const Icon = item.icon;

              const active =
                pathname === item.href ||
                pathname.startsWith(item.href + "/");

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`group flex items-center gap-3 sm:gap-4 rounded-lg px-3 sm:px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                    active
                      ? "bg-blue-800 text-white shadow-lg"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    size={20}
                    className={`transition-transform duration-300 group-hover:scale-110 ${
                      active ? "text-white" : ""
                    }`}
                  />

                  <span>{item.title}</span>
                </Link>
              );
            })}

          </div>

        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 p-4 sm:p-5">

          <div className="rounded-xl bg-slate-100 p-4">

            <h3 className="font-semibold text-slate-900">
              CRM
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Premium responsive CRM built with Next.js and Tailwind CSS.
            </p>

          </div>

        </div>

      </aside>
    </>
  );
}