import Hero from "@/components/hero";

import TeamHero from "@/components/team-hero";
import AboutHero from "@/components/about-hero";
import ProjectsHero from "@/components/project-hero";
export default function Home() {
  return (
    <main>
      <Hero />

      <AboutHero />

      <ProjectsHero />

      {/* Meet Our Team */}
      <TeamHero />
    </main>
  );
}
