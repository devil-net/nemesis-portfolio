import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  projectsDossiers,
  getProjectBySlug,
  getAdjacentProjects,
} from "@/data/projects";
import ProjectDossierView from "@/components/projects/ProjectDossierView";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsDossiers.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | nemesis",
    };
  }

  return {
    title: `${project.name} // Project Dossier | nemesis`,
    description: `${project.tagline} — ${project.category} dossier by Dhanush Gurudu (Nemesis).`,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { index, total, prev, next } = getAdjacentProjects(slug);

  return (
    <ProjectDossierView
      project={project}
      prevProject={prev}
      nextProject={next}
      index={index}
      total={total}
    />
  );
}
