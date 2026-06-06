import Link from "next/link";
import { createElement } from "react";
import { getContentIcon } from "./IconTile";

type ServiceCardProps = {
  title: string;
  text: string;
  href?: string;
  index?: number;
};

export function ServiceCard({ title, text, href, index }: ServiceCardProps) {
  const content = (
    <article className="group h-full rounded-card border border-charcoal/10 bg-white p-7 shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-lift">
      <div className="mb-7 flex items-center justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d9b34d] text-charcoal shadow-[0_10px_24px_rgb(22_21_20_/_0.08)] transition group-hover:scale-105">
          {createElement(getContentIcon(title), {
            "aria-hidden": true,
            size: 23,
            strokeWidth: 2.4,
          })}
        </span>
        {index ? (
          <span className="text-sm font-bold text-goldDark">
            {String(index).padStart(2, "0")}
          </span>
        ) : null}
      </div>
      <h3 className="font-serif text-2xl leading-tight text-charcoal">{title}</h3>
      <p className="mt-4 leading-7 text-charcoal/70">{text}</p>
      {href ? (
        <p className="mt-7 text-sm font-bold text-charcoal underline decoration-gold decoration-2 underline-offset-4">
          Learn more
        </p>
      ) : null}
    </article>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}
