"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
  Bell,
  Search,
  Settings,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

import { sidebarItems } from "@/constants/sidebar";
import ProfileDropdown from "./ProfileDropdown";
import LoginModal from "./LoginModal";

export default function Header() {
  const pathname = usePathname();

  const [openProfile, setOpenProfile] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-white border-b border-slate-200">

        {/* ================= TOP HEADER ================= */}

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Left */}
          <div className="flex items-center gap-3">

            {/* Mobile Menu */}
            <button
              onClick={() => setMobileMenu(true)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 lg:hidden"
            >
              <Menu size={22} className="text-slate-600"/>
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-lg font-bold text-white">
                C
              </div>

              <div className="hidden sm:block">
                <h2 className="text-lg font-bold text-slate-900">
                  CRM
                </h2>

                <p className="text-xs text-slate-500">
                  Business Dashboard
                </p>
              </div>

            </Link>

          </div>

          {/* Search */}

          <div className="relative hidden md:block flex-1 max-w-md mx-8">

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search anything..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none transition focus:border-blue-600 focus:bg-white"
            />

          </div>

          {/* Right */}

          <div className="flex items-center gap-2 sm:gap-3">

            {/* Mobile Search */}

            <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 md:hidden">
              <Search size={18} className="text-slate-600"/>
            </button>

            {/* Notification */}

            <button className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200">

              <Bell size={18} className="text-slate-600"/>

              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />

            </button>

            {/* Settings */}

            <button className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200">

              <Settings size={18} />

            </button>

            {/* Divider */}

            <div className="hidden h-8 w-px bg-slate-200 lg:block" />

            {/* Profile */}

            <div className="relative">

              <button
                onClick={() => setOpenProfile(!openProfile)}
                className="flex items-center gap-2 rounded-xl p-1 hover:bg-slate-100"
              >

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 font-bold text-white">
                  AV
                </div>

                <div className="hidden lg:block text-left">

                  <h4 className="text-sm font-semibold text-slate-900">
                    Admin User
                  </h4>

                  <p className="text-xs text-slate-500">
                    Administrator
                  </p>

                </div>

                <ChevronDown
                  size={18}
                  className={`hidden lg:block transition-transform ${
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

        {/* ================= DESKTOP NAVBAR ================= */}

        <div className="hidden lg:block border-t border-slate-100">

          <div className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-8">

            {sidebarItems.map((item) => {

              const Icon = item.icon;

              const active =
                pathname === item.href ||
                pathname.startsWith(item.href + "/");

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                    active
                      ? "bg-blue-700 text-white shadow-md"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >

                  <Icon size={18} />

                  {item.title}

                </Link>
              );
            })}

          </div>

        </div>

      </header>

      {/* ================= MOBILE DRAWER ================= */}

      {mobileMenu && (
        <div
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-72 bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        {/* Drawer Header */}

        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 font-bold text-white">
              C
            </div>

            <div>

              <h2 className="font-bold text-slate-900">
                CRM
              </h2>

              <p className="text-xs text-slate-500">
                Business Dashboard
              </p>

            </div>

          </div>

          <button
            onClick={() => setMobileMenu(false)}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={22} className="text-slate-600"/>
          </button>

        </div>

        {/* Drawer Menu */}

        <nav className="p-5 space-y-2">

          {sidebarItems.map((item) => {

            const Icon = item.icon;

            const active =
              pathname === item.href ||
              pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenu(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition ${
                  active
                    ? "bg-blue-700 text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >

                <Icon size={20} />

                {item.title}

              </Link>
            );
          })}

        </nav>

      </aside>

      <LoginModal
        open={openLogin}
        onClose={() => setOpenLogin(false)}
      />
    </>
  );
}