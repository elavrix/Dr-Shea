import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, FileText, Mic2 } from "lucide-react";
import { BookFeature } from "@/components/BookFeature";
import { Button } from "@/components/Button";
import { FeaturedLogoMarquee } from "@/components/FeaturedLogoMarquee";
import { IconTile } from "@/components/IconTile";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { QuoteCard } from "@/components/QuoteCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import {
  bio,
  book,
  endorsements,
  featuredPublication,
  modalities,
  podcasts,
  profileDetails,
  publications,
  services,
} from "@/data/site";

export const metadata: Metadata = {
  title: "Author, Educator & Complex Trauma Psychotherapist",
  description:
    "Explore Psyche's Awakening, clinical services, trauma-informed workshops, complex trauma education, media, and publications from Dr. Gillian O'Shea Brown.",
};

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-ivory px-5 py-14 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-goldDark">
              {book.eyebrow}
            </p>
            <h1 className="max-w-4xl font-serif text-6xl leading-none text-charcoal md:text-8xl">
              {book.title}
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-charcoal/75">
              {book.shortDescription}
            </p>
            <p className="mt-6 font-semibold text-charcoal">{book.authorLine}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="#preorder">Pre-Order Now</Button>
              <Button href="/press-publications" variant="secondary">
                Explore Gillian&apos;s Work
              </Button>
            </div>
          </div>
          <div className="relative min-h-[560px]">
            <div className="absolute left-0 top-8 w-[64%] overflow-hidden rounded-card shadow-lift">
              <Image
                alt="Dr. Gillian O'Shea Brown portrait"
                className="aspect-[4/5] w-full object-cover object-top"
                height={970}
                priority
                src="/assets/author-gillian-oshea-brown.png"
                width={724}
              />
            </div>
            <div className="absolute -bottom-2 -right-3 w-[52%] drop-shadow-[0_34px_46px_rgba(22,21,20,0.24)]">
              <Image
                alt={`${book.title} book cover`}
                className="w-full"
                height={2667}
                priority
                src="/assets/psyches-awakening-book.png"
                width={2097}
              />
            </div>
            {/* <div className="absolute right-8 top-0 rounded-full bg-charcoal px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-gold">
              New Book
            </div> */}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          {endorsements.map((endorsement) => (
            <QuoteCard key={endorsement.source} {...endorsement} />
          ))}
        </div>
      </section>

      <BookFeature />

      <section className="bg-ivory px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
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
            <SectionHeading title="Meet Dr. Gillian O'Shea Brown" text={bio} />
            <p className="mt-5 rounded-card border border-charcoal/10 bg-white p-5 text-sm text-charcoal/65">
              TODO: Author bio and final headshot from client to be reviewed before
              launch.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {profileDetails.map((detail) => (
                <span
                  className="rounded-full border border-charcoal/10 bg-white px-4 py-2 text-sm font-semibold text-charcoal/75"
                  key={detail}
                >
                  {detail}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Therapy, Training & Trauma-Informed Education"
            text="Gillian's work spans private clinical practice, professional education, workplace training, and public writing."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.title} index={index + 1} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fcf7ef] px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            title="An Integrative Mind-Body Approach"
          />
          <div className="mx-auto mt-10 grid max-w-6xl gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {modalities.map((modality) => (
              <IconTile key={modality} label={modality} />
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#eee5d4] px-5 py-16 text-charcoal md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-serif text-4xl leading-tight md:text-5xl">
                Clinical Scholarship With a Human Center
              </h2>
            </div>
            <div className="flex flex-col gap-5 lg:items-end">
              <p className="max-w-2xl text-base leading-7 text-charcoal/70 lg:text-right">
                A selected view of Gillian&apos;s books, academic writing, and
                professional publications on complex trauma, EMDR, social work,
                resilience, and compassionate inquiry.
              </p>
              <Button href="/press-publications">
                View Press & Publications
              </Button>
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
            <article className="relative min-h-[34rem] overflow-hidden rounded-card border border-charcoal/10 bg-[#fcf7ef] p-6 shadow-soft">
              <div className="pointer-events-none absolute -right-16 top-0 h-48 w-56 bg-white/55 blur-3xl" />
              <div className="relative z-10 flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d9b34d] text-charcoal">
                  <BookOpen aria-hidden="true" size={20} strokeWidth={2.4} />
                </span>
                <p className="max-w-xs pt-0.5 text-[0.65rem] font-bold uppercase leading-5 tracking-[0.14em] text-goldDark">
                  {featuredPublication.publisher} - DOI: {featuredPublication.doi}
                </p>
              </div>
              <div className="relative z-10 mx-auto mt-6 w-[80%] max-w-[22rem]">
                <Image
                  alt="Psyche's Awakening book cover"
                  className="drop-shadow-[0_28px_42px_rgba(22,21,20,0.18)]"
                  height={2667}
                  src="/assets/psyches-awakening-book.png"
                  width={2097}
                />
              </div>
              <h3 className="relative z-20 -mt-7 max-w-2xl font-serif text-[26px] leading-[1.18] text-charcoal">
                {featuredPublication.title}
              </h3>
              <p className="relative z-20 mt-5 max-w-lg text-base leading-7 text-charcoal/68">
                {featuredPublication.details}
              </p>
              <div className="relative z-20 mt-8 flex flex-wrap gap-3">
                {[
                  "Complex trauma",
                  "Clinical social work",
                  "Mind-body healing",
                ].map((topic) => (
                  <span
                    className="rounded-full border border-charcoal/10 bg-white px-4 py-2 text-sm font-semibold text-charcoal/70 shadow-[0_8px_22px_rgba(22,21,20,0.05)]"
                    key={topic}
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </article>

            <div className="grid gap-5 md:grid-cols-2">
              {publications.slice(0, 5).map((publication, index) => (
                <article
                  className={`group grid gap-4 rounded-card border border-charcoal/10 bg-ivory p-4 shadow-soft transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-lift sm:grid-cols-[auto_1fr_auto] sm:items-center ${
                    index === 0 ? "md:col-span-2" : ""
                  }`}
                  key={publication}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d9b34d] text-charcoal">
                    <FileText aria-hidden="true" size={19} strokeWidth={2.4} />
                  </span>
                  <div>
                    <p className="mb-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-goldDark">
                      Selected Research {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-serif text-xl leading-snug text-charcoal md:text-2xl">
                      {publication}
                    </h3>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-goldDark transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    size={22}
                  />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FeaturedLogoMarquee />

      <section className="bg-ivory px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              title="Podcast Conversations"
              text="Long-form conversations on trauma, attachment, EMDR, parts work, relationships, and the inner life of healing."
            />
            <Button href="/press-publications#podcasts" variant="secondary">
              View Podcasts
            </Button>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-[1.08fr_1.4fr]">
            <article className="group flex min-h-[34rem] flex-col justify-between rounded-card border border-charcoal/10 bg-beige p-8 shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-lift">
              <div>
                <div className="mb-8 flex items-center justify-between gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#d9b34d] text-charcoal">
                    <Mic2 aria-hidden="true" size={26} strokeWidth={2.4} />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-goldDark">
                    Featured
                  </span>
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-goldDark">
                  Podcast Conversation
                </p>
                <h3 className="mt-5 max-w-xl font-serif text-5xl leading-tight text-charcoal">
                  {podcasts[0]}
                </h3>
                <p className="mt-6 max-w-lg text-lg leading-8 text-charcoal/70">
                  A spacious entry point into Gillian&apos;s clinical voice,
                  bringing complex trauma, parts work, and emotional repair into
                  a thoughtful public conversation.
                </p>
              </div>
              <div className="mt-10 flex items-center justify-between border-t border-charcoal/10 pt-6">
                <span className="text-sm font-bold text-charcoal/55">
                  01 / {String(podcasts.length).padStart(2, "0")}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="text-goldDark transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  size={24}
                />
              </div>
            </article>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {podcasts.slice(1).map((podcast, index) => (
                <article
                  className="group flex min-h-64 flex-col justify-between rounded-card border border-charcoal/10 bg-[#eee5d4] p-6 transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-soft"
                  key={podcast}
                >
                  <div>
                    <div className="mb-7 flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d9b34d] text-charcoal">
                        <Mic2 aria-hidden="true" size={20} strokeWidth={2.4} />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-goldDark">
                        Podcast
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl leading-tight text-charcoal">
                      {podcast}
                    </h3>
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-charcoal/10 pt-5">
                    <span className="text-sm font-bold text-charcoal/50">
                      {String(index + 2).padStart(2, "0")}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="text-goldDark transition group-hover:translate-x-1 group-hover:-translate-y-1"
                      size={20}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <NewsletterSignup />

      <section className="bg-ivory px-5 py-20 text-center md:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-serif text-5xl leading-tight text-charcoal">
            Start a Conversation
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-charcoal/70">
            For therapy inquiries, media requests, course questions, or workshop
            opportunities, connect with Dr. Gillian O&apos;Shea Brown&apos;s team.
          </p>
          <div className="mt-8">
            <Button href="/contact">Contact</Button>
          </div>
        </div>
      </section>
    </>
  );
}
