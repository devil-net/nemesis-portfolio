"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { ProjectDossier } from "@/data/projects";
import ProjectGallery from "@/components/projects/ProjectGallery";
import ProjectArchitectureDiagram from "@/components/projects/ProjectArchitectureDiagram";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  ExternalLink,
  Shield,
  Terminal,
  Cpu,
  Layers,
  Wrench,
  Image as ImageIcon,
  FolderGit2,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { TacticalAudio } from "@/lib/utils";

interface ProjectDossierViewProps {
  project: ProjectDossier;
  prevProject: ProjectDossier | null;
  nextProject: ProjectDossier | null;
  index: number;
  total: number;
}

export default function ProjectDossierView({
  project,
  prevProject,
  nextProject,
  index,
  total,
}: ProjectDossierViewProps) {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const dossierNumber = `${String(index + 1).padStart(2, "0")}/${String(total).padStart(2, "0")}`;

  const jumpToScreenshot = (screenshotId?: string) => {
    if (!screenshotId) return;
    const foundIdx = project.gallery.findIndex((item) => item.id === screenshotId);
    if (foundIdx === -1) return;
    setGalleryIndex(foundIdx);
    TacticalAudio.playRadarPing();
    const galleryEl = document.getElementById("project-gallery");
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
    }
  };

  const stackCategories: { label: string; items?: string[] }[] = [
    { label: "Frontend", items: project.techStack.frontend },
    { label: "Backend & Core Runtime", items: project.techStack.backend },
    { label: "Storage & State", items: project.techStack.database },
    { label: "Security & Forensics", items: project.techStack.security },
    { label: "Tools & Infrastructure", items: project.techStack.tools },
  ].filter((group) => group.items && group.items.length > 0);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-5xl mx-auto px-4 sm:px-8 pt-20 sm:pt-12 pb-20 space-y-12"
    >
      {/* ===================================================================== */}
      {/* SECTION A: PROJECT HEADER (CLASSIFIED TECHNICAL DOSSIER HEADER)       */}
      {/* ===================================================================== */}
      <header className="space-y-6 border-b border-white/10 pb-8">
        {/* Top Breadcrumb & Dossier Counter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/projects"
            onClick={() => TacticalAudio.playKeyClick("up")}
            className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#141419] hover:bg-[#1B1B22] border border-white/10 hover:border-orange-500/60 font-mono text-xs text-white/80 hover:text-orange-400 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO PROJECTS</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-[13px]">
            <span className="px-3 py-1 rounded bg-orange-500/15 border border-orange-500/35 text-orange-400 font-bold tracking-wider">
              CASE FILE // {dossierNumber}
            </span>
            <span className="px-3 py-1 rounded bg-[#141419] border border-white/10 text-white/65">
              {project.code}
            </span>
          </div>
        </div>

        {/* Category, Status & Title */}
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-white/5 border border-white/15 text-orange-400 uppercase tracking-widest font-semibold">
              <Shield className="w-3.5 h-3.5" />
              <span>{project.category}</span>
            </span>
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-[#141419] border border-white/10 text-text-secondary">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              <span>STATUS: {project.status}</span>
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-sans font-black tracking-tight text-white uppercase leading-[1.08]">
            {project.name}
          </h1>

          <p className="text-base sm:text-lg font-sans text-[#D4D4D8] max-w-3xl leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* Technologies Summary Strip + Action Buttons */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pt-2">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded bg-[#141419] border border-white/10 font-mono text-xs sm:text-[13px] text-white/90"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => TacticalAudio.playTerminalBeep(780, 0.04)}
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-lg bg-[#16161C] hover:bg-[#1F1F27] border border-white/15 hover:border-orange-500/60 font-mono text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              <Github className="w-4 h-4 text-orange-400" />
              <span>{project.githubLabel ?? "GITHUB REPOSITORY"}</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => TacticalAudio.playRadarPing()}
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-500 font-mono text-xs sm:text-sm font-bold text-white transition-colors"
              >
                <span>LIVE DEMO</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* SECTION B: PROJECT IMAGE GALLERY                                      */}
      {/* ===================================================================== */}
      <section aria-labelledby="gallery-heading" className="space-y-4">
        <SectionHeader
          id="gallery-heading"
          code="01 // VISUAL EVIDENCE"
          title="Project Image Gallery"
          subtitle="Application captures, forensic views, and visual artifact slots"
        />
        <ProjectGallery
          projectName={project.name}
          items={project.gallery}
          selectedIndex={galleryIndex}
          onSelectIndex={setGalleryIndex}
        />
      </section>

      {/* ===================================================================== */}
      {/* SECTION C: PROJECT OVERVIEW                                           */}
      {/* ===================================================================== */}
      <section aria-labelledby="overview-heading" className="space-y-5">
        <SectionHeader
          id="overview-heading"
          code="02 // MISSION BRIEF"
          title="Project Overview"
          subtitle="Operational purpose, core problem space, and engineering outcome"
        />

        <div className="space-y-8 border-b border-white/10 pb-8">
          <p className="text-base sm:text-[17px] font-sans text-[#EDEDEF] leading-relaxed">
            {project.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/10">
            <div className="border-l-2 border-white/15 pl-4 space-y-2.5">
              <div className="flex items-center space-x-2 font-mono text-xs font-bold text-orange-400 uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" />
                <span>PROBLEM STATEMENT</span>
              </div>
              <p className="text-sm sm:text-[15px] font-sans text-[#D4D4D8] leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="border-l-2 border-orange-500/70 pl-4 space-y-2.5">
              <div className="flex items-center space-x-2 font-mono text-xs font-bold text-orange-400 uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>IMPLEMENTED SOLUTION</span>
              </div>
              <p className="text-sm sm:text-[15px] font-sans text-[#D4D4D8] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Target Beneficiaries & Preserved Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/10">
            <div className="space-y-2.5">
              <div className="font-mono text-xs font-bold text-white/80 uppercase tracking-wider">
                WHO BENEFITS FROM THIS SYSTEM
              </div>
              <ul className="space-y-2 text-sm sm:text-[15px] font-sans text-[#D4D4D8]">
                {project.targetAudience.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5">
                    <span className="text-orange-500 font-mono mt-0.5">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <div className="font-mono text-xs font-bold text-white/80 uppercase tracking-wider">
                DOSSIER SUMMARY POINTS
              </div>
              <ul className="space-y-2 text-sm sm:text-[15px] font-sans text-[#D4D4D8]">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5">
                    <span className="text-orange-500 font-mono mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION D: TECHNICAL IMPLEMENTATION (SEAMLESS)                        */}
      {/* ===================================================================== */}
      <section aria-labelledby="architecture-heading" className="space-y-6 border-b border-white/10 pb-8">
        <SectionHeader
          id="architecture-heading"
          code="03 // SYSTEMS ARCHITECTURE"
          title="Technical Implementation"
          subtitle="Layered system boundaries, data flow, and security architecture"
        />

        <p className="text-sm sm:text-base font-sans text-[#E4E4E7] leading-relaxed max-w-4xl">
          {project.architecture.summary}
        </p>

        <ProjectArchitectureDiagram architecture={project.architecture} />
      </section>

      {/* ===================================================================== */}
      {/* SECTION E: KEY FEATURES (SEAMLESS)                                    */}
      {/* ===================================================================== */}
      <section aria-labelledby="features-heading" className="space-y-6 border-b border-white/10 pb-8">
        <SectionHeader
          id="features-heading"
          code="04 // CAPABILITY MODULES"
          title="Key Features"
          subtitle="Core functional subsystems and interactive capabilities"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {project.features.map((feat, idx) => {
            const linkedImage = feat.screenshotId
              ? project.gallery.find((g) => g.id === feat.screenshotId)
              : undefined;

            return (
              <div
                key={feat.title}
                className="border-t border-white/10 pt-4 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-orange-400 font-bold tracking-widest uppercase">
                      MOD_{String(idx + 1).padStart(2, "0")}
                      {feat.moduleTag ? ` // ${feat.moduleTag}` : ""}
                    </span>
                  </div>
                  <h3 className="text-lg font-sans font-bold text-white">
                    {feat.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] font-sans text-[#D4D4D8] leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                {linkedImage && !linkedImage.isPlaceholder && linkedImage.src && (
                  <button
                    type="button"
                    onClick={() => jumpToScreenshot(feat.screenshotId)}
                    className="group flex items-center justify-between gap-3 p-2 rounded-lg bg-white/[0.02] border border-white/10 hover:border-orange-500/50 transition-colors text-left"
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <img
                        src={linkedImage.src}
                        alt={linkedImage.title}
                        className="w-16 h-10 object-cover rounded border border-white/10 flex-shrink-0"
                        loading="lazy"
                      />
                      <span className="font-mono text-xs text-white/80 group-hover:text-orange-400 truncate transition-colors">
                        {linkedImage.title}
                      </span>
                    </div>
                    <ImageIcon className="w-4 h-4 text-orange-500 flex-shrink-0" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION F: ENGINEERING HIGHLIGHTS (SEAMLESS)                          */}
      {/* ===================================================================== */}
      <section aria-labelledby="engineering-heading" className="space-y-6 border-b border-white/10 pb-8">
        <SectionHeader
          id="engineering-heading"
          code="05 // ENGINEERING LOGS"
          title="Engineering Highlights"
          subtitle="Technical bottlenecks encountered, algorithmic solutions, and tradeoffs"
        />

        <div className="space-y-8">
          {project.engineeringHighlights.map((item, idx) => (
            <div
              key={item.title}
              className="border-l-2 border-l-orange-500 pl-5 space-y-4"
            >
              <div className="flex items-center space-x-2.5">
                <span className="font-mono text-xs font-bold text-orange-400">
                  [{String(idx + 1).padStart(2, "0")}]
                </span>
                <h3 className="text-lg font-sans font-bold text-white">
                  {item.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm sm:text-[15px] font-sans">
                <div className="border-t border-white/10 pt-3 space-y-1.5">
                  <div className="font-mono text-xs uppercase tracking-wider text-white/55 font-bold">
                    CHALLENGE
                  </div>
                  <p className="text-[#D4D4D8] leading-relaxed">{item.challenge}</p>
                </div>

                <div className="border-t border-orange-500/40 pt-3 space-y-1.5">
                  <div className="font-mono text-xs uppercase tracking-wider text-orange-400 font-bold">
                    ENGINEERING SOLUTION
                  </div>
                  <p className="text-white leading-relaxed">{item.solution}</p>
                </div>

                <div className="border-t border-white/10 pt-3 space-y-1.5">
                  <div className="font-mono text-xs uppercase tracking-wider text-white/55 font-bold">
                    SYSTEM IMPACT
                  </div>
                  <p className="text-[#D4D4D8] leading-relaxed">{item.impact}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION G: TECHNOLOGY STACK (SEAMLESS)                                */}
      {/* ===================================================================== */}
      <section aria-labelledby="stack-heading" className="space-y-6">
        <SectionHeader
          id="stack-heading"
          code="06 // TOOLCHAIN MATRIX"
          title="Technology Stack"
          subtitle="Verified frameworks, libraries, security primitives, and runtime tools"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {stackCategories.map((group) => (
            <div
              key={group.label}
              className="border-t border-white/10 pt-4 space-y-3"
            >
              <div className="flex items-center space-x-2 font-mono text-xs font-bold text-orange-400 uppercase tracking-wider">
                <Wrench className="w-4 h-4" />
                <span>{group.label}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items!.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded bg-white/[0.03] border border-white/10 font-mono text-xs sm:text-[13px] text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION H: SEAMLESS REPOSITORY & CASE FILE NAVIGATION                 */}
      {/* ===================================================================== */}
      <footer className="pt-8 border-t border-white/10 space-y-6">
        {/* Repository & Live Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4">
          <div className="space-y-1">
            <div className="font-mono text-xs uppercase tracking-widest text-orange-400 flex items-center space-x-1.5">
              <Terminal className="w-3.5 h-3.5" />
              <span>END OF DOSSIER // {project.code}</span>
            </div>
            <p className="font-sans text-sm sm:text-base font-semibold text-white">
              Inspect source implementation or continue browsing project dossiers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => TacticalAudio.playTerminalBeep(780, 0.04)}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-orange-500/60 font-mono text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              <Github className="w-4 h-4 text-orange-400" />
              <span>GITHUB REPO</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => TacticalAudio.playRadarPing()}
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-500 font-mono text-xs sm:text-sm font-bold text-white transition-colors"
              >
                <span>OPEN LIVE DEMO</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Previous / All Projects / Next Navigation */}
        <nav
          aria-label="Project dossier pagination"
          className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/10 pt-6"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              onClick={() => TacticalAudio.playKeyClick("up")}
              className="group py-3 px-2 flex items-center space-x-3 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-orange-500 group-hover:-translate-x-0.5 transition-transform flex-shrink-0" />
              <div className="min-w-0">
                <div className="font-mono text-xs uppercase tracking-wider text-white/45">
                  PREVIOUS PROJECT
                </div>
                <div className="font-sans text-base font-bold text-white group-hover:text-orange-400 truncate transition-colors">
                  {prevProject.name}
                </div>
              </div>
            </Link>
          ) : (
            <div className="py-3 px-2 flex items-center text-white/25 font-mono text-xs">
              START OF ARCHIVE
            </div>
          )}

          <Link
            href="/projects"
            onClick={() => TacticalAudio.playKeyClick("down")}
            className="group py-3 px-4 rounded-lg border border-white/10 hover:border-orange-500/60 flex items-center justify-center space-x-2 font-mono text-xs sm:text-sm font-bold text-white hover:text-orange-400 transition-colors"
          >
            <FolderGit2 className="w-4 h-4 text-orange-500" />
            <span>BACK TO ALL PROJECTS</span>
          </Link>

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              onClick={() => TacticalAudio.playKeyClick("down")}
              className="group py-3 px-2 flex items-center justify-end space-x-3 text-right transition-colors"
            >
              <div className="min-w-0">
                <div className="font-mono text-xs uppercase tracking-wider text-white/45">
                  NEXT PROJECT
                </div>
                <div className="font-sans text-base font-bold text-white group-hover:text-orange-400 truncate transition-colors">
                  {nextProject.name}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-orange-500 group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
            </Link>
          ) : (
            <div className="py-3 px-2 flex items-center justify-end text-white/25 font-mono text-xs">
              END OF ARCHIVE
            </div>
          )}
        </nav>
      </footer>
    </motion.article>
  );
}

function SectionHeader({
  id,
  code,
  title,
  subtitle,
}: {
  id: string;
  code: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="space-y-1.5 border-l-2 border-orange-500 pl-4">
      <div className="font-mono text-xs uppercase tracking-widest text-orange-400 font-bold">
        {code}
      </div>
      <h2 id={id} className="text-2xl sm:text-3xl font-sans font-bold text-white tracking-tight">
        {title}
      </h2>
      <p className="text-xs sm:text-sm font-mono text-text-secondary">{subtitle}</p>
    </div>
  );
}
