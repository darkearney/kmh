import type { Metadata } from "next";
import { generatePageMeta, getArticleSchema } from "@kmh/lib/metadata";
import { ResourceLayout } from "@/components/layout";
import { Button } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Cement Silo Dust Control: Regulations, Standards & Compliance",
  description:
    "What Irish and UK regulations require for cement silo dust management. Covers filtration standards, pressure relief, overfill protection, and how to assess your current setup.",
  path: "/resources/cement-silo-dust-control-regulations",
});

export default function DustControlRegulationsPage() {
  const articleSchema = getArticleSchema({
    title: "Cement Silo Dust Control: Regulations, Standards & Compliance",
    description:
      "What Irish and UK regulations require for cement silo dust management.",
    path: "/resources/cement-silo-dust-control-regulations",
    datePublished: "2026-05-08",
    dateModified: "2026-05-08",
    authorName: "Kearney Material Handling",
  });

  return (
    <ResourceLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Resources", href: "/resources" },
        { label: "Cement Silo Dust Control Regulations" },
      ]}
      title="Cement Silo Dust Control: Regulations, Standards & Compliance"
      description="What Irish and UK regulations actually require for cement silo dust management, what equipment a compliant installation should have, and how to assess whether your current setup meets the standard."
      date="2026-05-08"
      readTime="12 min read"
      author="Kearney Material Handling"
      topicTag="Safety & Compliance"
      relatedPosts={[
        {
          title: "The Anatomy of a High-Performance Bulk Storage Silo",
          href: "/resources/bulk-storage-silo-guide",
          topicTag: "Technical Guide",
        },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <p>
        Dust is one of those things that is easy to overlook — until it
        becomes a problem. On a busy batching plant or quarry, a cement silo
        that fills regularly generates a significant amount of airborne
        particulate. If your filtration and pressure management systems are
        not up to standard, you will have dust escaping at the vent,
        potential overfill events, and a site that is not compliant with
        Irish and UK health, safety, and environmental regulations.
      </p>

      <h2>Why Cement Dust Is a Regulatory Concern</h2>
      <p>
        Cement is classified as a hazardous substance. It contains
        crystalline silica — a fine respirable particle that, when inhaled
        over time, can cause serious lung conditions including silicosis,
        lung cancer, and COPD. These are not theoretical risks. They are
        well-documented occupational health conditions with clear regulatory
        frameworks around prevention.
      </p>
      <p>
        Both the Health and Safety Authority (HSA) in Ireland and the Health
        and Safety Executive (HSE) in the UK set workplace exposure limits
        for respirable crystalline silica. Site operators have a legal duty
        to control dust exposure — and that starts with the equipment on the
        silo.
      </p>

      <h2>Filtration: The First Line of Defence</h2>
      <p>
        Every pneumatically filled cement silo displaces air during filling.
        That displaced air is laden with fine cement dust. A bin vent filter
        sits on top of the silo and captures the dust before the air is
        vented to atmosphere. Without a functioning filter, every fill event
        releases a visible dust plume.
      </p>
      <p>
        The filter needs to be correctly sized for the fill rate. A filter
        that is too small for the pneumatic delivery rate cannot process the
        displaced air fast enough, leading to back-pressure build-up inside
        the silo — which is where pressure relief becomes critical.
      </p>
      <p>
        Modern bin vent filters use reverse-jet pulse cleaning to
        automatically clear the filter elements during operation. This keeps
        the filter functioning between manual maintenance intervals. However,
        the filter elements still degrade over time and need periodic
        replacement — typically every two to four years depending on fill
        frequency.
      </p>

      <h2>Pressure Relief: The Safety Backup</h2>
      <p>
        Even with a correctly sized filter, a pressure relief device provides
        an essential safety backup. If a blockage occurs in the filtration
        system, or if a tanker delivers faster than expected, a pressure
        relief valve allows the silo to vent safely rather than building
        internal pressure to a dangerous level.
      </p>
      <p>
        Pressure relief systems also protect the structural integrity of the
        silo. Silos are designed to carry loads within defined limits —
        excessive internal pressure can cause structural damage, roof
        buckling, or in extreme cases, failure.
      </p>

      <h2>Overfill Protection</h2>
      <p>
        An overfill event — where cement is pushed out of the top of the
        silo because the level has exceeded the safe maximum — creates a
        significant dust release and can cause structural loading beyond
        design limits. Overfill protection typically consists of high-level
        sensors that trigger an alarm and shut off filling before the
        problem develops.
      </p>
      <p>
        The high-level indicator should be connected to the loading control
        panel so that the tanker driver receives a clear signal to stop
        filling. In modern installations, the interlock is automatic — the
        fill valve closes when the high level is reached, regardless of
        operator action.
      </p>

      <h2>What a Compliant Installation Looks Like</h2>
      <p>
        For a new cement silo, the time to address dust control is at the
        specification stage — not after installation. A compliant silo
        installation should include a bin vent filter sized for the maximum
        fill rate, a combined pressure/vacuum relief valve sized for the
        silo volume, a high-level indicator connected to the loading control
        system, a loading control panel with visual and audible driver
        communication, and documented inspection and maintenance records
        for all safety-critical components.
      </p>
      <p>
        All cement silos manufactured by Kearney Material Handling include
        integrated filtration, pressure relief, level indicators, and
        overfill protection as standard. These are designed to the silo's
        specified fill rate and capacity, not selected from a generic list.
      </p>

      <h2>Assessing an Existing Installation</h2>
      <p>
        If you are operating an older silo, or one that was installed
        without current standards in mind, it is worth reviewing the dust
        control arrangement. Check whether the filter is correctly sized for
        your current fill rate and frequency, whether the pressure relief
        valve operates freely and has been inspected within the last 12
        months, whether a high-level indicator is fitted and connected to
        the loading system, and whether there is a documented maintenance
        schedule for all silo protection equipment.
      </p>
      <p>
        If any of these elements are missing or have not been inspected
        recently, that is worth addressing — both for compliance and for
        the safety of anyone working near the silo.
      </p>

      {/* CTA within article */}
      <div className="not-prose mt-8 mb-8 bg-slate-50 rounded-lg border border-slate-200 p-6">
        <p className="text-base font-semibold text-navy">
          Need help assessing your silo dust control?
        </p>
        <p className="mt-2 text-sm text-slate-600">
          Our engineering team can carry out a silo audit and recommend
          practical improvements to bring your installation in line with
          current standards.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="accent" size="md" as="a" href="/contact">
            Book a Silo Audit
          </Button>
          <Button variant="secondary" size="md" as="a" href="/silo-protection">
            Silo Protection Systems
          </Button>
        </div>
      </div>
    </ResourceLayout>
  );
}