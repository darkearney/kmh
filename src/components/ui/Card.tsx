import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  variant?: "default" | "accent" | "outlined";
  href?: string;
  className?: string;
  padding?: "sm" | "md" | "lg";
}

const variantClasses = {
  default: "bg-white shadow-sm hover:shadow-md",
  accent: "bg-white shadow-sm border-l-4 border-l-amber hover:shadow-md",
  outlined: "bg-white border border-slate-200 hover:border-slate-300",
};

const paddingClasses = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export default function Card({
  children,
  variant = "default",
  href,
  className = "",
  padding = "md",
}: CardProps) {
  const classes = [
    "rounded-lg transition-all duration-200",
    variantClasses[variant],
    paddingClasses[padding],
    href ? "group cursor-pointer" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <a href={href} className={`block ${classes}`}>
        {children}
      </a>
    );
  }

  return <div className={classes}>{children}</div>;
}
