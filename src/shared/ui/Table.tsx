import React from "react";

/* ========= Table Root ========= */
interface DataTableProps {
  children: React.ReactNode;
  className?: string;
}

export function DataTable({ children, className = "" }: DataTableProps) {
  return (
    <div className={`overflow-x-auto rounded-xl ${className}`}>
      <table className="w-full text-sm">{children}</table>
    </div>
  );
}

/* ========= Table Head ========= */
interface TableHeadProps {
  children: React.ReactNode;
}

export function TableHead({ children }: TableHeadProps) {
  return (
    <thead>
      <tr className="border-b border-border text-text-muted text-xs uppercase tracking-wider">
        {children}
      </tr>
    </thead>
  );
}

/* ========= Table Header Cell ========= */
interface TableHeaderProps {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "right" | "center";
  sortable?: boolean;
}

export function TableHeader({
  children,
  className = "",
  align = "left",
  sortable = false,
}: TableHeaderProps) {
  const alignClass =
    align === "right" ? "text-right" : align === "center" ? "text-center" : "text-left";

  return (
    <th
      className={`
        px-4 py-3 font-medium whitespace-nowrap
        ${alignClass}
        ${sortable ? "cursor-pointer hover:text-text-secondary transition-colors select-none" : ""}
        ${className}
      `}
    >
      <span className="inline-flex items-center gap-1">
        {children}
        {sortable && (
          <svg
            className="w-3 h-3 opacity-40"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M7 11l5-5 5 5M7 13l5 5 5-5" />
          </svg>
        )}
      </span>
    </th>
  );
}

/* ========= Table Body ========= */
interface TableBodyProps {
  children: React.ReactNode;
}

export function TableBody({ children }: TableBodyProps) {
  return <tbody className="divide-y divide-border">{children}</tbody>;
}

/* ========= Table Row ========= */
interface TableRowProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
}

export function TableRow({
  children,
  className = "",
  hoverable = true,
  onClick,
}: TableRowProps) {
  return (
    <tr
      onClick={onClick}
      className={`
        transition-colors duration-150
        ${hoverable ? "hover:bg-card-hover" : ""}
        ${onClick ? "cursor-pointer" : ""}
        ${className}
      `}
    >
      {children}
    </tr>
  );
}

/* ========= Table Cell ========= */
interface TableCellProps {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "right" | "center";
}

export function TableCell({
  children,
  className = "",
  align = "left",
}: TableCellProps) {
  const alignClass =
    align === "right" ? "text-right" : align === "center" ? "text-center" : "text-left";

  return (
    <td
      className={`px-4 py-3 whitespace-nowrap ${alignClass} ${className}`}
    >
      {children}
    </td>
  );
}
