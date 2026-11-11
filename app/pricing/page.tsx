import { PageLead } from "@/components/sections/heading";
import { LazyCTA } from "@/components/sections/LazySections";
import { Pricing } from "@/components/sections/Pricing";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/pricing", "Start free or upgrade to Premium. Compare Manami's plans, billed monthly or yearly.");

export default function PricingPage() {
  return (
    <>
      <PageLead>
        <Pricing />
      </PageLead>
      <LazyCTA />
    </>
  );
}
