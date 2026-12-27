import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/sections/CaseStudyView";
import { ContactV2Section } from "@/components/sections/ContactV2Section";
import { HeaderNavbar } from "@/components/sections/HeaderNavbar";
import { MobileScrollTopButton } from "@/components/ui/MobileScrollTopButton";
import { V2_CASE_SLUGS, type V2CaseStudySlug } from "@/data/portfolio-v2";
import { getV2CaseBySlug } from "@/data/portfolio-v2-en";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return V2_CASE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getV2CaseBySlug(slug, "es");
  if (!project) {
    return { title: "Proyecto no encontrado — Alex Fioquetti" };
  }

  return {
    title: `${project.title} — Caso de Estudio | Alex Fioquetti`,
    description: project.shortSubtitle,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  if (!V2_CASE_SLUGS.includes(slug as V2CaseStudySlug)) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <HeaderNavbar />
      <main>
        <CaseStudyView slug={slug as V2CaseStudySlug} />
      </main>
      <ContactV2Section />
      <MobileScrollTopButton />
    </div>
  );
}
