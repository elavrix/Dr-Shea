import Image from "next/image";
import { Sparkles } from "lucide-react";
import { book, retailers } from "@/data/site";
import { Button } from "./Button";
import { SectionHeading } from "./SectionHeading";

export function BookFeature() {
  return (
    <section className="bg-beige px-5 py-20 md:px-8" id="preorder">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="relative mx-auto max-w-lg">
          <Image
            alt={`${book.title} book cover`}
            className="relative w-full drop-shadow-[0_34px_50px_rgba(22,21,20,0.22)]"
            height={2667}
            src="/assets/psyches-awakening-book.png"
            width={2097}
          />
        </div>
        <div>
          <SectionHeading
            eyebrow="The New Book"
            title={book.title}
            text={book.shortDescription}
          />
          <div className="mt-8 overflow-hidden rounded-card border border-charcoal/10 bg-ivory shadow-soft">
            <div className="grid gap-0 md:grid-cols-[0.16fr_1fr]">
              <div className="flex items-center justify-center bg-gold p-5 text-charcoal">
                <Sparkles aria-hidden="true" size={28} strokeWidth={2.2} />
              </div>
              <div className="p-6">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-goldDark">
                  Coming September 2026!
                </p>
                <p className="mt-4 leading-8 text-charcoal/70">
                  {book.placeholderDescription}
                </p>
                <div className="mt-5 inline-flex rounded-full border border-charcoal/10 bg-white px-4 py-2 text-sm font-semibold text-charcoal/65">
                  ISBN: {book.isbn}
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
  );
}
