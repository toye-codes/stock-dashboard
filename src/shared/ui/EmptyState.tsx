import React from "react";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  subtitle,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center py-12 px-6 text-center ${className}`}
    >
      <div className="mb-4 text-text-muted">
        {icon || <Inbox className="w-12 h-12 mx-auto opacity-40" />}
      </div>
      <h3 className="text-base font-medium text-text-secondary mb-1">{title}</h3>
      {subtitle && (
        <p className="text-sm text-text-muted max-w-xs">{subtitle}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
