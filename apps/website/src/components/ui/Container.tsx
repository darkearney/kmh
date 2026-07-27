import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  size?: "default" | "narrow" | "wide" | "full";
  className?: string;
  as?: "div" | "section" | "article" | "main";
}

const sizeClasses = {
  default: "max-w-7xl", // 1280px — standard content
  narrow: "max-w-4xl", // 896px — long-form text
  wide: "max-w-screen-2xl", // 1536px — wide layouts
  full: "max-w-full", // full width
};

export default function Container({
  children,
  size = "default",
  className = "",
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={`mx-auto px-4 sm:px-6 lg:px-8 ${sizeClasses[size]} ${className}`}
    >
      {children}
    </Component>
  );
}
