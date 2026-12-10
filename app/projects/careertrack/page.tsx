import type { Metadata } from "next";
import CaseStudy from "../../components/projects/CaseStudy";
import ProjectHeader from "../../components/projects/ProjectHeader";
import Footer from "../../components/layout/Footer";
import { getNextProject, getProject } from "../../data/projects";

export const metadata: Metadata = {
  title: "CareerTrack — Chandra Nindhito",
  description:
    "Case study and tech stack for CareerTrack, a live job application tracker built with Spring Boot microservices and Next.js.",
};

export default function CareerTrackProjectPage() {
  const project = getProject("careertrack");
  const nextProject = getNextProject("careertrack");

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <ProjectHeader project={project} />
      <CaseStudy project={project} nextProject={nextProject} />
      <Footer />
    </main>
  );
}
