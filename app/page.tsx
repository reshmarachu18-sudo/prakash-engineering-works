import Hero from "@/components/hero";

import Link from "next/link";
import TeamHero from "@/components/team-hero";
import Reveal from "@/components/reveal";
import AboutHero from "@/components/about-hero";
import ServiceHero from "@/components/service-hero";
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
