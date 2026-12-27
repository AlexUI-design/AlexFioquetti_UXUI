"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { PortraitPlaceholder } from "@/components/ui/PortraitPlaceholder";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { getLocalizedV2Data } from "@/data/portfolio-v2-en";
import { uiCopy } from "@/data/ui-copy";

export function HeroV2Section() {
  const { locale } = useAppPreferences();
  const { hero } = getLocalizedV2Data(locale);
  const v2Copy = uiCopy.v2[locale];
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="inicio"
      className="mx-auto max-w-[1280px] px-4 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <RevealBlock className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card px-3.5 py-1.5 text-xs font-medium text-body">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-green opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-status-green" />
            </span>
            <span>{hero.availabilityLabel}</span>
          </div>

          <p className="mt-6 font-mono text-xs font-medium tracking-wider text-coral-ink uppercase sm:text-sm">
            {hero.greeting}
          </p>

          <h1 className="mt-3 text-balance font-display text-[clamp(32px,4.8vw,56px)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">
            {hero.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-[1.68] text-body sm:text-lg">
            {hero.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#proyectos"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#proyectos", { offset: -80 });
              }}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-coral-ink"
            >
              <span>{hero.primaryCta}</span>
              <ArrowDown className="h-4 w-4" strokeWidth={1.75} />
            </a>

            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contacto", { offset: -80 });
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-card px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-coral-border hover:bg-coral-soft"
            >
              <span>{hero.secondaryCta}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.08} className="lg:col-span-5">
          <PortraitPlaceholder
            src={hero.portraitSrc}
            alt={hero.portraitAlt}
            label={v2Copy.placeholderPortraitLabel}
            variant="hero"
          />
        </RevealBlock>
      </div>
    </section>
  );
}
