import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Dr. Gillian O'Shea Brown for therapy inquiries, media requests, course questions, workshop opportunities, and general questions.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Start a Conversation"
        text="For therapy inquiries, course questions, media requests, workshop opportunities, and general questions, please use the form."
      />
      <section className="bg-beige px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.55fr]">
          <ContactForm />
          <aside className="rounded-card bg-charcoal p-8 text-white shadow-lift">
            <h2 className="font-serif text-4xl leading-tight">Inquiries</h2>
            <p className="mt-5 leading-8 text-white/72">
              For therapy inquiries, course questions, media requests, workshop
              opportunities, and general questions, please use the form.
            </p>
            <div className="mt-10">
              <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gold">
                Social
              </h3>
              <div className="flex flex-wrap gap-3">
                {site.socials.map((social) => (
                  <a
                    className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:border-gold hover:text-white"
                    href={social.href}
                    key={social.label}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
