"use client";

import React, { useState } from "react";
import { RotateCw } from "lucide-react";

interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
  label?: string;
}

/**
 * Interactive 3D flip card preserving the current Clean White / Charcoal / Warm Orange palette.
 */
export default function FlipCard({
  front,
  back,
  className = "min-h-[290px]",
  label = "Toggle card details",
}: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => setFlipped((prev) => !prev);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={label}
      onClick={toggle}
      onKeyDown={handleKeyDown}
      className={`perspective-1200 group cursor-pointer ${className}`}
    >
      <div
        className={`preserve-3d relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        <div
          className={`card-editorial backface-hidden absolute inset-0 flex flex-col justify-between p-6 group-hover:border-[#F07845]/55 ${
            flipped ? "pointer-events-none" : ""
          }`}
        >
          {front}
        </div>

        <div
          className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#F07845]/55 bg-[#FFFFFF] p-6 shadow-editorial-hover ${
            flipped ? "" : "pointer-events-none"
          }`}
        >
          {back}
          <span className="sr-only">
            <RotateCw />
          </span>
        </div>
      </div>
    </div>
  );
}
