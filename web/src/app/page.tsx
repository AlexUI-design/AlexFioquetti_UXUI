import { AboutV2Section } from "@/components/sections/AboutV2Section";
import { ContactV2Section } from "@/components/sections/ContactV2Section";
import { HeaderNavbar } from "@/components/sections/HeaderNavbar";
import { HeroV2Section } from "@/components/sections/HeroV2Section";
import { ProjectsV2Section } from "@/components/sections/ProjectsV2Section";
import { MobileScrollTopButton } from "@/components/ui/MobileScrollTopButton";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <HeaderNavbar />
      <main>
        <HeroV2Section />
        <ProjectsV2Section />
        <AboutV2Section />
      </main>
      <ContactV2Section />
      <MobileScrollTopButton />
    </div>
  );
}
