"use client";

import React from "react";

interface TimeframeSelectorProps {
  active: string;
  onChange: (tf: string) => void;
}

const timeframes = ["1D", "1W", "1M", "1Y"];

export function TimeframeSelector({ active, onChange }: TimeframeSelectorProps) {
  return (
    <div className="flex items-center gap-1 bg-card-elevated border border-border rounded-lg p-1">
      {timeframes.map((tf) => (
        <button
          key={tf}
          onClick={() => onChange(tf)}
          className={`
            px-3 py-1.5 text-xs font-semibold rounded-md
            transition-all duration-200
            ${
              active === tf
                ? "bg-accent text-white shadow-sm shadow-accent/25"
                : "text-text-muted hover:text-text-secondary hover:bg-card-hover"
            }
          `}
        >
          {tf}
        </button>
      ))}
    </div>
  );
}
