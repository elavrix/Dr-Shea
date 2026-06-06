import Image from "next/image";

type LogoItem = {
  label: string;
  domain: string;
};

const logos: Record<string, LogoItem> = {
  Vogue: { label: "Vogue", domain: "vogue.com" },
  Forbes: { label: "Forbes", domain: "forbes.com" },
  HuffPost: { label: "HuffPost", domain: "huffpost.com" },
  "Marie Claire": { label: "Marie Claire", domain: "marieclaire.com" },
  "Inc.": { label: "Inc.", domain: "inc.com" },
  Wondermind: { label: "Wondermind", domain: "wondermind.com" },
  EchoLive: { label: "EchoLive", domain: "echolive.ie" },
  "NYU Social Work": { label: "NYU Social Work", domain: "socialwork.nyu.edu" },
  "The Candidly": { label: "The Candidly", domain: "thecandidly.com" },
  "Thrive Global": { label: "Thrive Global", domain: "thriveglobal.com" },
  "Authority Magazine": {
    label: "Authority Magazine",
    domain: "medium.com",
  },
  Medium: { label: "Medium", domain: "medium.com" },
};

const rows: LogoItem[][] = [
  ["Vogue", "Forbes", "HuffPost", "Marie Claire", "Inc.", "Wondermind"].map(
    (key) => logos[key],
  ),
  [
    "EchoLive",
    "NYU Social Work",
    "The Candidly",
    "Thrive Global",
    "Authority Magazine",
  ].map((key) => logos[key]),
  ["Medium", "Vogue", "Forbes", "Marie Claire", "Wondermind", "Inc."].map(
    (key) => logos[key],
  ),
];

function getLogoUrl(domain: string) {
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
}

function LogoBadge({ item }: { item: LogoItem }) {
  return (
    <div className="featured-logo-badge relative flex h-20 shrink-0 items-center justify-center px-6 md:h-24 md:px-8">
      <div className="flex items-center justify-center gap-4">
        <Image
          alt=""
          aria-hidden="true"
          className="h-8 w-8 object-contain grayscale md:h-10 md:w-10"
          height={40}
          loading="lazy"
          src={getLogoUrl(item.domain)}
          width={40}
        />
        <span className="whitespace-nowrap font-serif text-xl leading-none text-charcoal md:text-2xl">
          {item.label}
        </span>
      </div>
      <span
        aria-hidden="true"
        className="absolute right-0 top-1/2 h-10 w-px -translate-y-1/2 bg-charcoal/15 md:h-12"
      />
    </div>
  );
}

function MarqueeRow({
  items,
  reverse = false,
  slow = false,
}: {
  items: LogoItem[];
  reverse?: boolean;
  slow?: boolean;
}) {
  const repeated = [...items, ...items, ...items];

  return (
    <div className="featured-marquee group">
      <div
        className={`featured-marquee-track ${
          reverse ? "featured-marquee-reverse" : ""
        } ${slow ? "featured-marquee-slow" : ""}`}
      >
        {repeated.map((item, index) => (
          <LogoBadge key={`${item.label}-${index}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export function FeaturedLogoMarquee() {
  return (
    <section className="overflow-hidden bg-white px-5 py-20 md:px-8">
      <div className="mx-auto max-w-[75rem] text-center">
        <h2 className="font-serif text-5xl leading-tight text-charcoal md:text-6xl">
          Featured In & Referenced By
        </h2>
        <div className="mt-12 grid gap-5">
          <MarqueeRow items={rows[0]} />
          <MarqueeRow items={rows[1]} reverse slow />
          <MarqueeRow items={rows[2]} />
        </div>
      </div>
    </section>
  );
}
