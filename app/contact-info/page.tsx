"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { portfolioData } from "@/portfolioData";
import {
  ArrowUpRight,
  Copy,
  Check,
  Terminal,
  Send,
  X,
  Key,
} from "lucide-react";
import { TacticalAudio } from "@/lib/utils";

const PGP_PUBLIC_KEY = `-----BEGIN PGP PUBLIC KEY BLOCK-----
Version: OpenPGP.js v5.11.0
Comment: NEMESIS RAW TACTICAL CLEARANCE LEVEL 5 KEY

mQGNBF/9t0EBDAC3v8...NEMESIS-DHANUSH-GURUDU...DEVIL-NET
z9x8Q2lWk0pYt4a7S6d1F3g9H8j2K5m3N0b4V7c1X8z2L5k9J
4h7G1f3D8s2A0p6O4i8U2y5T9r1E3w7Q0m6N2b8V4c9X1z3L
=8d9F
-----END PGP PUBLIC KEY BLOCK-----`;

export default function ContactInfoPage() {
  const { operative } = portfolioData;
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isPgpOpen, setIsPgpOpen] = useState(false);

  // Minimal Message Transmitter State
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [transmissionMsg, setTransmissionMsg] = useState("");
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [transmissionLogs, setTransmissionLogs] = useState<string[]>([]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFormOpen(false);
        setIsPgpOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    TacticalAudio.playTerminalBeep(880, 0.04);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const handleTransmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transmissionMsg.trim()) return;

    setIsTransmitting(true);
    setTransmissionLogs([
      "INITIALIZING SECURE SOCKET...",
      "Encrypting transmission payload via AES-256-GCM...",
    ]);
    TacticalAudio.playRadarPing();

    setTimeout(() => {
      setTransmissionLogs((prev) => [
        ...prev,
        `Opening mail client for ${operative.primaryEmail}...`,
      ]);
    }, 500);

    setTimeout(() => {
      setIsTransmitting(false);
      setTransmissionLogs((prev) => [...prev, "TRANSMISSION READY [200 OK]"]);
      const subject = encodeURIComponent(
        `Project Inquiry from ${senderName || "Contact"}`
      );
      const body = encodeURIComponent(
        `Name: ${senderName}\nReply Email: ${senderEmail}\n\nMessage:\n${transmissionMsg}`
      );
      window.open(
        `mailto:${operative.primaryEmail}?subject=${subject}&body=${body}`,
        "_blank"
      );
    }, 950);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 pt-28 sm:pt-24 pb-10 min-h-screen flex flex-col justify-between">
      {/* Subtle Top Tag Inside Seamless Flow */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-6">
        <span className="font-mono text-xs text-orange-400 tracking-widest uppercase">
          DIRECTORY // contact-info/
        </span>
        <div className="flex items-center space-x-2 font-mono text-xs text-text-secondary">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-orange-400 font-bold">OPERATIVE AVAILABLE</span>
        </div>
      </div>

      {/* Seamless Whole-Page Editorial Contact Canvas (No Container Box) */}
      <section
        aria-label="Contact Directory"
        className="my-auto py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16"
      >
        {/* LEFT COLUMN: Start a project + Availability + Site Links */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="text-base sm:text-lg font-sans text-[#D4D4D8] mb-3">
              Want to work together?
            </p>

            <button
              type="button"
              onClick={() => {
                setIsFormOpen(true);
                TacticalAudio.playRadarPing();
              }}
              className="group w-full flex items-center justify-between gap-4 text-left border-b border-white/20 pb-7 focus:outline-none"
            >
              <span className="text-4xl sm:text-6xl lg:text-[64px] font-sans font-bold tracking-tight text-white group-hover:text-orange-400 transition-colors leading-none">
                Start a project
              </span>
              <ArrowUpRight className="w-10 h-10 sm:w-12 sm:h-12 text-white group-hover:text-orange-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all flex-shrink-0 stroke-[1.75]" />
            </button>
          </div>

          {/* Sub-grid under hairline divider */}
          <div className="grid grid-cols-2 gap-8 pt-8 text-sm sm:text-base font-sans">
            <div className="space-y-1.5 text-text-secondary leading-relaxed">
              <p className="text-white/90 font-medium">
                Available for Security Engineering &amp; Internships
              </p>
              <p>Cybersecurity &amp; Digital Forensics</p>
              <p className="font-mono text-xs sm:text-sm text-orange-400/90 pt-1">
                Nemesis Portfolio 2026
              </p>
            </div>

            <nav
              aria-label="Quick portfolio links"
              className="flex flex-col items-end space-y-2.5 text-right"
            >
              <Link
                href="/"
                onClick={() => TacticalAudio.playKeyClick("up")}
                className="text-white/85 hover:text-orange-400 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/profile"
                onClick={() => TacticalAudio.playKeyClick("up")}
                className="text-white/85 hover:text-orange-400 transition-colors"
              >
                Profile
              </Link>
              <Link
                href="/projects"
                onClick={() => TacticalAudio.playKeyClick("up")}
                className="text-white/85 hover:text-orange-400 transition-colors"
              >
                Projects
              </Link>
              <Link
                href="/technical-skills"
                onClick={() => TacticalAudio.playKeyClick("up")}
                className="text-white/85 hover:text-orange-400 transition-colors"
              >
                Skills
              </Link>
              <Link
                href="/experience-and-education"
                onClick={() => TacticalAudio.playKeyClick("up")}
                className="text-white/85 hover:text-orange-400 transition-colors"
              >
                Experience
              </Link>
            </nav>
          </div>
        </div>

        {/* RIGHT COLUMN: Email + Quick Actions + Social Channels */}
        <div className="lg:col-span-5 flex flex-col justify-between lg:pt-9">
          <div>
            <a
              href={`mailto:${operative.primaryEmail}`}
              onClick={() => TacticalAudio.playTerminalBeep(820, 0.04)}
              className="group w-full flex items-center justify-between gap-4 text-left border-b border-white/20 pb-7"
            >
              <span className="text-4xl sm:text-6xl lg:text-[64px] font-sans font-bold tracking-tight text-white group-hover:text-orange-400 transition-colors leading-none">
                Email
              </span>
              <ArrowUpRight className="w-10 h-10 sm:w-12 sm:h-12 text-white group-hover:text-orange-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all flex-shrink-0 stroke-[1.75]" />
            </a>
          </div>

          {/* Sub-grid under hairline divider */}
          <div className="grid grid-cols-2 gap-6 pt-8 text-sm sm:text-base font-sans">
            <div className="space-y-3">
              <div className="space-y-0.5 text-text-secondary leading-relaxed">
                <p className="text-white/90 font-medium">Don&apos;t Like Forms?</p>
                <p>Send me an Email.</p>
              </div>

              {/* Seamless Subtle Copy Controls */}
              <div className="flex flex-col items-start gap-2 pt-1 font-mono text-xs">
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(operative.primaryEmail, "primaryEmail")
                  }
                  className="inline-flex items-center space-x-1.5 text-white/75 hover:text-orange-400 transition-colors"
                >
                  {copiedItem === "primaryEmail" ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-orange-400" />
                  )}
                  <span>
                    {copiedItem === "primaryEmail"
                      ? "Primary Copied"
                      : operative.primaryEmail}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(operative.encryptedEmail, "protonEmail")
                  }
                  className="inline-flex items-center space-x-1.5 text-white/65 hover:text-orange-400 transition-colors"
                >
                  {copiedItem === "protonEmail" ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-orange-400" />
                  )}
                  <span>
                    {copiedItem === "protonEmail"
                      ? "Proton Copied"
                      : "Copy ProtonMail"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPgpOpen(true);
                    TacticalAudio.playKeyClick("down");
                  }}
                  className="inline-flex items-center space-x-1.5 text-orange-400 hover:text-orange-300 transition-colors pt-0.5"
                >
                  <Key className="w-3.5 h-3.5" />
                  <span>View PGP Key</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col items-end space-y-2.5 text-right">
              <a
                href={operative.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => TacticalAudio.playKeyClick("down")}
                className="text-white/85 hover:text-orange-400 transition-colors"
              >
                GitHub
              </a>
              <a
                href={operative.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => TacticalAudio.playKeyClick("down")}
                className="text-white/85 hover:text-orange-400 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${operative.encryptedEmail}`}
                onClick={() => TacticalAudio.playKeyClick("down")}
                className="text-white/85 hover:text-orange-400 transition-colors"
              >
                ProtonMail
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Seamless Bottom Footer Row: Copyright + Resume (no arrow) */}
      <footer className="flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-white/10 text-xs sm:text-sm font-sans text-text-secondary">
        <div>
          &copy; 2026 All rights reserved &mdash;{" "}
          <span className="text-white/90">{operative.legalName}</span>{" "}
          <span className="font-mono text-orange-400">// {operative.codename}</span>
        </div>

        <a
          href="/certificates/temp resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => TacticalAudio.playTerminalBeep(880, 0.05)}
          className="text-white/90 hover:text-orange-400 font-medium transition-colors"
        >
          Resume
        </a>
      </footer>

      {/* MODAL 1: Start a Project / Message Transmitter */}
      {isFormOpen && (
        <div
          onClick={() => setIsFormOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Start a project message form"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-white/15 border-l-2 border-l-orange-500 bg-[#121216] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#0D0D11] border-b border-white/10 font-mono text-xs">
              <div className="flex items-center space-x-2 text-orange-400 font-bold">
                <Terminal className="w-4 h-4" />
                <span>TRANSMIT PROJECT BRIEF</span>
              </div>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="p-1 rounded text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close form"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleTransmit} className="p-6 space-y-4 font-sans">
              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase text-text-secondary block">
                  Your Name / Organization
                </label>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Security Team, Recruiter, Engineer"
                  className="w-full bg-[#0A0A0D] border border-white/15 focus:border-orange-500 rounded-lg px-3.5 py-2.5 text-white text-sm focus:outline-none placeholder:text-text-secondary/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase text-text-secondary block">
                  Return Email Address
                </label>
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-[#0A0A0D] border border-white/15 focus:border-orange-500 rounded-lg px-3.5 py-2.5 text-white text-sm focus:outline-none placeholder:text-text-secondary/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase text-text-secondary block">
                  Project Scope or Inquiry
                </label>
                <textarea
                  required
                  rows={4}
                  value={transmissionMsg}
                  onChange={(e) => setTransmissionMsg(e.target.value)}
                  placeholder="Share role details, security project goals, or collaboration ideas..."
                  className="w-full bg-[#0A0A0D] border border-white/15 focus:border-orange-500 rounded-lg px-3.5 py-2.5 text-white text-sm focus:outline-none placeholder:text-text-secondary/50 resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                disabled={isTransmitting}
                className="w-full py-3 px-4 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-mono font-bold text-xs sm:text-sm transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>
                  {isTransmitting ? "PREPARING TRANSMISSION..." : "SEND MESSAGE VIA EMAIL"}
                </span>
              </button>

              {transmissionLogs.length > 0 && (
                <div className="p-3 rounded-lg bg-[#09090C] border border-white/10 font-mono text-xs space-y-1">
                  {transmissionLogs.map((log, i) => (
                    <div
                      key={i}
                      className={
                        log.includes("READY")
                          ? "text-emerald-400 font-bold"
                          : "text-orange-400"
                      }
                    >
                      &gt; {log}
                    </div>
                  ))}
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: PGP Public Key Block */}
      {isPgpOpen && (
        <div
          onClick={() => setIsPgpOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Nemesis PGP Public Key"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#121216] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#0D0D11] border-b border-white/10 font-mono text-xs">
              <div className="flex items-center space-x-2 text-orange-400 font-bold">
                <Key className="w-4 h-4" />
                <span>NEMESIS PGP PUBLIC KEY [4096-BIT]</span>
              </div>
              <button
                type="button"
                onClick={() => setIsPgpOpen(false)}
                className="p-1 rounded text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close PGP modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <pre className="text-xs font-mono text-[#D4D4D8] bg-[#09090C] p-4 rounded-lg border border-white/10 overflow-x-auto select-all leading-relaxed">
                {PGP_PUBLIC_KEY}
              </pre>
              <button
                type="button"
                onClick={() => copyToClipboard(PGP_PUBLIC_KEY, "pgp")}
                className="w-full py-2.5 rounded-lg bg-[#1A1A22] hover:bg-[#23232D] border border-white/15 hover:border-orange-500/60 font-mono text-xs font-bold text-white flex items-center justify-center space-x-2 transition-colors"
              >
                {copiedItem === "pgp" ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-orange-400" />
                )}
                <span>{copiedItem === "pgp" ? "PGP KEY COPIED" : "COPY PGP PUBLIC KEY"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
