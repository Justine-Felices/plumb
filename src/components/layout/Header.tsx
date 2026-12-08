"use client";

import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { business, navLinks } from "@/data/business";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-border/80 bg-white/95 shadow-[0_8px_24px_rgba(16,42,67,0.08)] backdrop-blur"
          : "border-transparent bg-white"
      }`}
    >
      <div className="section-shell flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link href="/" className="group flex min-w-0 items-center gap-3">
          <Image
            src="/logo.png"
            alt={`${business.name} logo`}
            width={56}
            height={56}
            className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12 lg:h-14 lg:w-14"
            priority
          />
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold tracking-tight text-navy sm:text-base lg:text-lg">
              {business.name}
            </span>
            <span className="block text-xs font-medium text-blue transition group-hover:text-orange sm:text-sm">
              {business.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-soft text-navy"
                    : "text-muted hover:bg-soft hover:text-navy"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${business.phoneTel}`}
            className="animate-soft-pulse hidden items-center gap-2 rounded-md bg-orange px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d9781b] sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            24/7 Emergency Call
          </a>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-border p-2 text-navy transition hover:bg-soft lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`border-t border-border bg-white lg:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <nav className="section-shell flex flex-col gap-1 py-4" aria-label="Mobile">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-3 text-base font-medium ${
                  active ? "bg-soft text-navy" : "text-charcoal hover:bg-soft"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={`tel:${business.phoneTel}`}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-orange px-4 py-3 text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            24/7 Emergency Call
          </a>
        </nav>
      </div>
    </header>
  );
}
