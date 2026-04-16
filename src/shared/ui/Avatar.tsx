import React from "react";

interface AvatarProps {
  src?: string;
  name: string;
  size?: "sm" | "md" | "lg";
  showStatus?: boolean;
  status?: "online" | "offline";
  className?: string;
}

const sizeMap = {
  sm: "w-7 h-7 text-xs",
  md: "w-9 h-9 text-sm",
  lg: "w-11 h-11 text-base",
};

const statusSizeMap = {
  sm: "w-2 h-2",
  md: "w-2.5 h-2.5",
  lg: "w-3 h-3",
};

export function Avatar({
  src,
  name,
  size = "md",
  showStatus = false,
  status = "online",
  className = "",
}: AvatarProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={`relative inline-flex shrink-0 ${className}`}>
      {src ? (
        <img
          src={src}
          alt={name}
          className={`${sizeMap[size]} rounded-full object-cover ring-2 ring-border`}
        />
      ) : (
        <div
          className={`
            ${sizeMap[size]} rounded-full
            bg-accent/20 text-accent font-semibold
            flex items-center justify-center
            ring-2 ring-border
          `}
        >
          {initials}
        </div>
      )}
      {showStatus && (
        <span
          className={`
            absolute bottom-0 right-0 block rounded-full
            ring-2 ring-card
            ${statusSizeMap[size]}
            ${status === "online" ? "bg-positive" : "bg-text-muted"}
          `}
        />
      )}
    </div>
  );
}
