import { PageLead } from "@/components/sections/heading";
import { LazyCTA } from "@/components/sections/LazySections";
import { ReadingShowcase } from "@/components/sections/ReadingShowcase";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata(
  "/readings",
  "One dream, five ways to read it: a summary, spiritual insight, the emotional layer, key symbols and a reflection.",
);

export default function ReadingsPage() {
  return (
    <>
      <PageLead>
        <ReadingShowcase />
      </PageLead>
      <LazyCTA />
    </>
  );
}
