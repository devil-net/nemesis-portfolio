"use client";

import React, { useState, useEffect } from "react";
import { X, Maximize2, Shield } from "lucide-react";
import { TacticalAudio } from "@/lib/utils";

export default function TacticalPassport() {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (!isExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsExpanded(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isExpanded]);

  const renderSpread = (expanded = false) => (
    <div
      className={`relative w-full select-none ${
        expanded ? "max-w-5xl" : "max-w-full"
      }`}
    >
      {/* Subtle outer label strip above passport */}
      {!expanded && (
        <div className="flex items-center justify-between mb-2 px-1 font-mono text-xs">
          <span className="text-orange-400 font-bold tracking-wider uppercase flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            <span>FIELD PASSPORT // 0xNEMESIS</span>
          </span>
          <button
            type="button"
            onClick={() => {
              TacticalAudio.playRadarPing();
              setIsExpanded(true);
            }}
            className="inline-flex items-center space-x-1 text-white/60 hover:text-orange-400 transition-colors"
            title="Inspect Open Field Passport"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="text-[11px]">INSPECT SPREAD</span>
          </button>
        </div>
      )}

      {/* Open Two-Page Passport Spread Container (Tilted when docked, straight when inspecting full-screen) */}
      <div
        onClick={() => {
          if (!expanded) {
            TacticalAudio.playRadarPing();
            setIsExpanded(true);
          }
        }}
        className={`relative w-full aspect-[16/10.5] rounded-[14px] p-[3px] bg-gradient-to-br from-[#3B3932] via-[#1C1B18] to-[#2F2D27] shadow-[0_24px_55px_rgba(0,0,0,0.88)] transition-transform duration-300 ${
          !expanded
            ? "cursor-pointer group -rotate-[4.5deg] hover:-rotate-[2deg] hover:scale-[1.01]"
            : ""
        }`}
      >
        {/* Inner Book Pages */}
        <div className="relative w-full h-full rounded-[11px] bg-[#101013] overflow-hidden grid grid-cols-12 border border-black/80">
          {/* Subtle Paper Grain Overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay z-30"
            style={{
              backgroundImage:
                "repeating-radial-gradient(circle at 0 0, transparent 0, #ffffff 1px, transparent 2px)",
            }}
          />

          {/* Realistic Center Spine Crease Shadow (Exact 50% Vertical Axis) */}
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 z-30"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.82) 45%, rgba(255,255,255,0.06) 52%, rgba(0,0,0,0.75) 58%, rgba(0,0,0,0) 100%)",
            }}
          />

          {/* =============================================================== */}
          {/* LEFT PAGE (Cols 1-6)                                            */}
          {/* =============================================================== */}
          <div className="col-span-6 relative h-full flex overflow-hidden">
            {/* 1. LEFT MONOCHROME COLLAGE STRIP (~36% of Left Page) */}
            <div className="relative w-[36%] h-full bg-[#17171B] border-r border-white/10 overflow-hidden flex flex-col justify-between p-2 sm:p-2.5">
              {/* Background Monochrome Swords Texture */}
              <img
                src="/images/swords-art-clean.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20 grayscale contrast-125 scale-125"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/75" />

              {/* Top Emblem Wing Crest */}
              <div className="relative z-10 flex flex-col items-center pt-0.5">
                <svg
                  viewBox="0 0 100 44"
                  className={expanded ? "w-20 h-9" : "w-11 h-5 sm:w-14 sm:h-6"}
                  fill="none"
                >
                  <path
                    d="M50 8 L56 18 L92 10 L74 23 L84 27 L64 29 L50 38 L36 29 L16 27 L26 23 L8 10 L44 18 Z"
                    stroke="#EDEDEF"
                    strokeWidth="2"
                    fill="rgba(0,0,0,0.7)"
                  />
                  <circle cx="50" cy="22" r="5" fill="#FF5500" />
                </svg>
                <span
                  className={`font-sans font-black tracking-[0.18em] text-white uppercase ${
                    expanded ? "text-[11px]" : "text-[6.5px] sm:text-[7.5px]"
                  }`}
                >
                  NEMESIS
                </span>
              </div>

              {/* Affiliations / Certifications Micro-Badge Matrix */}
              <div className="relative z-10 space-y-1 my-auto">
                <div
                  className={`bg-black/90 text-white font-mono font-bold tracking-wider text-center py-0.5 uppercase border border-white/20 ${
                    expanded ? "text-[9px]" : "text-[5.5px] sm:text-[6.5px]"
                  }`}
                >
                  CREDENTIALS
                </div>

                <div
                  className={`grid grid-cols-2 gap-1 text-center font-mono font-black ${
                    expanded ? "text-[10px]" : "text-[6px] sm:text-[7px]"
                  }`}
                >
                  <div className="bg-white/90 text-black py-1 px-0.5 tracking-tighter leading-none">
                    THM
                    <div className="text-[0.65em] font-bold opacity-75">TOP 4%</div>
                  </div>
                  <div className="border border-white/60 bg-black/75 text-white py-1 px-0.5 leading-none">
                    HTB
                    <div className="text-[0.65em] text-orange-400">TOP 130</div>
                  </div>
                  <div className="bg-black/80 border border-white/40 text-orange-400 py-1 px-0.5 leading-none">
                    BTJA
                  </div>
                  <div className="bg-white/85 text-black py-1 px-0.5 leading-none">
                    MCP
                  </div>
                  <div className="border border-white/40 bg-black/70 text-white py-1 px-0.5 leading-none">
                    NFSU
                  </div>
                  <div className="bg-orange-600/90 text-white py-1 px-0.5 leading-none">
                    SIH
                  </div>
                </div>
              </div>

              {/* Bottom Toolchain Badges */}
              <div className="relative z-10 space-y-1 pb-0.5">
                <div
                  className={`bg-black/90 text-white/85 font-mono font-bold tracking-wider text-center py-0.5 uppercase border border-white/15 ${
                    expanded ? "text-[9px]" : "text-[5.5px] sm:text-[6.5px]"
                  }`}
                >
                  OPERATIONS
                </div>
                <div
                  className={`grid grid-cols-2 gap-1 text-center font-mono font-bold text-white/85 ${
                    expanded ? "text-[9px]" : "text-[5.5px] sm:text-[6.5px]"
                  }`}
                >
                  <div className="border border-white/25 bg-black/70 py-0.5">REDFOX</div>
                  <div className="border border-white/25 bg-black/70 py-0.5">BEARCTF</div>
                </div>
              </div>
            </div>

            {/* 2. LEFT PAGE EDITORIAL TEXT COLUMN (~64% of Left Page) */}
            <div className="relative w-[64%] h-full bg-[#111114] flex flex-col justify-between p-3 sm:p-4 text-left">
              {/* Top Pointer Caption */}
              <div
                className={`font-mono text-[#A1A1AA] leading-tight space-y-0.5 ${
                  expanded ? "text-[11px]" : "text-[6.5px] sm:text-[7.5px]"
                }`}
              >
                <div className="text-white/90 font-bold flex items-center space-x-1">
                  <span className="text-orange-400 text-[0.9em]">▼</span>
                  <span>NFSU DELHI // B.TECH</span>
                </div>
                <div>CS &amp; Cyber Security • 2024–2029</div>
                <div className="text-orange-400/90">CGPA: 8.07 // LEVEL 5</div>
              </div>

              {/* Centered Editorial Statement */}
              <div className="my-auto text-center space-y-2 sm:space-y-3 px-0.5">
                <h3
                  className={`font-sans font-semibold tracking-wide text-[#EDEDEF] uppercase leading-snug ${
                    expanded ? "text-xl sm:text-2xl" : "text-[10px] sm:text-xs"
                  }`}
                >
                  BREAKING SYSTEMS.
                  <br />
                  SECURING WORLDS.
                </h3>

                <p
                  className={`font-sans text-[#D4D4D8] leading-relaxed ${
                    expanded ? "text-sm" : "text-[6.5px] sm:text-[7.5px]"
                  }`}
                >
                  Curiosity-driven security engineering — exploring how systems operate, where they fail, and how to harden them.
                </p>

                <p
                  className={`font-sans text-[#A1A1AA] leading-relaxed hidden sm:block ${
                    expanded ? "text-sm" : "text-[6.5px] sm:text-[7.5px]"
                  }`}
                >
                  Active across CTFs, reverse engineering, malware triage, red teaming, and digital forensics tooling.
                </p>
              </div>

              {/* Bottom Hairline Footer Specs */}
              <div
                className={`text-center font-mono text-white/45 tracking-wider border-t border-white/10 pt-1.5 leading-tight ${
                  expanded ? "text-[10px]" : "text-[5.5px] sm:text-[6px]"
                }`}
              >
                <div>REV ENG / MALWARE / RED TEAM / DFIR</div>
                <div className="text-white/65 font-semibold mt-0.5">
                  DELHI • NFSU • DEVIL-NET
                </div>
              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* RIGHT PAGE (Cols 7-12)                                          */}
          {/* =============================================================== */}
          <div className="col-span-6 relative h-full bg-[#0E0E11] flex flex-col justify-between overflow-hidden">
            {/* 1. Top Edge Horizontal Banner Strip (High-Contrast Capture) */}
            <div className="relative w-full h-[18%] border-b border-white/15 overflow-hidden bg-black">
              <img
                src="/projects/byteshark/Screenshot 2026-09-07 005304.png"
                alt="ByteShark Telemetry Strip"
                className="w-full h-full object-cover object-top grayscale contrast-150 opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/60" />
            </div>

            {/* 2. Sweeping Silver Metallic Chain SVG in Top-Right Quadrant */}
            <svg
              viewBox="0 0 240 160"
              className="pointer-events-none absolute top-[6%] right-0 w-[62%] h-[58%] z-20 opacity-85"
              fill="none"
            >
              <path
                d="M 85 -10 C 65 45, 72 105, 130 135 C 168 152, 208 135, 245 108"
                stroke="#D4D4D8"
                strokeWidth="2.2"
                strokeDasharray="2.5 2.5"
              />
              <path
                d="M 122 126 L 130 116 L 146 122 L 138 138 L 122 135 Z"
                fill="#E4E4E7"
                stroke="#09090B"
                strokeWidth="1"
              />
            </svg>

            {/* 3. Main Collage Content Area */}
            <div className="relative flex-1 p-2.5 sm:p-3.5 flex">
              {/* Left-Center Framed Portrait Cutout with Angled Masking Tape */}
              <div className="relative w-[48%] -mt-6 sm:-mt-8 self-start z-20">
                {/* Translucent Masking Tape at Top Edge */}
                <div
                  className={`mx-auto -mb-2 relative z-30 bg-[#71717A]/45 border border-white/10 -rotate-6 backdrop-blur-[1px] ${
                    expanded ? "w-14 h-5" : "w-8 h-3"
                  }`}
                />
                <div className="aspect-[3/4.2] bg-[#18181D] border border-white/20 shadow-2xl overflow-hidden relative">
                  <img
                    src="/images/avatar.jpg"
                    alt="Nemesis Operative Cutout"
                    className="w-full h-full object-cover contrast-115"
                  />
                  {/* Subtle warm orange rim tint */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-orange-500/10" />
                </div>

                {/* Bottom Caption Under Portrait */}
                <div
                  className={`mt-1.5 font-mono text-white/60 leading-tight ${
                    expanded ? "text-[10px]" : "text-[5.5px] sm:text-[6.5px]"
                  }`}
                >
                  <div className="text-orange-400">▶ PROTOTYPES // 2026</div>
                  <div>Universal Share • Veriscope</div>
                </div>
              </div>

              {/* Right Column: Triangle Captions + Bottom Clipped Evidence Shot */}
              <div className="w-[52%] pl-2 flex flex-col justify-between z-20">
                <div className="pt-8 sm:pt-12 space-y-2.5">
                  <div
                    className={`font-mono text-[#D4D4D8] leading-tight ${
                      expanded ? "text-[10.5px]" : "text-[5.5px] sm:text-[6.5px]"
                    }`}
                  >
                    <div className="text-white font-bold flex items-center space-x-1">
                      <span className="text-orange-400">▲</span>
                      <span>CYBERFORENSICS // .NET 8</span>
                    </div>
                    <div className="text-white/55">
                      TSK + PhotoRec Recovery &amp; Erasure
                    </div>
                  </div>

                  <div
                    className={`font-mono text-[#D4D4D8] leading-tight ${
                      expanded ? "text-[10.5px]" : "text-[5.5px] sm:text-[6.5px]"
                    }`}
                  >
                    <div className="text-white font-bold flex items-center space-x-1">
                      <span className="text-orange-400">◀</span>
                      <span>HIDDEN BYTES // WASM</span>
                    </div>
                    <div className="text-white/55">
                      Client-Side Stego &amp; Carving
                    </div>
                  </div>
                </div>

                {/* Bottom Overlapping Monochrome Evidence Shot + Paperclip SVG */}
                <div className="relative mt-auto pt-2">
                  <div className="aspect-[16/10] w-full bg-black border border-white/15 overflow-hidden relative shadow-lg">
                    <img
                      src="/projects/hidden bytes/Screenshot 2026-09-04 211127.png"
                      alt="Forensic Workbench Capture"
                      className="w-full h-full object-cover grayscale contrast-125 opacity-75"
                    />
                  </div>
                  {/* Wire Paperclip SVG Overlapping Bottom Edge */}
                  <svg
                    viewBox="0 0 24 44"
                    className={`pointer-events-none absolute -bottom-2 right-3 text-white/75 z-30 ${
                      expanded ? "w-5 h-10" : "w-3 h-6"
                    }`}
                    fill="none"
                  >
                    <path
                      d="M8 38 V10 A5 5 0 0 1 18 10 V34 A3.5 3.5 0 0 1 11 34 V14"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tilted Manila Mini Case Folder Protruding at Bottom-Right Corner */}
        <div
          className={`pointer-events-none absolute -bottom-3 -right-2 sm:-right-3 rotate-[-11deg] z-40 rounded-[4px] bg-gradient-to-br from-[#C8A86B] to-[#9E7E47] border border-[#5C4826] shadow-xl flex flex-col justify-between p-1.5 ${
            expanded ? "w-28 h-32 p-2.5" : "w-14 h-16 sm:w-16 sm:h-20"
          }`}
        >
          {/* Manila Folder Top Tab & Clip */}
          <div className="flex items-start justify-between">
            <div
              className={`font-sans font-black text-[#1A1711] tracking-tight leading-none ${
                expanded ? "text-[11px]" : "text-[6.5px] sm:text-[7.5px]"
              }`}
            >
              CASE FILE
              <div className="text-[0.6em] font-mono opacity-75 mt-0.5">
                FILE # 0xNEMESIS
              </div>
            </div>
            <div className="w-2 h-3.5 border border-[#3F3F46] rounded-full opacity-75" />
          </div>

          {/* Center Mini Crest Scribble */}
          <div className="my-auto mx-auto border border-[#1A1711]/50 px-1 py-0.5 text-center">
            <div
              className={`font-mono font-bold text-[#1A1711] leading-none ${
                expanded ? "text-[8px]" : "text-[4.5px] sm:text-[5px]"
              }`}
            >
              NFSU // DEVIL-NET
            </div>
          </div>

          {/* Angled Red-Orange Classified Rubber Stamp */}
          <div
            className={`mx-auto rotate-[-6deg] border border-[#B91C1C] px-1 text-[#B91C1C] font-mono font-black uppercase tracking-wider leading-tight ${
              expanded ? "text-[9px]" : "text-[5px] sm:text-[5.5px]"
            }`}
          >
            CLASSIFIED
          </div>
        </div>

        {/* Small Right Margin Play Triangle Matching Screenshot */}
        {!expanded && (
          <div
            className="hidden sm:flex absolute top-1/2 -right-5 -translate-y-1/2 text-white/75 group-hover:text-orange-400 transition-colors font-mono text-xs"
            aria-hidden="true"
          >
            ▷
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {renderSpread(false)}

      {/* Enlarged Full Passport Spread Modal */}
      {isExpanded && (
        <div
          onClick={() => setIsExpanded(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged Tactical Field Passport"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl space-y-4"
          >
            <div className="flex items-center justify-between font-mono text-xs text-white/80">
              <div className="flex items-center space-x-2 text-orange-400 font-bold">
                <Shield className="w-4 h-4" />
                <span>NEMESIS TACTICAL FIELD PASSPORT // SPREAD INSPECTION</span>
              </div>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-orange-600 text-white transition-colors"
                aria-label="Close passport view"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {renderSpread(true)}
          </div>
        </div>
      )}
    </>
  );
}
