"use client";

import { useState, useEffect } from "react";
import type { NavItem } from "@/lib/navigation";

interface MobileNavProps {
  items: NavItem[];
}

export default function MobileNav({ items }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  function toggleSection(label: string) {
    setExpandedSection(expandedSection === label ? null : label);
  }

  return (
    <div className="lg:hidden">
      {/* Hamburger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-700 hover:text-navy hover:bg-slate-100 transition-colors duration-150"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          // X icon
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          // Hamburger icon
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        )}
      </button>

      {/* Full-screen overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-16 z-40 bg-white overflow-y-auto">
          <nav className="px-4 py-6" aria-label="Mobile navigation">
            <ul className="space-y-1">
              {items.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    // Section with children — accordion
                    <div>
                      <button
                        onClick={() => toggleSection(item.label)}
                        className="flex items-center justify-between w-full px-3 py-3 text-left text-base font-medium text-slate-700 hover:text-navy hover:bg-slate-50 rounded-lg transition-colors duration-150"
                        aria-expanded={expandedSection === item.label}
                      >
                        {item.label}
                        <svg
                          className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                            expandedSection === item.label ? "rotate-180" : ""
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                        </svg>
                      </button>

                      {/* Expanded children */}
                      {expandedSection === item.label && (
                        <ul className="mt-1 ml-3 border-l-2 border-slate-100 pl-4 space-y-1">
                          {/* View all link at top */}
                          <li>
                            <a
                              href={item.href}
                              onClick={() => setIsOpen(false)}
                              className="block px-3 py-2 text-sm font-medium text-amber-dark hover:text-navy transition-colors duration-150"
                            >
                              View all {item.label.toLowerCase()}
                            </a>
                          </li>
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <a
                                href={child.href}
                                onClick={() => setIsOpen(false)}
                                className="block px-3 py-2 rounded-md hover:bg-slate-50 transition-colors duration-150"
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
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    // Simple link — no children
                    <a
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-navy hover:bg-slate-50 rounded-lg transition-colors duration-150"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            {/* Mobile CTA */}
            <div className="mt-8 px-3">
              <a
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center w-full px-6 py-3 bg-amber text-navy text-base font-semibold rounded-lg hover:bg-amber-light active:bg-amber-dark transition-colors duration-150"
              >
                Get a Quote
              </a>
              <a
                href="tel:+353469731461"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center w-full mt-3 px-6 py-3 border-2 border-navy text-navy text-base font-medium rounded-lg hover:bg-navy hover:text-white transition-colors duration-150"
              >
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                +353 (46) 973 1461
              </a>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
