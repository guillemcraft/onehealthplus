import type { Metadata } from "next";
import PartnerPageTemplate from "@/components/PartnerPageTemplate";

export const metadata: Metadata = {
  title: "NWIDA - OneHealth Plus",
  description:
    "NWIDA members now have access to premium health coverage through OneHealth Plus. Affordable PPO plans for individuals and small businesses.",
};

export default function NwidaPage() {
  return (
    <PartnerPageTemplate
      partnerName="NWIDA"
      partnerLogo="/images/nwida-logo.png"
      heroTitle="Premium Health Coverage for NWIDA Members"
      heroDescription="You trust NWIDA to advocate for you in the industry. Now, we're partnering with OneHealth Plus to bring you access to premium, nationwide PPO health plans — designed for independent professionals, small business owners, and their teams."
      heroImage="/images/partner-board.jpg"
      individualQuoteLink="https://www.enrollonehealth.com/nwida-direct"
      businessQuoteLink="https://www.enrollonehealth.com/nwida-direct"
      speakToSomeoneLink="https://calendly.com/hfuchek-onehealthplus/30min"
    />
  );
}
