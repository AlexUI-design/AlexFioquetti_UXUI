"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import { Lightbox } from "@/components/ui/Lightbox";
import { RevealBlock } from "@/components/ui/RevealBlock";
import type { V2CaseStudySlug } from "@/data/portfolio-v2";
import { getLocalizedV2Data } from "@/data/portfolio-v2-en";
import { uiCopy } from "@/data/ui-copy";

interface CaseStudyViewProps {
  slug: V2CaseStudySlug;
}

export function CaseStudyView({ slug }: CaseStudyViewProps) {
  const { locale } = useAppPreferences();
  const { caseStudies } = getLocalizedV2Data(locale);
  const copy = uiCopy.v2[locale];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentIndex = caseStudies.findIndex((item) => item.slug === slug);
  const project = caseStudies[currentIndex] ?? caseStudies[0];
  const nextProject = caseStudies[(currentIndex + 1) % caseStudies.length];

  return (
    <>
      <article className="mx-auto max-w-[1040px] px-4 pt-8 pb-16 sm:px-8 sm:pt-12 sm:pb-24">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#proyectos"
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-coral-border hover:bg-coral-soft"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>{copy.backToProjects}</span>
          </Link>

          <span className="font-mono text-xs font-medium tracking-wider text-coral-ink">
            {project.tag}
          </span>
        </div>

        <RevealBlock className="mt-8">
          <h1 className="font-display text-[clamp(32px,5vw,52px)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">
            {project.title}
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-body">
            {project.shortSubtitle}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 rounded-2xl border border-hairline bg-card p-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <span className="font-mono text-[11px] text-muted uppercase">{copy.metaRole}</span>
              <p className="mt-1 text-sm font-medium text-ink">{project.role}</p>
            </div>
            <div>
              <span className="font-mono text-[11px] text-muted uppercase">{copy.metaContext}</span>
              <p className="mt-1 text-sm font-medium text-ink">{project.context}</p>
            </div>
            <div>
              <span className="font-mono text-[11px] text-muted uppercase">{copy.metaStatus}</span>
              <p className="mt-1 text-sm font-medium text-ink">{project.status}</p>
            </div>
            <div>
              <span className="font-mono text-[11px] text-muted uppercase">{copy.metaTools}</span>
              <p className="mt-1 text-sm font-medium text-ink">{project.tools.join(" · ")}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="group relative mt-8 block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-[24px] border border-hairline bg-warm-tint text-left"
          >
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              priority
              sizes="(max-width: 1040px) 100vw, 1040px"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
            />
            <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-hairline bg-card/90 px-3 py-1.5 font-mono text-[11px] font-medium text-ink backdrop-blur-xs">
              <span>{copy.expandScreen}</span>
              <Maximize2 className="h-3 w-3" strokeWidth={1.75} />
            </span>
          </button>
        </RevealBlock>

        {/* 01 · El problema inicial */}
        <RevealBlock className="mt-14 max-w-3xl">
          <span className="font-mono text-xs font-medium tracking-wider text-coral-ink uppercase">
            {copy.problemLabel}
          </span>
          <p className="mt-3 text-base leading-[1.75] text-body sm:text-lg">{project.problem}</p>
        </RevealBlock>

        {/* 02 · La investigación */}
        <RevealBlock className="mt-12 rounded-[24px] border border-coral-border bg-coral-soft p-6 sm:p-10">
          <span className="font-mono text-xs font-medium tracking-wider text-coral-ink uppercase">
            {copy.researchLabel}
          </span>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink">
            {project.researchIntro}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {project.researchPoints.map((point) => (
              <div
                key={point.title}
                className="rounded-2xl border border-coral-border/70 bg-card p-5"
              >
                <h2 className="font-display text-base font-semibold text-ink">{point.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-body">{point.detail}</p>
              </div>
            ))}
          </div>
        </RevealBlock>

        {/* 03 · Decisiones de diseño + Pantallas clave */}
        <RevealBlock className="mt-14">
          <span className="font-mono text-xs font-medium tracking-wider text-coral-ink uppercase">
            {copy.decisionsLabel}
          </span>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {project.decisions.map((decision, idx) => (
              <div
                key={decision.title}
                className="rounded-2xl border border-hairline bg-card p-5 sm:p-6"
              >
                <span className="font-mono text-xs font-medium text-coral-ink">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-1.5 font-display text-lg font-semibold text-ink">
                  {decision.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-body">{decision.rationale}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-10 font-display text-lg font-semibold text-ink">
            {copy.screensTitle}
          </h3>

          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            {project.keyScreens.map((screen, idx) => (
              <div
                key={screen.id}
                className={
                  project.keyScreens.length === 3 && idx === 0 ? "md:col-span-2" : undefined
                }
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-hairline bg-warm-tint text-left"
                >
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-hairline bg-card/90 px-2.5 py-1 font-mono text-[11px] font-medium text-ink backdrop-blur-xs">
                    <span>{copy.expandScreen}</span>
                    <Maximize2 className="h-3 w-3" strokeWidth={1.75} />
                  </span>
                </button>
                <p className="mt-2.5 text-sm font-medium text-ink">{screen.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">{screen.caption}</p>
              </div>
            ))}
          </div>
        </RevealBlock>

        {/* 04 · Los resultados */}
        <RevealBlock className="mt-14 rounded-[24px] border border-coral-border bg-card p-6 shadow-[0_10px_30px_-24px_rgba(158,74,66,0.28)] sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-coral-soft px-3 py-1 font-mono text-xs font-medium tracking-wider text-coral-ink uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
            <span>{copy.resultsLabel}</span>
          </div>
          <p className="mt-3 max-w-3xl text-base leading-[1.75] text-ink sm:text-lg">
            {project.results}
          </p>

          {project.externalUrl && (
            <div className="mt-6">
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-paper px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-coral-border hover:bg-coral-soft"
              >
                <span>{copy.viewOnBehance}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          )}
        </RevealBlock>

        {/* Siguiente proyecto */}
        <div className="mt-14 border-t border-hairline pt-8">
          <Link
            href={`/proyectos/${nextProject.slug}`}
            className="group flex items-center justify-between rounded-2xl border border-hairline bg-card p-5 transition-colors hover:border-coral-border hover:bg-coral-soft/50 sm:p-6"
          >
            <div>
              <span className="font-mono text-xs text-coral-ink uppercase">{copy.nextCase}</span>
              <p className="mt-1 font-display text-xl font-semibold text-ink">
                {nextProject.title}
              </p>
              <p className="mt-0.5 text-sm text-body">{nextProject.shortSubtitle}</p>
            </div>
            <ArrowRight
              className="h-5 w-5 shrink-0 text-ink transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.75}
            />
          </Link>
        </div>
      </article>

      <Lightbox
        images={project.keyScreens}
        currentIndex={lightboxIndex ?? undefined}
        onNavigate={(idx) => setLightboxIndex(idx)}
        onClose={() => setLightboxIndex(null)}
      />
    </>
  );
}
