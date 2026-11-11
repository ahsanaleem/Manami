import { PageLead } from "@/components/sections/heading";
import { Features } from "@/components/sections/Features";
import { LazyCTA } from "@/components/sections/LazySections";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata(
  "/features",
  "Voice, video and text capture, a memories journal, a private vault, dream stories, an Islamic symbol dictionary and more.",
);

export default function FeaturesPage() {
  return (
    <>
      <PageLead>
        <Features />
      </PageLead>
      <LazyCTA />
    </>
  );
}
