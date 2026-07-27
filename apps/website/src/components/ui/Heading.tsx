import type { ReactNode } from "react";

interface HeadingProps {
  level: 1 | 2 | 3 | 4;
  children: ReactNode;
  eyebrow?: string;
  className?: string;
  align?: "left" | "center";
}

const headingClasses = {
  1: "text-[length:var(--text-h1)] font-bold tracking-tight text-navy leading-[1.15]",
  2: "text-[length:var(--text-h2)] font-bold tracking-tight text-navy leading-[1.2]",
  3: "text-[length:var(--text-h3)] font-semibold text-navy leading-[1.25]",
  4: "text-[length:var(--text-h4)] font-semibold text-navy leading-[1.3]",
};

const alignClasses = {
  left: "text-left",
  center: "text-center",
};

export default function Heading({
  level,
  children,
  eyebrow,
  className = "",
  align = "left",
}: HeadingProps) {
  const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4";

  return (
    <div className={`${alignClasses[align]} ${className}`}>
      {eyebrow && (
        <span className="block text-[length:var(--text-caption)] font-medium uppercase tracking-widest text-amber-dark mb-2">
          {eyebrow}
        </span>
      )}
      <Tag className={headingClasses[level]}>{children}</Tag>
    </div>
  );
}
