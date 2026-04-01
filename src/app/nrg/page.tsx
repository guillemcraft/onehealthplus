import type { Metadata } from "next";
import PartnerPageTemplate from "@/components/PartnerPageTemplate";

export const metadata: Metadata = {
  title: "NRG + OneHealth Plus | Affordable Health Plans",
  description:
    "NRG partners now have access to premium health coverage through OneHealth Plus. Affordable PPO plans for individuals and small businesses.",
};

export default function NrgPage() {
  return (
    <PartnerPageTemplate
      partnerName="NRG"
      partnerLogo="/images/nrg-logo.png"
      heroTitle="Premium Health Coverage for NRG Partners"
      heroDescription="NRG has partnered with OneHealth Plus to bring you access to premium, nationwide PPO health plans — designed for independent professionals, small business owners, and their teams. Quality coverage. Clear pricing. Real support."
      heroImage="/images/partner-board.jpg"
      individualQuoteLink="https://www.enrollonehealth.com/nrg-direct"
      businessQuoteLink="https://www.enrollonehealth.com/nrg-direct"
      speakToSomeoneLink="https://calendly.com/hfuchek-onehealthplus/30min"
    />
  );
}
