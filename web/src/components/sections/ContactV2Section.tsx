"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { getLocalizedV2Data } from "@/data/portfolio-v2-en";
import { uiCopy } from "@/data/ui-copy";

export function ContactV2Section() {
  const { locale } = useAppPreferences();
  const { contact, fullName, roleFooter } = getLocalizedV2Data(locale);
  const copy = uiCopy.v2[locale];
  const currentYear = new Date().getFullYear();

  const secondaryLinks = [
    { label: "WhatsApp", href: contact.whatsappUrl },
    { label: "LinkedIn", href: contact.linkedinUrl },
    { label: "Behance", href: contact.behanceUrl },
    { label: "Linktree", href: contact.linktreeUrl },
  ] as const;

  return (
    <footer
      id="contacto"
      className="mx-auto max-w-[1280px] px-4 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12"
    >
      <RevealBlock className="rounded-[28px] border border-coral-border/80 bg-card px-6 py-12 text-center sm:px-12 sm:py-16">
        <span className="font-mono text-xs font-medium tracking-wider text-coral-ink uppercase">
          {copy.contactOverline}
        </span>

        <h2 className="mt-3 font-display text-[clamp(32px,5vw,54px)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">
          {contact.headline}
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-body">
          {contact.subtitle}
        </p>

        <div className="mt-8 flex justify-center">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-coral-ink sm:text-base"
          >
            <Mail className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span>{contact.email}</span>
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {secondaryLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full border border-hairline bg-paper px-4 py-2 font-mono text-xs font-medium text-body transition-colors hover:border-coral-border hover:bg-coral-soft hover:text-ink"
            >
              <span>{link.label}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </a>
          ))}
        </div>
      </RevealBlock>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6 font-mono text-xs text-muted">
        <span>
          © {currentYear} {fullName}
        </span>
        <span>{roleFooter}</span>
      </div>
    </footer>
  );
}
