import { Container } from "@/components/ui";
import FooterCallbackForm from "./FooterCallbackForm";

const footerLinks = [
  {
    heading: "Products",
    links: [
      { label: "Cement Silos", href: "/cement-silos" },
      { label: "Aggregate Silos", href: "/aggregate-silos" },
      { label: "Batching Plants", href: "/batching-plants" },
      { label: "Silo Protection", href: "/silo-protection" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Spare Parts", href: "/spares" },
      { label: "Resources", href: "/resources" },
      { label: "Projects", href: "/projects" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      {/* Main footer content */}
      <Container>
        <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Company info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-amber rounded-md flex items-center justify-center">
                <span className="text-navy font-bold text-sm">KMH</span>
              </div>
              <div>
                <span className="block font-bold text-sm leading-tight">
                  Kearney
                </span>
                <span className="block text-slate-400 text-xs leading-tight">
                  Material Handling
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Designing, fabricating &amp; installing cement silos, batching
              plant systems &amp; material handling equipment across Ireland and
              the UK for over 30 years.
            </p>
            <address className="not-italic text-sm text-slate-400 space-y-1">
              <p>Ballykilleen, Edenderry</p>
              <p>Co. Offaly, R45 HY30</p>
              <p>Republic of Ireland</p>
            </address>
            <div className="mt-4 space-y-1">
            <a href="tel:+353469731461"
                className="block text-sm text-slate-300 hover:text-amber transition-colors duration-150"
            >   
                +353 (46) 973 1461
            </a>
              
            <a href="mailto:info@kearneymh.com" className="block text-sm text-slate-300 hover:text-amber transition-colors duration-150">
                {"info@kearneymh.com"}
              </a>
            </div>
          </div>

          {/* Column 2 & 3: Quick links */}
          {footerLinks.map((group) => (
            <div key={group.heading}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">
                {group.heading}
              </h3>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    
                    <a href={link.href}
                      className="text-sm text-slate-400 hover:text-amber transition-colors duration-150"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 4: Callback form */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Request a Callback
            </h3>
            <FooterCallbackForm />
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <Container>
          <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium text-amber border border-amber/30 rounded">
                Official MIX srl Agent
              </span>
              <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium text-slate-400 border border-white/10 rounded">
                CE Certified
              </span>
            </div>

            {/* Copyright & links */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span>
                &copy; {new Date().getFullYear()} Kearney Material Handling
              </span>
              
              <a href="/privacy"
                className="hover:text-slate-300 transition-colors duration-150"
              >
                Privacy Policy
              </a>
              
              <a  href="https://ie.linkedin.com/company/kearneymaterialhandling"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-300 transition-colors duration-150"
                aria-label="Kearney Material Handling on LinkedIn"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}