import type { Metadata } from "next";
import PartnerPageTemplate from "@/components/PartnerPageTemplate";

export const metadata: Metadata = {
  title: "Northstead + OneHealth Plus | Affordable Health Plans",
  description:
    "Northstead Insurance has partnered with OneHealth Plus to bring premium health coverage to individuals and small businesses nationwide.",
};

export default function NorthsteadPage() {
  return (
    <PartnerPageTemplate
      partnerName="Northstead Insurance"
      partnerLogo="/images/northstead-logo.png"
      heroTitle="Premium Benefits Packages Built for Individuals and Small Businesses"
      heroDescription="Northstead Insurance has partnered with OneHealth Plus to bring you access to premium, nationwide PPO health plans — designed for independent professionals, small business owners, and their teams. Quality coverage. Clear pricing. Real support."
      heroImage="/images/partner-board.jpg"
      individualQuoteLink="https://www.enrollonehealth.com/northstead-direct"
      businessQuoteLink="https://www.enrollonehealth.com/northstead-direct"
      speakToSomeoneLink="https://calendly.com/hfuchek-onehealthplus/30min"
    />
  );
}
