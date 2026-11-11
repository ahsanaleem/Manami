import { Hero } from "@/components/sections/Hero";
import {
  LazyCTA,
  LazyFAQ,
  LazyFeatures,
  LazyHowItWorks,
  LazyPricing,
  LazyPrivacy,
  LazyReadings,
  LazySocial,
} from "@/components/sections/LazySections";

/** The full tour. Each section also has its own page, which the nav links to. */
export default function Home() {
  return (
    <>
      <Hero />
      <LazyHowItWorks />
      <LazyReadings />
      <LazyFeatures />
      <LazySocial />
      <LazyPrivacy />
      <LazyPricing />
      <LazyFAQ />
      <LazyCTA />
    </>
  );
}
