"use client";

import React from "react";

export default function AmbientGlowAura() {
  return (
    <div
      className="fixed inset-0 pointer-events-none"
      aria-hidden="true"
      style={{
        backgroundColor: "#060608",
        backgroundImage: [
          // Bottom-Right primary warm orange corner gradient
          "radial-gradient(ellipse 52% 48% at 100% 100%, rgba(225, 72, 0, 0.55) 0%, rgba(175, 48, 0, 0.32) 26%, rgba(105, 26, 0, 0.13) 48%, rgba(40, 10, 0, 0.04) 66%, transparent 82%)",
          // Bottom-Left warm burnt-orange corner gradient
          "radial-gradient(ellipse 46% 42% at 0% 100%, rgba(205, 62, 0, 0.46) 0%, rgba(145, 38, 0, 0.24) 28%, rgba(80, 18, 0, 0.09) 50%, transparent 76%)",
          // Top-Left soft ember corner kiss
          "radial-gradient(ellipse 38% 36% at 0% 0%, rgba(155, 48, 0, 0.35) 0%, rgba(92, 24, 0, 0.15) 30%, rgba(36, 8, 0, 0.04) 52%, transparent 74%)",
        ].join(", "),
      }}
    />
  );
}
