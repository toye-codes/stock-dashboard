import React from "react";
import { notFound } from "next/navigation";
import { getStockBySymbol } from "@/data/stocks";
import { StockChart } from "@/features/stock/components/StockChart";
import { StockInfoPanel } from "@/features/stock/components/StockInfoPanel";
import { StockActions } from "@/features/stock/components/StockActions";

interface StockDetailPageProps {
  params: Promise<{ symbol: string }>;
}

export default async function StockDetailPage({ params }: StockDetailPageProps) {
  const resolvedParams = await params;
  const { symbol } = resolvedParams;
  const stock = getStockBySymbol(symbol);

  if (!stock) {
    notFound();
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Top: Chart Section */}
      <section>
        <StockChart
          symbol={stock.symbol}
          price={stock.price}
          change={stock.change}
        />
      </section>

      {/* Bottom: Info + Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <StockInfoPanel stock={stock} />
        </div>
        <div className="md:col-span-1">
          <StockActions symbol={stock.symbol} />
        </div>
      </div>
    </div>
  );
}
