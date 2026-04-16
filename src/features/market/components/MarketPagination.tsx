"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function MarketPagination() {
  const pages = [1, 2, 3, 4, 5];
  const activePage = 1;

  return (
    <div className="flex items-center justify-between mt-4 px-1">
      <p className="text-xs text-text-muted">
        Showing <span className="text-text-secondary font-medium">1–20</span> of{" "}
        <span className="text-text-secondary font-medium">60</span> stocks
      </p>

      <div className="flex items-center gap-1">
        <button
          className="p-1.5 rounded-lg text-text-muted hover:text-text-secondary hover:bg-card-hover transition-colors disabled:opacity-30"
          disabled
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            className={`
              w-8 h-8 rounded-lg text-xs font-medium transition-all duration-150
              ${
                page === activePage
                  ? "bg-accent text-white"
                  : "text-text-muted hover:text-text-secondary hover:bg-card-hover"
              }
            `}
          >
            {page}
          </button>
        ))}

        <button className="p-1.5 rounded-lg text-text-muted hover:text-text-secondary hover:bg-card-hover transition-colors">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
