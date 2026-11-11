"use client";

import { lazy, type ComponentType } from "react";
import { Deferred } from "@/components/motion/Deferred";

// React.lazy rather than next/dynamic: dynamic adds a preload tag for every chunk, which defeats loading on approach.
function deferred<K extends string>(load: () => Promise<Record<K, ComponentType>>, name: K, className?: string) {
  const Component = lazy(() => load().then((m) => ({ default: m[name] as ComponentType })));
  return function DeferredSection() {
    return (
      <Deferred load={load} className={className}>
        <Component />
      </Deferred>
    );
  };
}

/** Sections below the fold. Each one hydrates as it approaches; see <Deferred>. */
// Reserves the pinned scroll length (100svh + PIN_LENGTH in HowItWorks), so the page doesn't jump when it mounts.
export const LazyHowItWorks = deferred(() => import("./HowItWorks"), "HowItWorks", "motion-safe:min-h-[360svh]");
export const LazyReadings = deferred(() => import("./ReadingShowcase"), "ReadingShowcase");
export const LazyFeatures = deferred(() => import("./Features"), "Features");
export const LazySocial = deferred(() => import("./Social"), "Social");
export const LazyPrivacy = deferred(() => import("./Privacy"), "Privacy");
export const LazyPricing = deferred(() => import("./Pricing"), "Pricing");
export const LazyFAQ = deferred(() => import("./FAQ"), "FAQ");
export const LazyCTA = deferred(() => import("./FinalCTA"), "FinalCTA");
export const LazyFooter = deferred(() => import("./Footer"), "Footer");
