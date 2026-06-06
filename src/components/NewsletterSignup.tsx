export function NewsletterSignup() {
  return (
    <section className="bg-charcoal px-5 py-20 text-white md:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gold">
            Notes from Gillian
          </p>
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            Insights for Healing, Self-Discovery & Emotional Growth
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/72">
            Receive thoughtful reflections on trauma, psychology, mythology,
            relationships, and the inner journey.
          </p>
        </div>
        <form className="rounded-card bg-white p-3 shadow-lift sm:flex">
          {/* TODO: Connect newsletter form to email marketing platform. */}
          <label className="sr-only" htmlFor="newsletter-email">
            Email address
          </label>
          <input
            className="min-h-14 w-full rounded-full px-5 text-charcoal outline-none placeholder:text-charcoal/45"
            id="newsletter-email"
            name="email"
            type="email"
            placeholder="Email address"
          />
          <button
            className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-charcoal shadow-soft transition duration-200 hover:-translate-y-0.5 hover:bg-goldDark sm:mt-0 sm:w-auto"
            type="submit"
          >
            Join the List
          </button>
        </form>
      </div>
    </section>
  );
}
