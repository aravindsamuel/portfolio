"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { known } from "@/content/fact";
import { profile } from "@/content/profile";
import { navItems, sectionHref } from "@/lib/nav";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/button";
import { Wordmark } from "@/components/ui/wordmark";
import { ResumeIcon } from "@/components/ui/icons";

const resume = known(profile.resume);
const email = known(profile.email);

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onProjects = pathname === "/projects";
  const headerRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Background, blur and hairline appear after 8px of scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track the section currently in view for aria-current and the underline.
  useEffect(() => {
    if (onProjects) return;
    const sections = navItems
      .filter((item) => !item.page)
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    // Clear when scrolled back to the hero.
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [onProjects]);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Mobile menu: lock scroll, make the page behind inert, trap focus, close on Esc.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const behind = Array.from(document.querySelectorAll<HTMLElement>("main, footer"));
    root.style.overflow = "hidden";
    behind.forEach((el) => (el.inert = true));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      // Focus cycles through the header bar and the menu sheet only.
      const selector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
      const visible = [headerRef.current, sheetRef.current]
        .flatMap((root) => (root ? Array.from(root.querySelectorAll<HTMLElement>(selector)) : []))
        .filter((el) => el.offsetParent !== null || el.getClientRects().length > 0);
      const first = visible[0];
      const last = visible[visible.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onResize = () => mq.matches && close(false);

    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      root.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open, close]);

  const solid = scrolled || open;

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "sticky top-[env(safe-area-inset-top,0px)] z-50 border-b transition-[background-color,border-color] duration-200",
          solid
            ? "border-line bg-ink-0/[0.82] backdrop-blur-md supports-[not(backdrop-filter:blur(0))]:bg-ink-0"
            : "border-transparent bg-transparent",
        )}
      >
        <nav
          aria-label="Primary"
          className="container-page flex h-16 items-center justify-between gap-6"
        >
          <Wordmark onClick={() => open && close(false)} />

          <ul className="hidden items-center gap-1 md:flex lg:gap-3">
            {navItems.map((item) => {
              const isPage = item.page && onProjects;
              const isActive = isPage || (!onProjects && active === item.id);
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    data-sound="click"
                    aria-current={isPage ? "page" : isActive ? "location" : undefined}
                    className={cn(
                      "relative inline-flex min-h-11 items-center px-3 text-sm transition-colors duration-200",
                      isActive ? "text-fg" : "text-fg-2 hover:text-fg",
                    )}
                  >
                    {isActive ? (
                      // Slides from link to link as the active section changes.
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden="true"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-x-0.5 inset-y-1.5 rounded-full border border-violet-hi/25 bg-violet/15"
                      />
                    ) : null}
                    <span className="relative">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            {resume ? (
              <a
                href={resume.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-h-11 items-center gap-1.5 text-sm text-fg-2 transition-colors hover:text-fg lg:inline-flex"
              >
                <ResumeIcon className="size-4" />
                Resume <span aria-hidden="true">↗</span>
                <span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
            ) : null}
            <ButtonLink
              href={sectionHref("contact")}
              size="sm"
              className="rounded-full"
              data-sound="click"
            >
              Let&apos;s talk
            </ButtonLink>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => (open ? close() : setOpen(true))}
              className="inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-line-2 px-4 text-[0.8125rem] text-fg transition-colors hover:border-fg-2 md:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </nav>
      </header>

      {/* Outside the header: its backdrop-filter would otherwise contain this fixed sheet. */}
      <div
        ref={sheetRef}
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[calc(4rem+env(safe-area-inset-top,0px))] bottom-0 z-40 overflow-y-auto border-t border-line bg-ink-1 md:hidden"
      >
        <div className="container-page flex min-h-full flex-col justify-between gap-12 pt-4 pb-[max(2rem,env(safe-area-inset-bottom,0px))]">
          <ul className="grid">
            {navItems.map((item, i) => (
              <li
                key={item.id}
                className="motion-safe:animate-rise"
                style={{ animationDelay: `${i * 40}ms`, animationDuration: "400ms" }}
              >
                <Link
                  href={item.href}
                  data-sound="click"
                  onClick={() => close(false)}
                  aria-current={
                    item.page && onProjects
                      ? "page"
                      : !onProjects && active === item.id
                        ? "location"
                        : undefined
                  }
                  className={cn(
                    "flex min-h-16 items-center border-b border-line text-[2rem] font-semibold tracking-[-0.035em]",
                    (item.page ? onProjects : !onProjects && active === item.id)
                      ? "text-violet-hi"
                      : "text-fg",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {resume ? (
              <li>
                <a
                  href={resume.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center gap-2 text-xl text-fg-2"
                >
                  <ResumeIcon className="size-5" />
                  Resume <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (PDF, opens in a new tab)</span>
                </a>
              </li>
            ) : null}
          </ul>

          <div className="grid gap-3">
            {email ? (
              <>
                <p className="text-label text-fg-3">Email</p>
                <p className="text-data break-all text-fg">{email}</p>
              </>
            ) : null}
            <ul className="flex flex-wrap gap-x-5">
              {profile.social.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-sm text-fg-2 hover:text-fg"
                  >
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
