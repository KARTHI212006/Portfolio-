import type { Metadata } from "next";
import CyberpunkPortfolio from "@/components/cyberpunk-portfolio";

export const metadata: Metadata = {
  title: "Cyberpunk VR System Showcase | Karthikeyan S",
  description: "Futuristic high-contrast developer portfolio inspired by cyberpunk VR telemetry.",
};

export default function CyberpunkPage() {
  return <CyberpunkPortfolio />;
}

