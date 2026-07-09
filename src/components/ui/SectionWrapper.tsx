import type { ReactNode } from "react";
import Container from "./Container";

interface SectionWrapperProps {
  children: ReactNode;
  background?: "white" | "light" | "navy";
  padding?: "sm" | "md" | "lg";
  container?: "default" | "narrow" | "wide" | "full" | "none";
  className?: string;
  id?: string;
}

const bgClasses = {
  white: "bg-white",
  light: "bg-slate-50",
  navy: "bg-navy text-white",
};

const paddingClasses = {
  sm: "py-8 md:py-12",
  md: "py-12 md:py-16 lg:py-24",
  lg: "py-16 md:py-24 lg:py-32",
};

export default function SectionWrapper({
  children,
  background = "white",
  padding = "md",
  container = "default",
  className = "",
  id,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`${bgClasses[background]} ${paddingClasses[padding]} ${className}`}
    >
      {container === "none" ? (
        children
      ) : (
        <Container size={container}>{children}</Container>
      )}
    </section>
  );
}
