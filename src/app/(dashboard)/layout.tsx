"use client";

import React, { useState, useCallback } from "react";
import { Sidebar } from "@/shared/layout/Sidebar";
import { Header } from "@/shared/layout/Header";
import { MobileDrawer } from "@/shared/layout/MobileDrawer";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleDrawerClose = useCallback(() => setDrawerOpen(false), []);

  return (
    <div className="h-full flex">
      {/* Sidebar – desktop only */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Mobile Drawer */}
      <MobileDrawer open={drawerOpen} onClose={handleDrawerClose} />

      {/* Main area */}
      <div
        className={`
          flex-1 flex flex-col h-screen
          transition-all duration-200 ease-in-out
          ${sidebarCollapsed ? "lg:ml-[72px]" : "lg:ml-[256px]"}
        `}
      >
        <Header onMenuClick={() => setDrawerOpen(true)} />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
