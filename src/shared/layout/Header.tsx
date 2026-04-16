"use client";

import React from "react";
import { Search, Bell, Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { Input } from "@/shared/ui/Input";
import { Avatar } from "@/shared/ui/Avatar";

interface HeaderProps {
  onMenuClick: () => void;
}

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/market": "Market",
  "/watchlist": "Watchlist",
  "/portfolio": "Portfolio",
};

export function Header({ onMenuClick }: HeaderProps) {
  const pathname = usePathname();

  const getTitle = () => {
    if (pathname.startsWith("/stock/")) {
      const symbol = pathname.split("/").pop()?.toUpperCase();
      return symbol || "Stock Detail";
    }
    return pageTitles[pathname] || "Dashboard";
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-card/80 backdrop-blur-xl border-b border-border flex items-center justify-between px-4 sm:px-6 shrink-0">
      {/* Left: Menu + Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-card-hover transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold text-text-primary">
          {getTitle()}
        </h1>
      </div>

      {/* Right: Search + Notifications + Avatar */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search – hidden on mobile */}
        <div className="hidden sm:block">
          <Input
            placeholder="Search stocks..."
            icon={<Search className="w-4 h-4" />}
            containerClassName="w-56 lg:w-64"
          />
        </div>

        {/* Notification Bell */}
        <button className="relative p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-card-hover transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent animate-pulse-soft" />
        </button>

        {/* Avatar */}
        <Avatar name="Alex Morgan" showStatus status="online" />
      </div>
    </header>
  );
}
