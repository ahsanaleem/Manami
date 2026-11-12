"use client";

import { createContext, useContext, type ReactNode } from "react";

// A section's title is an h2 on the home page, and the h1 on the section's own page.
const HeadingContext = createContext<"h1" | "h2">("h2");

/** Wraps the section a page is about, so its title becomes the page's h1. */
export function PageLead({ children }: { children: ReactNode }) {
  return <HeadingContext.Provider value="h1">{children}</HeadingContext.Provider>;
}

export const useHeadingTag = () => useContext(HeadingContext);
