import type { Metadata } from "next";
import PartnerPageTemplate from "@/components/PartnerPageTemplate";

export const metadata: Metadata = {
  title: "Ensura + OneHealth Plus | Affordable Health Plans",
  description:
    "Ensura and OneHealth Plus have partnered to deliver Fortune 500 benefits packages for small businesses and individuals nationwide.",
};

export default function EnsuraPage() {
  return (
    <PartnerPageTemplate
      partnerName="Ensura"
      partnerLogo="/images/ensura-logo.png"
      heroTitle="Fortune 500 Benefits Packages for Small Businesses and Individuals"
      heroDescription="Ensura has partnered with OneHealth Plus to deliver premium, nationwide PPO health plans — giving small businesses and individuals access to the same quality coverage that Fortune 500 employees enjoy. Affordable rates. Real support."
      heroImage="/images/partner-board.jpg"
      individualQuoteLink="https://www.enrollonehealth.com/ensura-direct"
      businessQuoteLink="https://www.enrollonehealth.com/ensura-direct"
      speakToSomeoneLink="https://calendly.com/hfuchek-onehealthplus/30min"
    />
  );
}
