import React from "react";
import { watchlistStocks } from "@/data/watchlist";
import { WatchlistTable } from "@/features/watchlist/components/WatchlistTable";

export default function WatchlistPage() {
  return (
    <div className="space-y-4 animate-fade-in max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-1">Watchlist</h1>
        <p className="text-sm text-text-muted">
          Keep track of your favorite stocks and their performance.
        </p>
      </div>

      <WatchlistTable stocks={watchlistStocks} />
    </div>
  );
}
