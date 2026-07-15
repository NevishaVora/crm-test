"use client";

import { useState } from "react";
import {
  Bell,
  Menu,
  Search,
  Settings,
  ChevronDown,
} from "lucide-react";

import ProfileDropdown from "./ProfileDropdown";
import LoginModal from "./LoginModal";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({
  onMenuClick,
}: HeaderProps) {
  const [openProfile, setOpenProfile] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-30 h-16 sm:h-18 lg:h-20 border-b border-slate-200 bg-white/90 backdrop-blur-xl lg:left-72">
        <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-6">

          {/* Left */}
          <div className="flex items-center gap-2 sm:gap-4">

            {/* Mobile Menu */}
            <button
              onClick={onMenuClick}
              className="rounded-lg border border-slate-300 p-2 transition hover:bg-slate-100 lg:hidden"
            >
              <Menu
                size={20}
                className="text-slate-600 sm:h-[22px] sm:w-[22px]"
              />
            </button>

            {/* Search */}
            <div className="relative hidden md:block">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search anything..."
                className="h-11 w-64 lg:w-80 rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm placeholder:text-slate-400 outline-none transition-all focus:border-blue-500 focus:bg-white"
              />
            </div>

          </div>

          {/* Right */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Mobile Search */}
            <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 transition hover:bg-slate-100 md:hidden">
              <Search
                size={18}
                className="text-slate-400"
              />
            </button>

            {/* Notification */}
            <button className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-slate-200 transition hover:bg-slate-100">
              <Bell
                size={18}
                className="text-slate-400 sm:h-5 sm:w-5"
              />

              <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500" />
            </button>

            {/* Settings */}
            <button className="hidden sm:flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 transition hover:bg-slate-100">
              <Settings
                size={20}
                className="text-slate-400"
              />
            </button>

            {/* Divider */}
            <div className="mx-2 hidden h-8 w-px bg-slate-200 md:block" />

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => setOpenProfile(!openProfile)}
                className="flex items-center gap-2 sm:gap-3 rounded-xl p-1.5 sm:p-2 transition hover:bg-slate-100"
              >
                <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-blue-800 text-xs sm:text-sm font-bold text-white">
                  AV
                </div>

                <div className="hidden text-left md:block">
                  <h4 className="text-sm font-semibold text-slate-900">
                    Admin User
                  </h4>

                  <p className="text-xs text-slate-500">
                    Administrator
                  </p>
                </div>

                <ChevronDown
                  size={18}
                  className={`hidden transition-transform md:block ${
                    openProfile ? "rotate-180" : ""
                  }`}
                />
              </button>

              <ProfileDropdown
                open={openProfile}
                onClose={() => setOpenProfile(false)}
                onLogin={() => {
                  setOpenProfile(false);
                  setOpenLogin(true);
                }}
              />
            </div>

          </div>
        </div>
      </header>

      <LoginModal
        open={openLogin}
        onClose={() => setOpenLogin(false)}
      />
    </>
  );
}