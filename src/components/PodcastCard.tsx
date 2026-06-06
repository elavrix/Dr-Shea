import { Mic2 } from "lucide-react";

export function PodcastCard({ title }: { title: string }) {
  return (
    <article className="rounded-card border border-charcoal/10 bg-beige p-6 transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-soft">
      <div className="mb-5 flex items-center justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d9b34d] text-charcoal">
          <Mic2 aria-hidden="true" size={21} strokeWidth={2.4} />
        </span>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-goldDark">
          Podcast
        </p>
      </div>
      <h3 className="font-serif text-2xl leading-tight text-charcoal">{title}</h3>
    </article>
  );
}
