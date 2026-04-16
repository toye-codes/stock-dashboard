"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { stocks } from "@/data/stocks";
import { watchlistStocks } from "@/data/watchlist";
import { MarketTable } from "@/features/market/components/MarketTable";
import { WatchlistCard } from "@/features/watchlist/components/WatchlistCard";
import { PortfolioSummary } from "@/features/portfolio/components/PortfolioSummary";

export default function DashboardPage() {
  // Get top 10 stocks for dashboard preview
  const topStocks = stocks.slice(0, 10);

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Top Section: Portfolio Summary */}
      <section>
        <h2 className="sr-only">Portfolio Overview</h2>
        <PortfolioSummary />
      </section>

      {/* Main Grid: Market Overview + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left/Main Column: Market Overview */}
        <div className="col-span-1 lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-text-primary">
              Market Overview
            </h2>
            <Link
              href="/market"
              className="text-sm text-accent hover:text-accent-hover flex items-center gap-1 transition-colors"
            >
              View Full Market <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <MarketTable stocks={topStocks} compact showSearch={false} />
        </div>

        {/* Right Sidebar: Watchlist Widget */}
        <div className="col-span-1 space-y-6">
          <WatchlistCard stocks={watchlistStocks} />
          
          {/* Promo Card Dummy */}
          <div className="bg-gradient-to-br from-accent/20 to-transparent border border-accent/20 rounded-xl p-5 text-center">
            <h3 className="text-base font-semibold text-text-primary mb-2">Upgrade to Pro</h3>
            <p className="text-sm text-text-muted mb-4">
              Get level 2 data and advanced charting tools.
            </p>
            <button className="bg-accent text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-accent-hover transition-colors w-full">
              Explore Pro
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
