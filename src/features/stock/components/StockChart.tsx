"use client";

import React, { useState, useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Card } from "@/shared/ui/Card";
import { TimeframeSelector } from "./TimeframeSelector";
import { getChartDataForSymbol } from "@/data/chartData";

interface StockChartProps {
  symbol: string;
  price: number;
  change: number;
}

export function StockChart({ symbol, price, change }: StockChartProps) {
  const [timeframe, setTimeframe] = useState("1D");
  const isPositive = change >= 0;
  const color = isPositive ? "#22c55e" : "#ef4444";

  const data = useMemo(
    () =>
      getChartDataForSymbol(
        symbol,
        timeframe as "1D" | "1W" | "1M" | "1Y",
        price
      ),
    [symbol, timeframe, price]
  );

  return (
    <Card padding="lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-text-muted mb-0.5">Price Chart</p>
          <p className="text-2xl font-bold font-mono">
            ${price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </p>
        </div>
        <TimeframeSelector active={timeframe} onChange={setTimeframe} />
      </div>

      <div className="h-[300px] sm:h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <defs>
              <linearGradient id={`gradient-${symbol}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.25} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.04)"
              vertical={false}
            />
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 11 }}
              interval="preserveStartEnd"
              minTickGap={40}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 11 }}
              domain={["dataMin - 5", "dataMax + 5"]}
              tickFormatter={(val: number) => `$${val.toFixed(0)}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1a1f2e",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                padding: "8px 12px",
                color: "#f1f5f9",
                fontSize: "13px",
              }}
              labelStyle={{ color: "#94a3b8", fontSize: "11px", marginBottom: "4px" }}
              formatter={(value: any) => [
                `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
                "Price",
              ]}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke={color}
              strokeWidth={2}
              fill={`url(#gradient-${symbol})`}
              animationDuration={600}
              animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
