import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - OneHealth Plus",
  description: "OneHealth Plus privacy policy. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-primary py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white">Privacy Policy</h1>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-3xl px-6 lg:px-12">
          <p className="text-foreground/60 text-sm mb-8">Last updated: January 2026</p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">1. Information We Collect</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            We collect information you provide directly to us, such as when you request a quote, fill out a form, or contact us. This may include your name, email address, phone number, mailing address, and health coverage preferences.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">2. How We Use Your Information</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            We use the information we collect to provide, maintain, and improve our services, process your requests and transactions, send you technical notices and support messages, and respond to your comments and questions.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">3. Information Sharing</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            We do not sell your personal information to third parties. We may share your information with insurance carriers and partners solely for the purpose of providing you with health coverage options and quotes you have requested.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">4. Data Security</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            We take reasonable measures to help protect your personal information from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">5. Cookies and Tracking</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            We use cookies and similar tracking technologies to collect and use personal information about you. We use both session and persistent cookies for purposes including keeping you logged in, understanding how you use our site, and personalizing your experience.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">6. Your Rights</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            You may opt out of receiving promotional communications from us by following the instructions in those messages. You may also request access to, correction of, or deletion of your personal information by contacting us at info@onehealthplus.com.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">7. Contact Us</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">
            If you have any questions about this Privacy Policy, please contact us at:
          </p>
          <p className="text-foreground/80 leading-relaxed">
            OneHealth Plus<br />
            105 White Oak Lane, Suite 200<br />
            Old Bridge, NJ 08857<br />
            <a href="mailto:info@onehealthplus.com" className="text-primary hover:underline">info@onehealthplus.com</a>
          </p>
        </div>
      </section>
    </>
  );
}
