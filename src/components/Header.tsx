"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { book, routes, site } from "@/data/site";
import { Button } from "./Button";

export function Header() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div className="bg-charcoal px-5 py-3 text-center text-sm text-white md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 sm:flex-row">
          <span>{site.announcement}</span>
          <Link
            className="font-bold text-gold underline-offset-4 hover:underline"
            href="/#preorder"
          >
            Pre-Order Now
          </Link>
        </div>
      </div>
      <header
        className={`sticky top-0 z-50 border-b px-5 backdrop-blur-xl transition-all duration-300 md:px-8 ${
          isScrolled
            ? "border-charcoal/5 bg-ivory/60 py-3 shadow-[0_16px_44px_rgba(22,21,20,0.08)]"
            : "border-charcoal/10 bg-ivory/92 py-4"
        }`}
      >
        <nav
          className={`mx-auto flex max-w-7xl origin-center transform-gpu items-center justify-between gap-6 transition-all duration-300 ease-out ${
            isScrolled ? "scale-[0.88] opacity-85" : "scale-100 opacity-100"
          }`}
        >
          <Link
            className="flex items-center gap-3 transition-all duration-300"
            href="/"
            aria-label={site.name}
          >
            <Image
              alt={`${site.name} logo`}
              className="h-10 w-auto object-contain"
              height={45}
              src="/assets/logo-black.png"
              width={160}
              priority
            />
            <span className="sr-only">{site.name}</span>
          </Link>
          <div className="hidden items-center gap-7 transition-all duration-300 lg:flex">
            {routes.map((route) => (
              <Link
                className="text-sm font-semibold text-charcoal/75 transition hover:text-charcoal"
                href={route.href}
                key={route.href}
              >
                {route.label}
              </Link>
            ))}
          </div>
          <div className="hidden items-center gap-3 lg:flex">
            <Button href="/#preorder">{book.eyebrow.includes("Coming") ? "Pre-Order Book" : "Order Book"}</Button>
            <Button href="/contact" variant="secondary">
              Work With Me
            </Button>
          </div>
          <button
            aria-expanded={open}
            aria-label="Toggle navigation"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-charcoal/15 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            <span className="h-0.5 w-5 bg-charcoal" />
            <span className="h-0.5 w-5 bg-charcoal" />
            <span className="h-0.5 w-5 bg-charcoal" />
          </button>
        </nav>
        {open ? (
          <div className="mx-auto mt-4 grid max-w-7xl gap-2 rounded-card border border-charcoal/10 bg-white p-4 shadow-soft lg:hidden">
            {routes.map((route) => (
              <Link
                className="rounded-card px-4 py-3 font-semibold text-charcoal hover:bg-beige"
                href={route.href}
                key={route.href}
                onClick={() => setOpen(false)}
              >
                {route.label}
              </Link>
            ))}
            <div className="grid gap-2 pt-2 sm:grid-cols-2">
              <Button href="/#preorder">Pre-Order Book</Button>
              <Button href="/contact" variant="secondary">
                Work With Me
              </Button>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
