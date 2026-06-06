import { Button } from "./Button";

type PageHeroProps = {
  title: string;
  text: string;
  cta?: string;
  href?: string;
};

export function PageHero({ title, text, cta, href = "/contact" }: PageHeroProps) {
  return (
    <section className="bg-ivory px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-goldDark">
          Dr. Gillian O&apos;Shea Brown
        </p>
        <h1 className="font-serif text-5xl leading-none text-charcoal md:text-7xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-charcoal/72 md:text-xl">
          {text}
        </p>
        {cta ? (
          <div className="mt-9">
            <Button href={href}>{cta}</Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
