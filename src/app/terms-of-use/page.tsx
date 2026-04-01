import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use - OneHealth Plus",
  description: "Your use of our website is subject to this legal notice.",
};

export default function TermsOfUsePage() {
  return (
    <>
      <section className="bg-primary py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white">Terms of Use</h1>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-3xl px-6 lg:px-12">
          <p className="text-foreground/60 text-sm mb-8">Last updated: January 2026</p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">1. Acceptance of Terms</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these terms, you should not use this website.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">2. Use of Website</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            This website is provided for informational purposes only. The content on this website does not constitute insurance advice, a contract, or a guarantee of coverage. Insurance products, coverage options, and eligibility may vary by provider, state, and individual circumstances.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">3. Accuracy of Information</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            We strive to ensure the accuracy of the information presented on this website. However, we do not warrant or guarantee its completeness or reliability. Plan availability and benefits are subject to change without notice.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">4. Intellectual Property</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            All content on this website, including text, graphics, logos, images, and software, is the property of OneHealth Plus or its content suppliers and is protected by international copyright laws.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">5. Limitation of Liability</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            OneHealth Plus shall not be responsible for any decisions made based on the information provided on this website. For specific details regarding coverage, exclusions, costs, and limitations, please refer to your policy documents or consult with a licensed insurance professional.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">6. Links to Third Parties</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            This website may contain links to third-party websites. These links are provided for convenience only and do not imply endorsement of, or affiliation with, the linked sites. We are not responsible for the content of any linked sites.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">7. Contact</h2>
          <p className="text-foreground/80 leading-relaxed">
            For personalized insurance recommendations, please contact a licensed agent at{" "}
            <a href="mailto:info@onehealthplus.com" className="text-primary hover:underline">info@onehealthplus.com</a>.
          </p>
        </div>
      </section>
    </>
  );
}
