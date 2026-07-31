"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandWordmark } from "@/components/common/brand-wordmark";
import { useTheme } from "@/components/providers/theme-provider";
import { navigationItems } from "@/content/site-content";
import { cn } from "@/lib/utils";

export function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isHomeRoute = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      if (!isHomeRoute) {
        setIsScrolled(window.scrollY > 20);
        return;
      }
      const hero = document.getElementById("home");
      setIsScrolled(window.scrollY > Math.max((hero?.offsetHeight ?? 160) - 140, 20));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHomeRoute]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const resolveHref = (href: string) =>
    href.startsWith("#") && !isHomeRoute ? `/${href}` : href;
  const isRouteLink = (href: string) => href.startsWith("/") && href !== "/";
  const logoHref = isHomeRoute ? "#home" : "/#home";
  const onPhoto = !isScrolled && isHomeRoute;

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        isMobileMenuOpen
          ? theme === "night"
            ? "border-white/10 bg-[rgb(var(--background))] text-foreground"
            : "border-black/10 bg-white text-midnightNavy"
          : onPhoto
          ? "border-white/15 bg-black/35 text-white"
          : theme === "night"
            ? "border-white/10 bg-[rgb(var(--background))] text-foreground"
            : "border-black/10 bg-white text-midnightNavy",
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-[4.5rem] items-center justify-between md:h-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
          >
            <Link
              href={logoHref}
              aria-label="SlunShine home"
              className="block transition-opacity hover:opacity-70"
            >
              <BrandWordmark />
            </Link>
          </motion.div>

          <div className="hidden items-center gap-8 md:flex">
            {navigationItems.map((link) => (
              <Link
                key={link.href}
                href={resolveHref(link.href)}
                className="relative inline-flex items-center gap-1 font-inter text-sm after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilacHalo"
              >
                {link.label}
                {isRouteLink(link.href) && (
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="inline-flex h-11 w-11 items-center justify-center border border-current/25 transition-colors hover:bg-current/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilacHalo"
              aria-label={`Switch to ${theme === "night" ? "day" : "night"} theme`}
            >
              {theme === "night" ? (
                <Sun className="h-5 w-5" aria-hidden />
              ) : (
                <Moon className="h-5 w-5" aria-hidden />
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-11 w-11 items-center justify-center border border-current/25 transition-colors hover:bg-current/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilacHalo md:hidden"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden />
              ) : (
                <Menu className="h-5 w-5" aria-hidden />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ y: -8 }}
              animate={{ y: 0 }}
              exit={{ y: -8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              id="mobile-navigation"
              className={cn(
                "fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto md:hidden",
                theme === "night"
                  ? "bg-[rgb(var(--background))] text-foreground"
                  : "bg-white text-midnightNavy",
              )}
            >
              <div className="mx-auto flex min-h-full max-w-6xl flex-col px-4 py-7">
                <p className="text-xs tracking-[0.16em] text-foreground/55">
                  NAVIGATION
                </p>
                <div className="mt-5 border-t border-foreground/20">
                  {navigationItems.map((link, index) => (
                    <Link
                      key={link.href}
                      href={resolveHref(link.href)}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="group grid min-h-16 grid-cols-[2rem_1fr_auto] items-center gap-3 border-b border-foreground/20 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilacHalo"
                    >
                      <span className="text-xs text-foreground/45">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-cormorant text-3xl font-light leading-none">
                        {link.label}
                      </span>
                      {isRouteLink(link.href) && (
                        <ArrowUpRight
                          className="h-4 w-4 text-foreground/55 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
