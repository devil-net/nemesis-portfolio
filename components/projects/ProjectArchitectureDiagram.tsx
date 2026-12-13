"use client";

import React from "react";
import type { ProjectArchitecture } from "@/data/projects";
import { ArrowDown, Layers, ShieldCheck, Cpu } from "lucide-react";

interface ProjectArchitectureDiagramProps {
  architecture: ProjectArchitecture;
}

export default function ProjectArchitectureDiagram({
  architecture,
}: ProjectArchitectureDiagramProps) {
  return (
    <div className="space-y-10">
      {/* 1. Seamless Layered System Topology */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-xs">
          <span className="flex items-center space-x-2 text-orange-400 font-bold uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>SYSTEM ARCHITECTURE TOPOLOGY</span>
          </span>
          <span className="text-white/50 uppercase tracking-widest text-xs">
            {architecture.layers.length} BOUNDARY LAYERS
          </span>
        </div>

        <div className="space-y-2.5">
          {architecture.layers.map((layer, idx) => (
            <React.Fragment key={layer.name}>
              <div className="border-l-2 border-l-orange-500 pl-5 py-2 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div className="flex items-center space-x-2.5">
                    <span className="px-2.5 py-0.5 rounded bg-orange-500/15 border border-orange-500/30 font-mono text-xs font-bold text-orange-400">
                      L{idx + 1}
                    </span>
                    <h4 className="font-sans font-bold text-base sm:text-lg text-white">
                      {layer.name}
                    </h4>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                    {layer.role}
                  </span>
                </div>

                {/* Component Nodes */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {layer.components.map((comp) => (
                    <span
                      key={comp}
                      className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-white/[0.03] border border-white/10 font-mono text-xs sm:text-[13px] text-[#E4E4E7]"
                    >
                      <Cpu className="w-3.5 h-3.5 text-orange-500/80" />
                      <span>{comp}</span>
                    </span>
                  ))}
                </div>

                {/* Layer Responsibilities */}
                <ul className="space-y-1.5 text-sm sm:text-[15px] font-sans text-[#D4D4D8]">
                  {layer.responsibilities.map((resp, rIdx) => (
                    <li key={rIdx} className="flex items-start space-x-2.5">
                      <span className="text-orange-500 font-mono mt-0.5">›</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {idx < architecture.layers.length - 1 && (
                <div className="flex pl-8 py-0.5" aria-hidden="true">
                  <div className="flex flex-col items-center text-orange-500/70">
                    <div className="w-px h-2 bg-orange-500/40" />
                    <ArrowDown className="w-4 h-4" />
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 2. Seamless Execution Data Flow & Security Boundary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 border-t border-white/10 pt-8">
        {/* Data Flow Trace */}
        <div className="space-y-4">
          <div className="font-mono text-xs font-bold text-orange-400 uppercase tracking-wider border-b border-white/10 pb-2.5">
            DATA FLOW PIPELINE
          </div>
          <ol className="space-y-3">
            {architecture.dataFlow.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start space-x-3 text-sm sm:text-[15px] leading-relaxed"
              >
                <span className="flex-shrink-0 w-6 h-6 rounded bg-white/5 border border-white/15 font-mono text-xs font-bold text-orange-400 flex items-center justify-center mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-[#E4E4E7] font-sans">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Security Mechanisms + Key Decisions */}
        <div className="space-y-8">
          <div className="space-y-3.5">
            <div className="flex items-center space-x-2 font-mono text-xs font-bold text-orange-400 uppercase tracking-wider border-b border-white/10 pb-2.5">
              <ShieldCheck className="w-4 h-4" />
              <span>SECURITY MECHANISMS &amp; GUARDRAILS</span>
            </div>
            <ul className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed">
              {architecture.securityMechanisms.map((sec, idx) => (
                <li
                  key={idx}
                  className="flex items-start space-x-2.5 text-[#E4E4E7] font-sans"
                >
                  <span className="text-orange-500 font-mono mt-0.5">#</span>
                  <span>{sec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3.5 pt-2">
            <div className="font-mono text-xs font-bold text-white/85 uppercase tracking-wider border-b border-white/10 pb-2.5">
              KEY ARCHITECTURAL DECISIONS
            </div>
            <div className="space-y-4">
              {architecture.technicalDecisions.map((td, idx) => (
                <div
                  key={idx}
                  className="border-l-2 border-orange-500/60 pl-4 space-y-1.5"
                >
                  <div className="font-mono text-xs sm:text-sm font-bold text-white">
                    {td.decision}
                  </div>
                  <p className="font-sans text-sm text-[#D4D4D8] leading-relaxed">
                    {td.rationale}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
