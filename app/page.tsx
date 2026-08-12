import { ContactCta } from "@/components/contact-cta";
import { EngineeringEvidence } from "@/components/engineering-evidence";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { Hero } from "@/components/hero";
import { SelectedWork } from "@/components/selected-work";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ToolkitStrip } from "@/components/toolkit-strip";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      {/* `overflow-clip` contains the hero's ambient glow without creating a
          horizontal scrollbar. */}
      <main id="main" className="flex-1 overflow-clip">
        <Hero />
        <ToolkitStrip />
        <SelectedWork />
        <ExperienceTimeline />
        <EngineeringEvidence />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  );
}
import type { Metadata } from "next";
