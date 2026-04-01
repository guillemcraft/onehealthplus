import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Organization Health Benefits | OneHealth Plus",
  description:
    "Comprehensive health benefits for organizations of all sizes. OneHealth Plus offers flexible group health, dental, vision, and ancillary coverage.",
};

const benefits = [
  {
    title: "Scalable Plan Options",
    description:
      "Whether you have 5 employees or 500, our plans scale with your organization. Flexible designs that grow as you do.",
  },
  {
    title: "Nationwide PPO Network",
    description:
      "Give your team access to 1.3M+ providers across all 50 states with our comprehensive Cigna PPO network.",
  },
  {
    title: "Complete Benefits Suite",
    description:
      "Medical, dental, vision, and ancillary coverage all in one platform. A single solution for your entire benefits program.",
  },
  {
    title: "Dedicated Account Management",
    description:
      "Your organization gets a dedicated account manager who understands your needs and is always just a call away.",
  },
  {
    title: "Simple Administration",
    description:
      "Modern enrollment tools and a streamlined dashboard make managing your organization's benefits effortless.",
  },
  {
    title: "Competitive Pricing",
    description:
      "Group rates that make premium coverage accessible. Fortune 500-level benefits at rates that work for your budget.",
  },
];

const coverageOptions = [
  "PPO medical plans with nationwide coverage",
  "Dental insurance through Equitable",
  "Vision insurance through Guardian",
  "Accident and hospital indemnity plans",
  "Critical illness and life insurance",
  "HSA-compatible plan options",
  "$0 co-pay telemedicine for all members",
  "Mental health and wellness resources",
];

export default function OrgBenefitsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium text-primary mb-4 tracking-wide uppercase">
                For Organizations
              </p>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
                Organization Health Benefits
              </h1>
              <p className="text-lg text-foreground/70 mb-8 max-w-lg">
                Deliver Fortune 500-level health benefits to your organization
                without the Fortune 500 complexity. Comprehensive coverage,
                simple administration, and a partner who cares about your team.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/get-a-quote"
                  className="px-8 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
                >
                  Get a Quote
                </Link>
                <Link
                  href="/contact-us"
                  className="px-8 py-3 text-sm font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                >
                  Talk to Us
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary-bg">
              <Image
                src="/images/homepage-feature-2.jpg"
                alt="Organization health benefits"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <p className="text-2xl lg:text-4xl leading-relaxed text-foreground/80 max-w-4xl">
            Your team is your greatest asset.{" "}
            <strong className="text-foreground font-bold">
              Invest in their well-being
            </strong>{" "}
            with comprehensive health benefits that{" "}
            <strong className="text-foreground font-bold">
              attract, retain, and support
            </strong>{" "}
            the people who power your organization.
          </p>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
            Why Organizations Choose OneHealth Plus
          </h2>
          <p className="text-foreground/70 text-lg mb-12 max-w-2xl">
            Everything you need to provide world-class benefits for your team.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="p-6 rounded-2xl border border-foreground/10 hover:border-primary/30 transition-colors"
              >
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Options */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6">
                Coverage Options
              </h2>
              <p className="text-foreground/70 text-lg mb-8">
                Build a benefits package that fits your organization&apos;s
                needs with our full suite of coverage options.
              </p>
              <div className="space-y-4">
                {coverageOptions.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-foreground/80">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-sm max-w-md">
                <p className="text-2xl lg:text-3xl font-bold text-foreground leading-snug">
                  Benefits your team will{" "}
                  <span className="text-primary">actually use and love.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Ready to elevate your organization&apos;s benefits?
          </h2>
          <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
            Get a customized benefits proposal for your organization. Our team
            will design a package that fits your needs and budget.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/get-a-quote"
              className="px-8 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
            >
              Get a Quote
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
