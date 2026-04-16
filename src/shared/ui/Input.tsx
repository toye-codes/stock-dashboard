import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  containerClassName?: string;
}

export function Input({
  icon,
  className = "",
  containerClassName = "",
  ...props
}: InputProps) {
  return (
    <div className={`relative ${containerClassName}`}>
      {icon && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
          {icon}
        </span>
      )}
      <input
        className={`
          w-full bg-card-elevated border border-border rounded-lg
          text-sm text-text-primary placeholder:text-text-muted
          focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent
          transition-all duration-150
          ${icon ? "pl-10 pr-4" : "px-4"}
          py-2.5
          ${className}
        `}
        {...props}
      />
    </div>
  );
}
