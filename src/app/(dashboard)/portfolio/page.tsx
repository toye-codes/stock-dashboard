import React from "react";
import { PortfolioSummary } from "@/features/portfolio/components/PortfolioSummary";
import { PortfolioTable } from "@/features/portfolio/components/PortfolioTable";

export default function PortfolioPage() {
  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-1">Portfolio</h1>
        <p className="text-sm text-text-muted">
          Your current holdings and overall performance.
        </p>
      </div>

      <section>
        <h2 className="sr-only">Performance Summary</h2>
        <PortfolioSummary />
      </section>

      <section>
        <PortfolioTable />
      </section>
    </div>
  );
}
