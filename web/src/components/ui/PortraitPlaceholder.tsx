"use client";

import Image from "next/image";
import { User } from "lucide-react";

interface PortraitPlaceholderProps {
  src?: string | null;
  alt: string;
  label: string;
  variant?: "hero" | "about";
  className?: string;
}

export function PortraitPlaceholder({
  src,
  alt,
  label,
  variant = "hero",
  className = "",
}: PortraitPlaceholderProps) {
  const aspectClass = variant === "hero" ? "aspect-[4/4.3]" : "aspect-[4/4.6]";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[28px] border border-hairline bg-warm-tint ${aspectClass} ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 480px"
          className="object-cover"
          priority={variant === "hero"}
        />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
          {/* Paper-cut geometric accents inspired by Oluwatosin */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-coral/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rounded-[32px] rotate-12 bg-coral-soft border border-coral-border/70"
          />
          <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-coral-border bg-card text-coral-ink shadow-xs">
            <User className="h-9 w-9" strokeWidth={1.5} />
          </div>
          <span className="relative z-10 mt-4 rounded-full border border-hairline bg-card/90 px-3.5 py-1 font-mono text-[11px] tracking-wider text-muted">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
