"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { company, primaryNav } from "@/data/company";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const closeMenu = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      // Keep keyboard focus inside the open menu.
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const media = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    media.addEventListener("change", onBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      media.removeEventListener("change", onBreakpoint);
    };
  }, [open, closeMenu]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className={`tb-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container-x">
          <div className="tb-header-bar">
            <Logo tone="dark" />

            <nav
              aria-label="Primary"
              className="hidden items-center gap-7 lg:flex xl:gap-9"
            >
              {primaryNav.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="tb-nav-link"
                  aria-current={isActive(link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/contact"
                className="btn btn-primary hidden !min-h-[2.85rem] !px-5 text-[0.83rem] sm:inline-flex"
              >
                Get Started
                <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
              </Link>

              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-paper transition-colors hover:bg-white/10 lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        className={`mobile-menu dark lg:hidden ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <button
          type="button"
          tabIndex={open ? 0 : -1}
          aria-label="Close menu"
          onClick={closeMenu}
          className="absolute inset-0 h-full w-full cursor-default bg-ink/70 backdrop-blur-sm"
        />
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="mobile-menu-panel dark-surface absolute inset-x-0 top-0 max-h-[100svh] overflow-y-auto rounded-b-[2rem] border-b border-white/10 px-6 pb-9 pt-20 shadow-2xl sm:px-10"
        >
          <button
            ref={closeRef}
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={closeMenu}
            aria-label="Close menu"
            className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full border border-white/15 text-paper transition-colors hover:bg-white/10 sm:right-10"
          >
            <X className="h-5 w-5" />
          </button>

          <nav aria-label="Mobile" className="flex flex-col">
            {primaryNav.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="mobile-menu-link"
                aria-current={isActive(link.href) ? "page" : undefined}
              >
                {link.label}
                <small>0{index + 1}</small>
              </Link>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-paper/50">
                Start a conversation
              </p>
              <a
                href={`mailto:${company.email}`}
                tabIndex={open ? 0 : -1}
                className="mt-1 inline-block text-sm font-semibold text-paper underline decoration-ember/70 underline-offset-4"
              >
                {company.email}
              </a>
            </div>
            <Link
              href="/contact"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="btn btn-primary"
            >
              Get Started
              <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
