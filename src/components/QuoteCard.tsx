type QuoteCardProps = {
  quote: string;
  source: string;
};

export function QuoteCard({ quote, source }: QuoteCardProps) {
  return (
    <figure className="rounded-card border border-charcoal/10 bg-white p-7 shadow-soft md:p-9">
      <blockquote className="font-serif text-2xl leading-snug text-charcoal">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 text-sm font-bold uppercase tracking-[0.14em] text-goldDark">
        {source}
      </figcaption>
    </figure>
  );
}
