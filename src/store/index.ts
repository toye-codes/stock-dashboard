import { create } from "zustand";
import { Stock } from "@/data/stocks";
import { PortfolioHolding } from "@/data/portfolio";

interface MarketState {
  searchQuery: string;
  sortBy: string;
  filterSector: string | null;
  page: number;
}

interface WatchlistState {
  symbols: string[];
}

interface PortfolioState {
  holdings: PortfolioHolding[];
  cashBalance: number;
}

interface UIState {
  sidebarCollapsed: boolean;
}

interface AppState {
  market: MarketState;
  watchlist: WatchlistState;
  portfolio: PortfolioState;
  ui: UIState;
  
  // Actions placeholder
  setSearchQuery: (query: string) => void;
  toggleWatchlist: (symbol: string) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

// Dummy/Scaffold Zustand store
export const useAppStore = create<AppState>()((set) => ({
  market: {
    searchQuery: "",
    sortBy: "symbol",
    filterSector: null,
    page: 1,
  },
  watchlist: {
    symbols: ["AAPL", "TSLA", "NVDA", "AMD", "COIN", "PLTR"],
  },
  portfolio: {
    holdings: [],
    cashBalance: 15420.50,
  },
  ui: {
    sidebarCollapsed: false,
  },
  
  // Placeholder actions
  setSearchQuery: (query) => set((state) => ({ market: { ...state.market, searchQuery: query } })),
  toggleWatchlist: (symbol) => 
    set((state) => {
      const symbols = state.watchlist.symbols.includes(symbol)
        ? state.watchlist.symbols.filter(s => s !== symbol)
        : [...state.watchlist.symbols, symbol];
      return { watchlist: { ...state.watchlist, symbols } };
    }),
  setSidebarCollapsed: (collapsed) => set((state) => ({ ui: { ...state.ui, sidebarCollapsed: collapsed } })),
}));
