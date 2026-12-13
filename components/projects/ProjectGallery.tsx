"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { ProjectGalleryItem } from "@/data/projects";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ImageOff,
  Terminal,
  Layers,
} from "lucide-react";
import { TacticalAudio } from "@/lib/utils";

interface ProjectGalleryProps {
  projectName: string;
  items: ProjectGalleryItem[];
  selectedIndex?: number;
  onSelectIndex?: (index: number) => void;
}

export default function ProjectGallery({
  projectName,
  items,
  selectedIndex,
  onSelectIndex,
}: ProjectGalleryProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const activeIndex = selectedIndex !== undefined ? selectedIndex : internalIndex;

  const setIndex = useCallback(
    (next: number) => {
      if (items.length === 0) return;
      const normalized = ((next % items.length) + items.length) % items.length;
      if (onSelectIndex) onSelectIndex(normalized);
      else setInternalIndex(normalized);
      TacticalAudio.playKeyClick("down");
    },
    [items.length, onSelectIndex]
  );

  // Keyboard navigation inside lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsLightboxOpen(false);
      } else if (e.key === "ArrowRight") {
        setIndex(activeIndex + 1);
      } else if (e.key === "ArrowLeft") {
        setIndex(activeIndex - 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, activeIndex, setIndex]);

  if (!items || items.length === 0) {
    return null;
  }

  const currentItem = items[activeIndex] ?? items[0];

  return (
    <div id="project-gallery" className="space-y-4">
      {/* Main Featured Viewport */}
      <div
        className="relative rounded-xl border border-white/10 bg-[#111115] overflow-hidden group"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            setIndex(activeIndex + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            setIndex(activeIndex - 1);
          } else if (e.key === "Enter" || e.key === " ") {
            if (!currentItem.isPlaceholder && currentItem.src) {
              e.preventDefault();
              setIsLightboxOpen(true);
            }
          }
        }}
        aria-label={`${projectName} visual gallery`}
      >
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/10 bg-[#0B0B0E] font-mono text-xs">
          <div className="flex items-center space-x-2.5">
            <span className="px-2.5 py-0.5 rounded bg-orange-500/15 border border-orange-500/30 text-orange-400 font-bold tracking-wider uppercase text-xs">
              FIG {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <span className="text-white/50 uppercase text-xs tracking-widest">
              [{currentItem.category}]
            </span>
            <span className="text-white font-semibold truncate max-w-[200px] sm:max-w-md">
              {currentItem.title}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {currentItem.isPlaceholder ? (
              <span className="text-[10px] text-amber-400/90 border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 rounded uppercase tracking-wider">
                PLACEHOLDER SLOT
              </span>
            ) : (
              <button
                type="button"
                onClick={() => {
                  TacticalAudio.playRadarPing();
                  setIsLightboxOpen(true);
                }}
                className="flex items-center space-x-1.5 px-2.5 py-1 rounded bg-white/5 hover:bg-orange-500/20 border border-white/10 hover:border-orange-500/50 text-white/80 hover:text-orange-400 transition-colors"
                aria-label="Enlarge current screenshot"
              >
                <Maximize2 className="w-3 h-3" />
                <span className="text-[10px] uppercase tracking-wider">ENLARGE</span>
              </button>
            )}
          </div>
        </div>

        {/* Media Display Area */}
        <div className="relative aspect-video w-full bg-[#0A0A0D] flex items-center justify-center overflow-hidden">
          {/* Corner crosshairs */}
          <span className="absolute top-2.5 left-3 z-10 text-[10px] font-mono text-white/20 pointer-events-none select-none">
            +
          </span>
          <span className="absolute top-2.5 right-3 z-10 text-[10px] font-mono text-white/20 pointer-events-none select-none">
            +
          </span>
          <span className="absolute bottom-2.5 left-3 z-10 text-[10px] font-mono text-white/20 pointer-events-none select-none">
            +
          </span>
          <span className="absolute bottom-2.5 right-3 z-10 text-[10px] font-mono text-white/20 pointer-events-none select-none">
            +
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentItem.id}
              initial={prefersReducedMotion ? false : { opacity: 0.25 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0.25 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full flex items-center justify-center"
            >
              {currentItem.isPlaceholder || !currentItem.src ? (
                <div className="w-full h-full p-6 sm:p-10 flex flex-col items-center justify-center text-center tactical-blueprint-grid relative">
                  <div className="max-w-lg border border-dashed border-white/20 bg-[#0E0E12]/90 rounded-xl p-6 space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center mx-auto text-orange-500">
                      <ImageOff className="w-5 h-5" />
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-orange-400">
                      IMAGE PLACEHOLDER // SCREENSHOT PENDING CAPTURE
                    </div>
                    <h4 className="text-lg sm:text-xl font-sans font-bold text-white">
                      {currentItem.title}
                    </h4>
                    <p className="text-sm font-sans text-[#D4D4D8] leading-relaxed">
                      {currentItem.caption}
                    </p>
                    {currentItem.placeholderSpec && (
                      <div className="pt-2 border-t border-white/10 font-mono text-xs text-white/60 flex items-center justify-center space-x-1.5">
                        <Terminal className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" />
                        <span>{currentItem.placeholderSpec}</span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    TacticalAudio.playRadarPing();
                    setIsLightboxOpen(true);
                  }}
                  className="w-full h-full flex items-center justify-center cursor-zoom-in focus:outline-none"
                  aria-label={`Open full view of ${currentItem.title}`}
                >
                  <img
                    src={currentItem.src}
                    alt={`${projectName} — ${currentItem.title}`}
                    className="w-full h-full object-contain bg-[#09090C] p-1 sm:p-2 transition-transform duration-300 group-hover:scale-[1.005]"
                  />
                </button>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Left / Right Overlay Controls */}
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex(activeIndex - 1);
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-lg bg-black/80 hover:bg-orange-600 border border-white/15 hover:border-orange-500 text-white/80 hover:text-white transition-all"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex(activeIndex + 1);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-lg bg-black/80 hover:bg-orange-600 border border-white/15 hover:border-orange-500 text-white/80 hover:text-white transition-all"
                aria-label="Next image"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Bottom Caption Bar */}
        <div className="px-4 py-3.5 border-t border-white/10 bg-[#0D0D11] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-sm sm:text-[15px] font-sans text-[#E4E4E7] leading-relaxed">
            {currentItem.caption}
          </p>
          <span className="text-xs font-mono text-white/45 whitespace-nowrap">
            USE ← / → ARROWS TO STEP
          </span>
        </div>
      </div>

      {/* Thumbnail Navigation Strip */}
      {items.length > 1 && (
        <div
          className="flex items-center gap-2.5 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Gallery thumbnails"
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setIndex(idx)}
                className={`relative flex-shrink-0 w-32 sm:w-36 rounded-lg overflow-hidden border text-left transition-all ${
                  isActive
                    ? "border-orange-500 ring-1 ring-orange-500/40 bg-[#18181E]"
                    : "border-white/10 bg-[#111115] opacity-65 hover:opacity-100 hover:border-white/25"
                }`}
              >
                <div className="aspect-video w-full bg-[#09090C] flex items-center justify-center overflow-hidden">
                  {item.isPlaceholder || !item.src ? (
                    <div className="flex flex-col items-center justify-center text-white/30 font-mono text-[9px] p-2">
                      <Layers className="w-3.5 h-3.5 text-orange-500/60 mb-1" />
                      <span>SLOT {String(idx + 1).padStart(2, "0")}</span>
                    </div>
                  ) : (
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  )}
                </div>
                <div className="px-2 py-1.5 border-t border-white/10">
                  <div className="text-[9px] font-mono text-orange-400 uppercase tracking-wider">
                    {String(idx + 1).padStart(2, "0")} // {item.category}
                  </div>
                  <div className="text-[10px] font-sans font-medium text-white truncate">
                    {item.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {isLightboxOpen && !currentItem.isPlaceholder && currentItem.src && (
        <div
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectName} — ${currentItem.title}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full bg-[#121216] border border-white/20 rounded-xl overflow-hidden shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#0B0B0E] font-mono text-xs">
              <div className="flex items-center space-x-3">
                <span className="text-orange-500 font-bold">
                  [{String(activeIndex + 1).padStart(2, "0")}/
                  {String(items.length).padStart(2, "0")}]
                </span>
                <span className="text-white font-semibold">{currentItem.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close enlarged view"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Image Canvas */}
            <div className="relative bg-[#08080A] flex items-center justify-center max-h-[75vh] p-3 sm:p-5">
              <img
                src={currentItem.src}
                alt={`${projectName} — ${currentItem.title}`}
                className="max-h-[68vh] w-auto max-w-full object-contain rounded border border-white/10"
              />
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setIndex(activeIndex - 1)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-lg bg-black/85 hover:bg-orange-600 border border-white/20 text-white transition-colors"
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIndex(activeIndex + 1)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-lg bg-black/85 hover:bg-orange-600 border border-white/20 text-white transition-colors"
                    aria-label="Next screenshot"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Modal Caption */}
            <div className="px-4 py-3 border-t border-white/10 bg-[#0D0D11] text-xs font-sans text-text-secondary flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>{currentItem.caption}</span>
              <span className="font-mono text-[10px] text-white/40">
                ESC TO CLOSE // ← → TO NAVIGATE
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
