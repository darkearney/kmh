"use client";

import { useState, useRef, useEffect } from "react";
import type { NavItem } from "@/lib/navigation";

interface DesktopNavProps {
  items: NavItem[];
}

export default function DesktopNav({ items }: DesktopNavProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menu on Escape key
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  function handleMouseEnter(label: string) {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenMenu(label);
  }

  function handleMouseLeave() {
    timeoutRef.current = setTimeout(() => setOpenMenu(null), 150);
  }

  return (
    <nav ref={navRef} className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
      {items.map((item) => (
        <div
          key={item.label}
          className="relative"
          onMouseEnter={() => item.children && handleMouseEnter(item.label)}
          onMouseLeave={() => item.children && handleMouseLeave()}
        >
          {/* Top-level link */}
          <a
            href={item.href}
            className={`
              inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md
              transition-colors duration-150
              ${openMenu === item.label
                ? "text-navy bg-slate-50"
                : "text-slate-700 hover:text-navy hover:bg-slate-50"
              }
            `}
            onFocus={() => item.children && setOpenMenu(item.label)}
            aria-expanded={item.children ? openMenu === item.label : undefined}
            aria-haspopup={item.children ? "true" : undefined}
          >
            {item.label}
            {item.children && (
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${
                  openMenu === item.label ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            )}
          </a>

          {/* Dropdown mega-menu */}
          {item.children && openMenu === item.label && (
            <div
              className="absolute top-full left-0 mt-1 w-80 bg-white rounded-lg shadow-lg border border-slate-200 py-2 animate-fade-in"
              onMouseEnter={() => handleMouseEnter(item.label)}
              onMouseLeave={handleMouseLeave}
            >
              {item.children.map((child) => (
                <a
                  key={child.href}
                  href={child.href}
                  className="block px-4 py-3 hover:bg-slate-50 transition-colors duration-150"
                >
                  <span className="block text-sm font-medium text-navy">
                    {child.label}
                  </span>
                  {child.description && (
                    <span className="block text-xs text-slate-500 mt-0.5">
                      {child.description}
                    </span>
                  )}
                </a>
              ))}

              {/* View all link */}
              <div className="border-t border-slate-100 mt-2 pt-2 px-4">
                <a
                  href={item.href}
                  className="inline-flex items-center text-sm font-medium text-amber-dark hover:text-navy transition-colors duration-150"
                >
                  View all {item.label.toLowerCase()}
                  <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </div>
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}
