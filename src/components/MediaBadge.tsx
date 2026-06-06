export function MediaBadge({ label }: { label: string }) {
  return (
    <div className="flex min-h-20 items-center justify-center rounded-card border border-charcoal/10 bg-white px-5 text-center font-serif text-xl text-charcoal shadow-soft">
      {label}
    </div>
  );
}
