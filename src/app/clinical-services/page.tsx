import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { IconTile } from "@/components/IconTile";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { clinicalServices, modalities } from "@/data/site";

export const metadata: Metadata = {
  title: "Clinical Services",
  description:
    "Integrative psychotherapy for complex trauma, relationships, EMDR, IFS, TF-CBT, advanced breathwork, intensives, couples therapy, and family therapy.",
};

export default function ClinicalServicesPage() {
  return (
    <>
      <PageHero
        cta="Become a Client"
        title="Clinical Services"
        text="Integrative psychotherapy for complex trauma, relationships, healing, and self-understanding."
      />
      <section className="bg-white px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Therapy Services"
            text="A compassionate, integrative approach for individuals, couples, and families navigating complex trauma, relational wounds, and patterns that need deeper understanding."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {clinicalServices.map((service, index) => (
              <ServiceCard
                index={index + 1}
                key={service}
                text="A focused area of clinical care within Gillian's integrative mind-body practice."
                title={service}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#fcf7ef] px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="An Integrative Mind-Body Approach" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {modalities.map((modality) => (
              <IconTile key={modality} label={modality} />
            ))}
          </div>
          <div className="mt-10">
            <Button href="/contact">Become a Client</Button>
          </div>
        </div>
      </section>
    </>
  );
}
