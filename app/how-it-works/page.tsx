import { PageLead } from "@/components/sections/heading";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { LazyCTA } from "@/components/sections/LazySections";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata(
  "/how-it-works",
  "Record a dream by voice, video or text, get a reflective reading, then keep it private or share it with friends.",
);

export default function HowItWorksPage() {
  return (
    <>
      <PageLead>
        <HowItWorks />
      </PageLead>
      <LazyCTA />
    </>
  );
}
