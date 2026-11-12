import { PageLead } from "@/components/sections/heading";
import { FAQ } from "@/components/sections/FAQ";
import { LazyCTA } from "@/components/sections/LazySections";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/faq", "Answers to common questions about Manami: privacy, AI readings, Islamic sources, Arabic support and Premium.");

export default function FAQPage() {
  return (
    <>
      <PageLead>
        <FAQ />
      </PageLead>
      <LazyCTA />
    </>
  );
}
