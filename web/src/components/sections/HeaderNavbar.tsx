"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, CircleAlert, FileDown, LoaderCircle, Menu, X } from "lucide-react";
import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { getUiCopy } from "@/data/ui-copy";
import { EASE_EDITORIAL } from "@/lib/motion";

export function HeaderNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cvStatus, setCvStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { stop, start, scrollTo } = useSmoothScroll();
  const { locale, toggleLocale, mounted } = useAppPreferences();
  const copy = getUiCopy(locale).nav;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prev;
      start();
    };
  }, [isMenuOpen, stop, start]);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsMenuOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      const targetId = href.slice(1);
      scrollTo(targetId, { offset: -80 });
    }
  };

  const handleDownloadCv = async () => {
    if (cvStatus === "loading") return;
    setCvStatus("loading");
    try {
      const response = await fetch(`/api/cv?lang=${locale}`, { cache: "no-store" });
      if (!response.ok) throw new Error("PDF error");
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = locale === "en" ? "Alex-Fioquetti-CV-EN.pdf" : "Alex-Fioquetti-CV-ES.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      setCvStatus("success");
    } catch {
      setCvStatus("error");
    } finally {
      window.setTimeout(() => setCvStatus("idle"), 2400);
    }
  };

  const cvLabel =
    cvStatus === "loading"
      ? copy.downloadingCv
      : cvStatus === "success"
        ? copy.cvDownloaded
        : cvStatus === "error"
          ? copy.cvError
          : copy.downloadCv;

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
          isScrolled
            ? "border-b border-hairline bg-paper/90 backdrop-blur-md"
            : "border-b border-transparent bg-paper/80 backdrop-blur-xs"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-4 sm:px-8">
          <Link
            href="/"
            className="font-display text-[15px] font-semibold tracking-tight text-ink transition-opacity hover:opacity-80 sm:text-base"
          >
            Alex Fioquetti
          </Link>

          <nav aria-label={copy.ariaLabel} className="hidden items-center gap-8 md:flex">
            {copy.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="text-sm font-medium text-body transition-colors hover:text-coral-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={copy.switchLanguageAria}
              className="inline-flex h-9 items-center rounded-full border border-hairline bg-card px-3 font-mono text-xs font-medium text-ink transition-colors hover:border-coral-border hover:bg-coral-soft"
            >
              <span className={mounted && locale === "es" ? "text-ink" : "text-muted"}>ES</span>
              <span className="mx-1.5 text-hairline">/</span>
              <span className={mounted && locale === "en" ? "text-ink" : "text-muted"}>EN</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadCv}
              disabled={cvStatus === "loading"}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-hairline bg-card px-4 text-xs font-medium text-ink transition-colors hover:border-coral-border hover:bg-coral-soft disabled:opacity-60"
            >
              {cvStatus === "loading" ? (
                <LoaderCircle className="h-3.5 w-3.5 animate-spin" strokeWidth={1.75} />
              ) : cvStatus === "success" ? (
                <Check className="h-3.5 w-3.5 text-status-green" strokeWidth={2} />
              ) : cvStatus === "error" ? (
                <CircleAlert className="h-3.5 w-3.5 text-coral-ink" strokeWidth={1.75} />
              ) : (
                <FileDown className="h-3.5 w-3.5" strokeWidth={1.75} />
              )}
              <span>{cvLabel}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? copy.closeMenu : copy.openMenu}
            aria-expanded={isMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-card text-ink md:hidden"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col justify-between bg-paper px-6 py-8 md:hidden"
          >
            <nav aria-label={copy.menuLabel} className="flex flex-col gap-5">
              {copy.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className="border-b border-hairline pb-4 font-display text-2xl font-medium text-ink"
                >
                  {item.mobileLabel}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={toggleLocale}
                className="inline-flex h-11 items-center justify-center rounded-full border border-hairline bg-card font-mono text-xs font-medium text-ink"
              >
                {copy.languageLabel}: {locale.toUpperCase()}
              </button>
              <button
                type="button"
                onClick={handleDownloadCv}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink text-sm font-medium text-white"
              >
                <FileDown className="h-4 w-4" strokeWidth={1.75} />
                <span>{cvLabel}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
