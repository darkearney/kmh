import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "amber" | "navy" | "success";
  size?: "sm" | "md";
  className?: string;
}

const variantClasses = {
  default: "bg-slate-100 text-slate-700",
  amber: "bg-amber/15 text-amber-dark",
  navy: "bg-navy/10 text-navy",
  success: "bg-green-50 text-success",
};

const sizeClasses = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
};

export default function Badge({
  children,
  variant = "default",
  size = "md",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center font-medium rounded-full ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </span>
  );
}
