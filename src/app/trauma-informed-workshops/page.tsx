import Image from "next/image";
import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { IconTile } from "@/components/IconTile";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { workshopTopics } from "@/data/site";

export const metadata: Metadata = {
  title: "Trauma-Informed Workshops",
  description:
    "Workplace workshops on creativity, connection, productivity, psychological safety, compassionate inquiry, active listening, nonviolent communication, and wellness rituals.",
};

export default function TraumaInformedWorkshopsPage() {
  return (
    <>
      <PageHero
        cta="Inquire About a Workshop"
        title="Trauma-Informed Workshops"
        text="Creating safer, more connected, and more compassionate workplaces through trauma-informed education."
      />
      <section className="bg-beige px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="overflow-hidden rounded-card shadow-lift">
            <Image
              alt="Dr. Gillian O'Shea Brown portrait"
              className="aspect-[4/5] w-full object-cover object-top"
              height={970}
              src="/assets/author-gillian-oshea-brown.png"
              width={724}
            />
          </div>
          <div>
            <SectionHeading
              title="Workplace Education With Clinical Depth"
              text="These workshops help teams understand how trauma-informed principles support communication, creativity, psychological safety, and sustainable productivity."
            />
            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {workshopTopics.map((topic) => (
                <IconTile key={topic} label={topic} />
              ))}
            </div>
            <div className="mt-10">
              <Button href="/contact">Inquire About a Workshop</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
