"use client";

import { useState } from "react";

import Header from "./Header";
import Sidebar from "./Sidebar";

interface Props {
  children: React.ReactNode;
}

export default function DashboardLayout({
  children,
}: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <Header
        onMenuClick={() =>
          setSidebarOpen((prev) => !prev)
        }
      />

      <main className="min-h-screen bg-slate-50 pt-16 sm:pt-18 lg:pt-20 lg:ml-72">
        <div className="px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          {children}
        </div>
      </main>
    </>
  );
}