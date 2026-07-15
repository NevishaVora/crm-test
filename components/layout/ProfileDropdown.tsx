"use client";

import { LogIn, LogOut } from "lucide-react";

interface ProfileDropdownProps {
  open: boolean;
  onClose: () => void;
  onLogin: () => void;
}

export default function ProfileDropdown({
  open,
  onClose,
  onLogin,
}: ProfileDropdownProps) {
  if (!open) return null;

  return (
    <div className="absolute right-0 mt-2 sm:mt-3 w-52 sm:w-56 overflow-hidden rounded-xl lg:rounded-2xl border border-slate-200 bg-white shadow-2xl z-50">

      {/* Header */}
      <div className="border-b border-slate-200 px-4 py-3 sm:px-5 sm:py-4">

        <h3 className="text-sm font-semibold text-slate-900 truncate">
          Admin User
        </h3>

        <p className="mt-1 truncate text-[11px] sm:text-xs text-slate-500">
          administrator@gmail.com
        </p>

      </div>

      {/* Login */}
      <button
        onClick={onLogin}
        className="flex w-full items-center gap-3 px-4 py-3 sm:px-5 text-sm text-slate-700 transition hover:bg-slate-100"
      >
        <LogIn
          size={18}
          className="shrink-0 text-blue-600"
        />

        <span>Login</span>
      </button>

      {/* Logout */}
      <button
        onClick={onClose}
        className="flex w-full items-center gap-3 px-4 py-3 sm:px-5 text-sm text-red-600 transition hover:bg-red-50"
      >
        <LogOut
          size={18}
          className="shrink-0"
        />

        <span>Logout</span>
      </button>

    </div>
  );
}