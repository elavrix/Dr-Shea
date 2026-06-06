import { BookOpen } from "lucide-react";

type PublicationCardProps = {
  title: string;
  meta?: string;
  text?: string;
};

export function PublicationCard({ title, meta, text }: PublicationCardProps) {
  return (
    <article className="rounded-card border border-charcoal/10 bg-white p-6 shadow-soft">
      <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#d9b34d] text-charcoal">
        <BookOpen aria-hidden="true" size={21} strokeWidth={2.4} />
      </span>
      {meta ? (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-goldDark">
          {meta}
        </p>
      ) : null}
      <h3 className="font-serif text-2xl leading-tight text-charcoal">{title}</h3>
      {text ? <p className="mt-4 leading-7 text-charcoal/70">{text}</p> : null}
    </article>
  );
}
