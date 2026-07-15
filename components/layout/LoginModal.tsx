"use client";

import { X } from "lucide-react";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
}

export default function LoginModal({
  open,
  onClose,
}: LoginModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 p-4 sm:p-6 backdrop-blur-sm">

      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 sm:px-6 sm:py-5">

          <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
            Login
          </h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 transition hover:bg-slate-100"
          >
            <X
              size={20}
              className="text-slate-500"
            />
          </button>

        </div>

        {/* Body */}
        <div className="space-y-4 sm:space-y-5 p-4 sm:p-6">

          {/* Email */}
          <div>

            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter email"
              className="h-11 sm:h-12 w-full rounded-xl border border-slate-300 px-4 text-sm sm:text-base placeholder:text-slate-300 outline-none transition focus:border-blue-600"
            />

          </div>

          {/* Password */}
          <div>

            <label className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              className="h-11 sm:h-12 w-full rounded-xl border border-slate-300 px-4 text-sm sm:text-base placeholder:text-slate-300 outline-none transition focus:border-blue-600"
            />

          </div>

          {/* Remember */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300"
              />

              Remember Me
            </label>

            <button
              type="button"
              className="self-start text-sm text-blue-600 hover:underline sm:self-auto"
            >
              Forgot Password?
            </button>

          </div>

          {/* Login Button */}
          <button
            type="button"
            className="h-11 sm:h-12 w-full rounded-xl bg-blue-700 text-sm sm:text-base font-semibold text-white transition hover:bg-blue-800"
          >
            Login
          </button>

        </div>

      </div>

    </div>
  );
}