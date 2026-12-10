import type { Metadata } from "next";
import CaseStudy from "../../components/projects/CaseStudy";
import ProjectHeader from "../../components/projects/ProjectHeader";
import Footer from "../../components/layout/Footer";
import { getNextProject, getProject } from "../../data/projects";

export const metadata: Metadata = {
  title: "Recruitment System — Chandra Nindhito",
  description:
    "Case study for an enterprise recruitment and candidate assessment platform.",
};

export default function RecruitmentProjectPage() {
  const project = getProject("recruitment-system");
  const nextProject = getNextProject("recruitment-system");

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <ProjectHeader project={project} />
      <CaseStudy project={project} nextProject={nextProject} />
      <Footer />
    </main>
  );
}