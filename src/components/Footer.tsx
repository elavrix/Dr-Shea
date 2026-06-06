import Image from "next/image";
import Link from "next/link";
import { retailers, routes, site } from "@/data/site";

const professional = [
  { label: "Clinical Services", href: "/clinical-services" },
  { label: "Complex Trauma Course", href: "/complex-trauma-course" },
  { label: "Trauma-Informed Workshops", href: "/trauma-informed-workshops" },
  { label: "Publications", href: "/press-publications" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-gold">
        {title}
      </h2>
      <ul className="grid gap-3">
        {links.map((link) => (
          <li key={`${title}-${link.label}`}>
            <Link
              className="text-sm text-white/70 transition hover:text-white"
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-charcoal px-5 py-14 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <Image
              alt={`${site.name} logo`}
              className="h-16 w-auto object-contain brightness-0 invert"
              height={72}
              src="/assets/logo-white.png"
              width={220}
            />
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/70">
              Author, educator, psychotherapist, and thought leader in complex
              trauma, self-discovery, and integrative healing.
            </p>
          </div>
          <FooterColumn title="Explore" links={routes} />
          <FooterColumn
            title="Book"
            links={[
              { label: "Psyche's Awakening", href: "/#preorder" },
              ...retailers,
            ]}
          />
          <FooterColumn title="Professional" links={professional} />
          <FooterColumn
            title="Social"
            links={[...site.socials, { label: "Contact", href: "/contact" }]}
          />
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-white/55">
          © 2026 Dr. Gillian O&apos;Shea Brown. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
