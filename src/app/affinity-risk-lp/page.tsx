import type { Metadata } from "next";
import PartnerPageTemplate from "@/components/PartnerPageTemplate";

export const metadata: Metadata = {
  title: "Affinity Risk + OneHealth Plus | Affordable Health Plans",
  description:
    "Affinity Risk and OneHealth Plus have partnered to deliver premium health coverage for business owners and their employees nationwide.",
};

export default function AffinityRiskPage() {
  return (
    <PartnerPageTemplate
      partnerName="Affinity Risk"
      partnerLogo="/images/affinity-risk-logo.png"
      heroTitle="Premium Health Coverage for Business Owners"
      heroDescription="OneHealth connects business owners and their employees with nationwide PPO medical plans, dental, vision, and ancillary coverage — all at rates that make premium benefits accessible. Partnered with Affinity Risk to bring you the best in class."
      heroImage="/images/partner-board.jpg"
      individualQuoteLink="https://www.enrollonehealth.com/affinity-risk-direct"
      businessQuoteLink="https://www.enrollonehealth.com/affinity-risk-direct"
      speakToSomeoneLink="https://calendly.com/hfuchek-onehealthplus/30min"
    />
  );
}
