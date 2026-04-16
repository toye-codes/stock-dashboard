import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface BadgeProps {
  value: number;
  showIcon?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  value,
  showIcon = true,
  size = "md",
  className = "",
}: BadgeProps) {
  const isPositive = value >= 0;

  const sizeStyles = {
    sm: "px-1.5 py-0.5 text-xs gap-0.5",
    md: "px-2 py-1 text-xs gap-1",
  };

  return (
    <span
      className={`
        inline-flex items-center font-medium rounded-md
        ${isPositive ? "bg-positive-muted text-positive" : "bg-negative-muted text-negative"}
        ${sizeStyles[size]}
        ${className}
      `}
    >
      {showIcon &&
        (isPositive ? (
          <TrendingUp className="w-3 h-3" />
        ) : (
          <TrendingDown className="w-3 h-3" />
        ))}
      {isPositive ? "+" : ""}
      {value.toFixed(2)}%
    </span>
  );
}
