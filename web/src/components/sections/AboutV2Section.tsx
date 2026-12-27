"use client";

import { useState } from "react";
import { Check, CircleAlert, FileDown, LoaderCircle } from "lucide-react";
import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import { PortraitPlaceholder } from "@/components/ui/PortraitPlaceholder";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { getLocalizedV2Data } from "@/data/portfolio-v2-en";
import { uiCopy } from "@/data/ui-copy";

export function AboutV2Section() {
  const { locale } = useAppPreferences();
  const { about } = getLocalizedV2Data(locale);
  const copy = uiCopy.v2[locale];
  const navCopy = uiCopy[locale].nav;
  const [cvStatus, setCvStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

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

  const buttonLabel =
    cvStatus === "loading"
      ? navCopy.downloadingCv
      : cvStatus === "success"
        ? navCopy.cvDownloaded
        : cvStatus === "error"
          ? navCopy.cvError
          : copy.downloadFullCv;

  return (
    <section
      id="sobre-mi"
      className="mx-auto max-w-[1280px] border-t border-hairline px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <RevealBlock className="lg:col-span-5">
          <PortraitPlaceholder
            src={about.portraitSrc}
            alt={about.portraitAlt}
            label={copy.placeholderPortraitLabel}
            variant="about"
          />
        </RevealBlock>

        <RevealBlock delay={0.06} className="lg:col-span-7">
          <span className="font-mono text-xs font-medium tracking-wider text-coral-ink uppercase">
            {copy.aboutOverline}
          </span>

          <h2 className="mt-2 font-display text-[clamp(28px,3.6vw,40px)] leading-[1.12] font-semibold tracking-[-0.025em] text-ink">
            {about.headline}
          </h2>

          <div className="mt-5 space-y-4 text-base leading-[1.7] text-body">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-hairline bg-card p-5">
              <h3 className="font-mono text-xs font-medium tracking-wider text-coral-ink uppercase">
                {copy.experienceHeading}
              </h3>
              <ul className="mt-3 space-y-3">
                {about.experience.map((item) => (
                  <li key={item.title} className="border-b border-hairline/60 pb-2.5 last:border-b-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-ink">{item.title}</span>
                      <span className="font-mono text-[11px] text-muted">{item.period}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-body">{item.subtitle}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border border-hairline bg-card p-5">
                <h3 className="font-mono text-xs font-medium tracking-wider text-coral-ink uppercase">
                  {copy.educationHeading}
                </h3>
                <ul className="mt-3 space-y-3">
                  {about.education.map((item) => (
                    <li key={item.title} className="border-b border-hairline/60 pb-2.5 last:border-b-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-ink">{item.title}</span>
                        <span className="font-mono text-[11px] text-muted">{item.period}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-body">{item.subtitle}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-hairline bg-card p-5">
                <h3 className="font-mono text-xs font-medium tracking-wider text-coral-ink uppercase">
                  {copy.skillsHeading}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {about.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-hairline bg-paper px-2.5 py-0.5 font-mono text-[11px] text-body"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <p className="mt-3 border-t border-hairline/60 pt-2.5 font-mono text-xs text-muted">
                  {about.languages}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={handleDownloadCv}
              disabled={cvStatus === "loading"}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-coral-ink disabled:opacity-60"
            >
              {cvStatus === "loading" ? (
                <LoaderCircle className="h-4 w-4 animate-spin" strokeWidth={1.75} />
              ) : cvStatus === "success" ? (
                <Check className="h-4 w-4 text-status-green" strokeWidth={2} />
              ) : cvStatus === "error" ? (
                <CircleAlert className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <FileDown className="h-4 w-4" strokeWidth={1.75} />
              )}
              <span>{buttonLabel}</span>
            </button>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
