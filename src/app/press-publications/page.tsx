import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  Mic2,
  Newspaper,
  Sparkles,
  Star,
} from "lucide-react";
import { Button } from "@/components/Button";
import { retailers } from "@/data/site";

export const metadata: Metadata = {
  title: "Press & Publications",
  description:
    "A redesigned archive of books, media features, professional presentations, podcast conversations, and academic publications from Dr. Gillian O'Shea Brown.",
};

const pressStats = [
  { value: "17+", label: "Media Features" },
  { value: "10+", label: "Podcast Conversations" },
  { value: "7", label: "Academic Publications" },
  { value: "2026", label: "New Book Launch" },
];

const featuredOutlets = [
  "Vogue",
  "Forbes",
  "Inc.",
  "SELF",
  "HuffPost",
  "Marie Claire",
  "Wondermind",
  "NYU",
];

const mediaFeatures = [
  {
    outlet: "Vogue India",
    title: "Reparenting the Inner Child",
    theme: "Self-discovery, emotional repair, and inner child work",
    href: "https://www.vogue.in/content/5-tips-on-reparenting-your-inner-child-so-your-outer-adult-can-heal-better",
  },
  {
    outlet: "SELF",
    title: "How to Reparent Your Inner Child",
    theme: "Practical psychology for adult healing",
    href: "https://www.self.com/story/how-to-reparent-your-inner-child",
  },
  {
    outlet: "Vogue",
    title: "EMDR and Healing",
    theme: "Trauma recovery through EMDR therapy",
    href: "https://www.vogue.com/article/how-emdr-helped-me-find-healing-in-a-most-daunting-year",
  },
  {
    outlet: "Forbes",
    title: "Mental Health at Work",
    theme: "Trauma-informed leadership and workplace conversations",
    href: "https://www.forbes.com/sites/gemmaallen/2023/10/10/mental-health-at-work-reimaging-how-and-where-we-talk-about-trauma/",
  },
  {
    outlet: "Wondermind",
    title: "Inner Child Work",
    theme: "Accessible language for emotional patterns and repair",
    href: "https://www.wondermind.com/article/inner-child-work/",
  },
  {
    outlet: "Vogue Italia",
    title: "Stress, Body, and Hair Loss",
    theme: "Mind-body connections in wellbeing coverage",
    href: "https://www.vogue.it/bellezza/article/caduta-capelli-donne-come-contrastarla",
  },
  {
    outlet: "Inc.",
    title: "Healthy Conflict",
    theme: "Communication skills and relational repair",
    href: "https://www.inc.com/bill-murphy-jr/7-simple-steps-to-win-every-argument.html",
  },
  {
    outlet: "HuffPost",
    title: "Trauma and Intimacy",
    theme: "Understanding behavior through a trauma-informed lens",
    href: "https://www.huffpost.com/entry/high-sex-drive-trauma_l_623b1bd5e4b0c727d486086e",
  },
  {
    outlet: "Inc.",
    title: "Emotionally Intelligent Arguments",
    theme: "Leadership, listening, and conflict regulation",
    href: "https://www.inc.com/bill-murphy-jr/why-emotionally-intelligent-leaders-use-9-secret-rules-of-winning-arguments.html",
  },
  {
    outlet: "Marie Claire Greece",
    title: "Effective Communication",
    theme: "Everyday communication through a therapeutic lens",
    href: "https://www.marieclaire.gr/art-lifestyle/body-mind/pente-apla-vimata-gia-na-echete-mia-apotelesmatiki-epikinonia/",
  },
  {
    outlet: "Vogue UK",
    title: "Female Hair Loss",
    theme: "Stress, identity, and the body",
    href: "https://www.vogue.co.uk/beauty/article/female-hair-loss",
  },
  {
    outlet: "Wondermind",
    title: "Better Resolutions",
    theme: "Mental health, habits, and emotional sustainability",
    href: "https://www.wondermind.com/article/bad-new-years-resolutions/",
  },
  {
    outlet: "EchoLive",
    title: "Irish Press Feature",
    theme: "Professional profile and therapeutic perspective",
    href: "https://www.echolive.ie/wow/arid-40369985.html",
  },
  {
    outlet: "NYU Social Work",
    title: "Faculty Profile",
    theme: "Academic role, teaching, and clinical background",
    href: "https://socialwork.nyu.edu/profiles/gillian-o-shea-brown.html",
  },
  {
    outlet: "Marie Claire Hungary",
    title: "Trauma, Therapy, and Compulsion",
    theme: "Clinical commentary for international readers",
    href: "https://marieclaire.hu/eletmod/2022/04/12/szexfuggoseg-trauma-terapia/",
  },
  {
    outlet: "The Candidly",
    title: "Abreaction Explained",
    theme: "Trauma responses and clinical language made clearer",
    href: "https://www.thecandidly.com/2019/what-is-an-abreaction",
  },
  {
    outlet: "Authority Magazine",
    title: "Joy During Turbulent Times",
    theme: "Resilience, meaning, and emotional wellbeing",
    href: "https://medium.com/authority-magazine/happiness-and-joy-during-turbulent-times-dr-gillian-oshea-brown-on-how-to-live-with-joie-de-vivre-992acd989570",
  },
];

const podcastFeatures = [
  {
    show: "Not Your Ordinary Parts",
    title: "Complex Trauma and Parts Work",
    href: "https://bowersoptimal.com/",
  },
  {
    show: "LoveLink Podcast",
    title: "Modern Relationships and Healing",
    href: "https://www.modernmind.co/lovelink-podcast",
  },
  {
    show: "Navigating New York",
    title: "Clinical Practice, Identity, and New York",
    href: "https://open.spotify.com/episode/3pa4ZiPGVwIWCiXx8OVQTd?si=0e4d5bdf082844ae",
  },
  {
    show: "The Soul Connection Duo",
    title: "Trauma, Attachment, and Inner Work",
    href: "https://open.spotify.com/episode/72nGneMIdu1BnOIbJk15tC?si=43b6e8b60d7b48c6",
  },
  {
    show: "The Optimal Life Podcast",
    title: "Healing, Growth, and Clinical Wisdom",
    href: "https://open.spotify.com/episode/3n5ol0CrSTuKleCysnRXv7",
  },
  {
    show: "Healing from Complex Trauma",
    title: "Attachment-Informed EMDR, Part 1",
    href: "https://open.spotify.com/episode/7HiFaAoWhQtCSy1l53UBuB?si=H-bFclNTRmOloCo9sFRUfg",
  },
  {
    show: "Healing from Complex Trauma",
    title: "Attachment-Informed EMDR, Part 2",
    href: "https://open.spotify.com/episode/1vF8ovXfgNOPlz7wmuarRN?si=4520cbab1b5c422b",
  },
  {
    show: "The Wall",
    title: "Trauma Specialist Episode",
    href: "https://podcasts.apple.com/au/podcast/the-wall-ep-11-trauma-specialist-gillian-oshea-brown/id1471072022?i=1000455144644",
  },
  {
    show: "Mind-Body Conversation",
    title: "Somatic Awareness and Trauma Recovery",
    href: "https://open.spotify.com/episode/4EMONJP9mBlRHMyJ9Hx4gg?si=2a4dad5466524503&nd=1",
  },
  {
    show: "Therapeutic Dialogues",
    title: "Complex Trauma in Clinical Practice",
    href: "https://open.spotify.com/episode/3TwBt5kipaIFa77pQCtt6d?si=d2ef7f9691e44179&nd=1",
  },
];

const publicationItems = [
  {
    title: "Healing Complex Posttraumatic Stress Disorder: A Clinician's Guide",
    meta: "Springer, 2021",
    detail: "DOI: 10.1007/978-3-030-61416-4 - Essential Clinical Social Work Series",
    href: "https://link.springer.com/book/10.1007/978-3-030-61416-4",
  },
  {
    title:
      "Internal Family Systems Informed Eye Movement Desensitization and Reprocessing",
    meta: "ResearchGate",
    detail:
      "An integrative technique for treatment of complex posttraumatic stress disorder",
    href: "https://www.researchgate.net/publication/348588728_Internal_Family_Systems_Informed_Eye_Movement_Desensitization_and_Reprocessing_An_Integrative_Technique_for_Treatment_of_Complex_Posttraumatic_Stress_Disorder",
  },
  {
    title: "The Impact of Anomie and Societal Splitting on the Self",
    meta: "ResearchGate",
    detail: "Suicide amongst members of the Travelling Community of Ireland",
    href: "https://www.researchgate.net/publication/344364486_The_Impact_of_Anomie_and_Societal_Splitting_on_the_Self_Suicide_among_Members_of_the_Travelling_Community_of_Ireland",
  },
  {
    title: "Young Adults and the YMCA Ground Floor Open Youth Space",
    meta: "ResearchGate",
    detail: "An exploration of the views of young adults aged 18+",
    href: "https://www.researchgate.net/publication/344602999_An_Exploration_of_the_Views_of_Young_Adults_aged_18_on_the_YMCA_'Ground_Floor_Open_Youth_Space'",
  },
  {
    title: "Suicide amongst Members of the Travelling Community",
    meta: "ResearchGate",
    detail: "Professional research on community, identity, and suicide risk",
    href: "https://www.researchgate.net/publication/344364588_Suicide_amongst_Members_of_the_Travelling_Community",
  },
  {
    title: "Teaching the Art of Compassionate Inquiry",
    meta: "Taylor & Francis",
    detail: "Involving survivors from 9/11 in social work education",
    href: "https://www.tandfonline.com/doi/full/10.1080/02615479.2024.2361730",
  },
  {
    title: "Reflections on Providing Virtual EMDR Therapy",
    meta: "Springer",
    detail: "Survival through adaptation in the wake of COVID-19",
    href: "https://link.springer.com/chapter/10.1007/978-3-030-61442-3_25",
  },
];

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      className="inline-flex items-center gap-2 text-sm font-bold text-charcoal underline decoration-gold decoration-2 underline-offset-4 transition hover:text-goldDark"
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      {children}
      <ArrowUpRight aria-hidden="true" size={16} />
    </a>
  );
}

function IconBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d9b34d] text-charcoal shadow-[0_12px_28px_rgb(22_21_20_/_0.12)]">
      {children}
    </span>
  );
}

export default function PressPublicationsPage() {
  return (
    <>
      <section className="bg-ivory px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-goldDark">
              Press, Podcasts & Publications
            </p>
            <h1 className="max-w-4xl font-serif text-6xl leading-none text-charcoal md:text-8xl">
              A Public Body of Work on Trauma, Healing & Meaning
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-charcoal/72 md:text-xl">
              Explore Dr. Gillian O&apos;Shea Brown&apos;s books, media
              commentary, podcast conversations, professional presentations, and
              academic publications.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="#selected-media">Explore Media</Button>
              <Button href="#publications" variant="secondary">
                View Publications
              </Button>
            </div>
          </div>
          <div className="rounded-card border border-charcoal/10 bg-white p-6 shadow-soft">
            <div className="grid grid-cols-2 gap-3">
              {pressStats.map((stat) => (
                <div className="rounded-card bg-beige p-5" key={stat.label}>
                  <p className="font-serif text-4xl leading-none text-charcoal">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-charcoal/60">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-12 md:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.18em] text-goldDark">
            Featured In & Referenced By
          </p>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-8">
            {featuredOutlets.map((outlet) => (
              <div
                className="flex min-h-20 items-center justify-center rounded-card border border-charcoal/10 bg-ivory px-4 text-center font-serif text-2xl text-charcoal shadow-soft"
                key={outlet}
              >
                {outlet}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-beige px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="relative mx-auto max-w-lg">
            <Image
              alt="Psyche's Awakening book cover"
              className="relative w-full drop-shadow-[0_34px_50px_rgba(22,21,20,0.22)]"
              height={2667}
              src="/assets/psyches-awakening-book.png"
              width={2097}
            />
          </div>
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-goldDark">
              Featured Book
            </p>
            <h2 className="font-serif text-5xl leading-tight text-charcoal md:text-6xl">
              Psyche&apos;s Awakening
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-charcoal/72">
              Ancient Greek mythology meets the best of today&apos;s
              psychological insights for a hero&apos;s journey you won&apos;t
              soon forget: your own.
            </p>
            <div className="mt-8 overflow-hidden rounded-card border border-charcoal/10 bg-ivory shadow-soft">
              <div className="grid md:grid-cols-[0.16fr_1fr]">
                <div className="flex items-center justify-center bg-gold p-5 text-charcoal">
                  <Sparkles aria-hidden="true" size={28} strokeWidth={2.2} />
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-goldDark">
                    Coming September 2026
                  </p>
                  <p className="mt-3 text-sm leading-7 text-charcoal/70">
                    Long description from HarperCollins page to be inserted here.
                  </p>
                  <div className="mt-5 inline-flex rounded-full border border-charcoal/10 bg-white px-4 py-2 text-sm font-semibold text-charcoal/65">
                    ISBN: 9780063473638
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {retailers.map((retailer) => (
                <Button href={retailer.href} key={retailer.label}>
                  {retailer.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory px-5 py-20 md:px-8" id="selected-media">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-goldDark">
                Selected Media & Professional Presentations
              </p>
              <h2 className="font-serif text-5xl leading-tight text-charcoal md:text-6xl">
                Expert Commentary Across Culture, Work, and Relationships
              </h2>
            </div>
            <p className="max-w-3xl text-lg leading-8 text-charcoal/72">
              A curated archive of features and professional visibility spanning
              trauma-informed workplace dialogue, EMDR, inner child work,
              communication, resilience, and the mind-body relationship.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {mediaFeatures.map((feature, index) => (
              <article
                className={`group rounded-card border border-charcoal/10 bg-white p-6 shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-lift ${
                  index === 0 ? "md:col-span-2 xl:col-span-1" : ""
                }`}
                key={`${feature.outlet}-${feature.title}`}
              >
                <div className="mb-8 flex items-start justify-between gap-5">
                  <IconBadge>
                    <Newspaper aria-hidden="true" size={22} strokeWidth={2.4} />
                  </IconBadge>
                  <p className="font-serif text-2xl leading-none text-charcoal">
                    {feature.outlet}
                  </p>
                </div>
                <h3 className="font-serif text-3xl leading-tight text-charcoal">
                  {feature.title}
                </h3>
                <p className="mt-4 min-h-16 leading-7 text-charcoal/70">
                  {feature.theme}
                </p>
                <div className="mt-8">
                  <ExternalLink href={feature.href}>Read feature</ExternalLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal px-5 py-20 text-white md:px-8" id="podcasts">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gold">
                Podcasts
              </p>
              <h2 className="font-serif text-5xl leading-tight md:text-6xl">
                Conversations With Clinical Warmth
              </h2>
            </div>
            <p className="max-w-3xl text-lg leading-8 text-white/70">
              Long-form conversations on complex trauma, attachment-informed
              EMDR, parts work, relationships, somatic healing, and professional
              growth.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {podcastFeatures.map((podcast, index) => (
              <article
                className="rounded-card border border-white/10 bg-white/[0.06] p-6 transition duration-200 hover:-translate-y-1 hover:bg-white/[0.1]"
                key={`${podcast.show}-${podcast.title}`}
              >
                <div className="mb-7 flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d9b34d] text-charcoal">
                    <Mic2 aria-hidden="true" size={22} strokeWidth={2.4} />
                  </span>
                  <span className="text-sm font-bold text-white/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                  {podcast.show}
                </p>
                <h3 className="mt-4 font-serif text-3xl leading-tight">
                  {podcast.title}
                </h3>
                <div className="mt-8">
                  <a
                    className="inline-flex items-center gap-2 text-sm font-bold text-white underline decoration-gold decoration-2 underline-offset-4 transition hover:text-gold"
                    href={podcast.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Listen
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 md:px-8" id="publications">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-goldDark">
                Publications
              </p>
              <h2 className="font-serif text-5xl leading-tight text-charcoal md:text-6xl">
                Books, Research & Professional Writing
              </h2>
            </div>
            <p className="max-w-3xl text-lg leading-8 text-charcoal/72">
              Academic and professional publications that support Gillian&apos;s
              broader public work as an author, educator, psychotherapist, and
              complex trauma specialist.
            </p>
          </div>
          <div className="mt-12 grid gap-5">
            {publicationItems.map((publication, index) => (
              <article
                className="grid gap-5 rounded-card border border-charcoal/10 bg-ivory p-6 shadow-soft transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-lift md:grid-cols-[auto_1fr_auto] md:items-center"
                key={publication.title}
              >
                <div className="flex items-center gap-4">
                  <IconBadge>
                    {index === 0 ? (
                      <BookOpen aria-hidden="true" size={22} strokeWidth={2.4} />
                    ) : (
                      <FileText aria-hidden="true" size={22} strokeWidth={2.4} />
                    )}
                  </IconBadge>
                  <span className="text-sm font-bold text-goldDark">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-goldDark">
                    {publication.meta}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl leading-tight text-charcoal">
                    {publication.title}
                  </h3>
                  <p className="mt-3 leading-7 text-charcoal/70">
                    {publication.detail}
                  </p>
                </div>
                <ExternalLink href={publication.href}>View</ExternalLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-beige px-5 py-20 text-center md:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto mb-7 flex justify-center">
            <IconBadge>
              <Star aria-hidden="true" size={22} strokeWidth={2.4} />
            </IconBadge>
          </div>
          <h2 className="font-serif text-5xl leading-tight text-charcoal">
            For Media, Interviews & Speaking Requests
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-charcoal/72">
            For press inquiries, podcast conversations, expert commentary,
            workshops, or professional presentations, connect with Gillian&apos;s
            team.
          </p>
          <div className="mt-8">
            <Button href="/contact">Start a Conversation</Button>
          </div>
        </div>
      </section>
    </>
  );
}
