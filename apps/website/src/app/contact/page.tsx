import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { Container, Heading, Breadcrumb } from "@/components/ui";
import { ContactForm } from "@/components/forms";

export const metadata: Metadata = generatePageMeta({
  title: "Contact Us — Get a Quote or Book a Silo Inspection",
  description:
    "Contact Kearney Material Handling for cement silo quotes, batching plant enquiries, spare parts, silo inspections, and technical support. Based in Edenderry, Co. Offaly, serving Ireland and the UK.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy py-10 md:py-14 lg:py-16">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Contact" },
            ]}
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_span]:text-slate-300 [&_span.text-slate-300]:text-slate-500"
          />
          <div className="mt-6 max-w-2xl">
            <Heading level={1} className="[&_h1]:text-white">
              Get in Touch
            </Heading>
            <p className="mt-4 text-base text-slate-300">
              Whether you need a quote, want to book a silo inspection, or
              have a technical question — our engineering team is here to help.
            </p>
          </div>
        </Container>
      </section>

      {/* Form + Details */}
      <Container>
        <div className="py-12 md:py-16 lg:flex lg:gap-16">
          {/* Contact form — left/main column */}
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-semibold text-navy mb-6">
              Send Us a Message
            </h2>
            <ContactForm />
          </div>

          {/* Company details — right sidebar */}
          <aside className="mt-12 lg:mt-0 lg:w-80 flex-shrink-0">
            <div className="lg:sticky lg:top-24 space-y-8">
              {/* Direct contact */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
                  Contact Details
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-amber flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-navy">Phone</p>
                      <a href="tel:+353469731461" className="text-sm text-slate-600 hover:text-amber-dark transition-colors">{"+353 (46) 973 1461"}</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-amber flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-navy">Email</p>
                      <a href="mailto:info@kearneymh.com" className="text-sm text-slate-600 hover:text-amber-dark transition-colors">{"info@kearneymh.com"}</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-amber flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-navy">Hours</p>
                      <p className="text-sm text-slate-600">{"Mon–Fri: 8:00AM – 4:00PM"}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
                  Visit Us
                </h3>
                <address className="not-italic text-sm text-slate-600 leading-relaxed">
                  <p className="font-medium text-navy">Kearney Material Handling</p>
                  <p>Ballykilleen</p>
                  <p>Edenderry, Co. Offaly</p>
                  <p>R45 HY30</p>
                  <p>Republic of Ireland</p>
                </address>
                {/* Map placeholder */}
                <div className="mt-4 bg-slate-100 rounded-lg aspect-[4/3] flex items-center justify-center text-slate-400 text-xs">
                  Map embed — to be added
                </div>
              </div>

              {/* Spare parts shortcut */}
              <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                <p className="text-sm font-semibold text-navy">
                  Looking for Spare Parts?
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Browse our range of silo valves, filters, monitoring
                  equipment, and aeration components.
                </p>
                
                <a  href="/spares"
                  className="mt-3 inline-flex items-center px-4 py-2 bg-navy text-white text-sm font-medium rounded-lg hover:bg-navy-light transition-colors duration-150"
                >
                  Browse Spare Parts
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}