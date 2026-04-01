import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Broker Enrollment - Health Only LP - OneHealth Plus",
  description:
    "Enroll your clients in OneHealth Plus medical-only health plans. Simplified enrollment for brokers focused on medical coverage.",
};

const healthFeatures = [
  {
    title: "Cigna PPO Network",
    description:
      "Access to 1.3M+ providers nationwide. Your clients can see any doctor, any specialist — no referrals needed.",
  },
  {
    title: "Coverage in All 50 States",
    description:
      "National coverage that works wherever your clients live, work, or travel. No geographic restrictions.",
  },
  {
    title: "$0 Telemedicine",
    description:
      "Every plan includes zero co-pay virtual doctor visits, available 24/7/365 for your clients and their families.",
  },
  {
    title: "HSA-Compatible Options",
    description:
      "High-deductible plans that pair with Health Savings Accounts for tax-advantaged savings on medical expenses.",
  },
  {
    title: "Multiple Plan Tiers",
    description:
      "Essential, Enhanced, and Premium tiers so you can match the right plan to each client's needs and budget.",
  },
  {
    title: "Individual & Group Plans",
    description:
      "Plans for solo professionals and small business groups. One platform for all your health-only enrollments.",
  },
];

const enrollmentSteps = [
  {
    number: "01",
    title: "Get Appointed",
    description:
      "Complete our quick broker appointment process. Get access to our quoting and enrollment platform within 24 hours.",
  },
  {
    number: "02",
    title: "Quote Health Plans",
    description:
      "Generate competitive medical-only quotes for your clients in minutes using our streamlined quoting tools.",
  },
  {
    number: "03",
    title: "Submit Enrollment",
    description:
      "Enroll your clients through our digital platform. Fast processing means your clients get coverage quickly.",
  },
];

export default function BrokerEnrollmentHealthOnlyLPPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm font-medium text-primary mb-4 tracking-wide uppercase">
              Health-Only Enrollment
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              Medical Plans Made Simple for Brokers
            </h1>
            <p className="text-lg text-foreground/70 mb-8">
              Focus on what matters most — getting your clients quality medical
              coverage. Our health-only enrollment path streamlines the process
              so you can quote and enroll faster.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/get-a-quote-broker"
                className="px-8 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
              >
                Start Enrolling
              </Link>
              <Link
                href="/contact-us"
                className="px-8 py-3 text-sm font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
              >
                Talk to Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Health Features Grid */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
            What Your Clients Get
          </h2>
          <p className="text-foreground/70 text-lg mb-12 max-w-2xl">
            Premium Cigna PPO medical plans with built-in benefits your clients
            will appreciate.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {healthFeatures.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-2xl bg-white border border-foreground/10 hover:border-primary/30 transition-colors"
              >
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4 text-center">
            How It Works
          </h2>
          <p className="text-foreground/70 text-lg mb-16 max-w-2xl text-center mx-auto">
            Three steps to enroll your clients in quality medical coverage.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {enrollmentSteps.map((step) => (
              <div key={step.number} className="text-center lg:text-left">
                <span className="text-5xl font-bold text-primary/20 block mb-4">
                  {step.number}
                </span>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Prop */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6">
              Why Health-Only?
            </h2>
            <p className="text-foreground/70 text-lg leading-relaxed mb-8">
              Sometimes your clients just need great medical coverage — no
              extras, no complexity. Our health-only enrollment path gives you a
              streamlined quoting and enrollment experience focused exclusively
              on Cigna PPO medical plans. Faster quotes, simpler applications,
              quicker coverage.
            </p>
            <p className="text-foreground/80 text-lg">
              Need to add dental, vision, or ancillary later? Your clients can
              always upgrade through our{" "}
              <Link href="/broker-enrollment-lp" className="text-primary underline hover:no-underline">
                full enrollment path
              </Link>.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Ready to get your clients covered?
          </h2>
          <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
            Start enrolling your clients in premium Cigna PPO medical plans
            today. Fast, simple, and fully supported.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/get-a-quote-broker"
              className="px-8 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
            >
              Start Enrolling
            </Link>
            <Link
              href="/contact-us"
              className="px-8 py-3 text-sm font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
            >
              Talk to Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
