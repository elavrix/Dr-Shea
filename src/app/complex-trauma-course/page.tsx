import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { IconTile } from "@/components/IconTile";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { courseModules } from "@/data/site";

export const metadata: Metadata = {
  title: "Complex Trauma Course",
  description:
    "A clinician-focused course based on Healing Complex Posttraumatic Stress Disorder and originally transformed into a course at NYU.",
};

export default function ComplexTraumaCoursePage() {
  return (
    <>
      <PageHero
        cta="Ask About the Course"
        title="Complex Trauma Course"
        text="A thoughtful, clinically grounded course based on Dr. Gillian O'Shea Brown's work on complex trauma and healing."
      />
      <section className="bg-white px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Grounded In Clinical Practice And Teaching"
            text="This course is based on her 2021 book Healing Complex Posttraumatic Stress Disorder: A Clinician's Guide and was originally transformed into a course at NYU."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {courseModules.map((module) => (
              <IconTile key={module} label={module} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/contact">Ask About the Course</Button>
          </div>
        </div>
      </section>
    </>
  );
}
