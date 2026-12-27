"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { getLocalizedV2Data } from "@/data/portfolio-v2-en";
import { uiCopy } from "@/data/ui-copy";

export function ProjectsV2Section() {
  const { locale } = useAppPreferences();
  const { caseStudies } = getLocalizedV2Data(locale);
  const copy = uiCopy.v2[locale];

  return (
    <section
      id="proyectos"
      className="mx-auto max-w-[1280px] border-t border-hairline px-4 py-16 sm:px-8 sm:py-24"
    >
      <RevealBlock className="max-w-2xl">
        <span className="font-mono text-xs font-medium tracking-wider text-coral-ink uppercase">
          {copy.projectsOverline}
        </span>
        <h2 className="mt-2 font-display text-[clamp(28px,3.6vw,42px)] leading-[1.12] font-semibold tracking-[-0.025em] text-ink">
          {copy.projectsTitle}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-body">{copy.projectsSubtitle}</p>
      </RevealBlock>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((project, index) => (
          <RevealBlock key={project.slug} delay={index * 0.06}>
            <Link
              href={`/proyectos/${project.slug}`}
              className="group flex h-full flex-col justify-between rounded-2xl border border-hairline bg-card p-4 transition-all duration-200 hover:-translate-y-1 hover:border-coral-border hover:shadow-[0_14px_34px_-22px_rgba(12,12,13,0.18)] sm:p-5"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-hairline/80 bg-warm-tint">
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <span className="mt-4 block font-mono text-[11px] font-medium tracking-wider text-coral-ink">
                  {project.tag}
                </span>

                <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-ink">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-body">
                  {project.shortSubtitle}
                </p>
              </div>

              <div className="mt-5 border-t border-hairline/70 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.pills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-hairline bg-paper px-2.5 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-coral-ink">
                  <span>{copy.viewCase}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.75}
                  />
                </div>
              </div>
            </Link>
          </RevealBlock>
        ))}
      </div>
    </section>
  );
}
