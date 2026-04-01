import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Individual Medical Health Plans - OneHealth Plus",
  description:
    "Cigna PPO individual medical health plans through OneHealth Plus. Nationwide coverage, any doctor, no referrals, HSA-compatible, $0 telemedicine.",
};

const ppoFeatures = [
  {
    title: "1.3M+ Providers Nationwide",
    description:
      "Access one of the largest PPO networks in the country with over 1.3 million providers, hospitals, and specialists available across all 50 states.",
  },
  {
    title: "See Any Doctor, Anytime",
    description:
      "Choose the doctors and specialists you trust. With a PPO plan, you have the freedom to see any provider — in-network or out-of-network.",
  },
  {
    title: "No Referrals Needed",
    description:
      "Skip the gatekeepers. See a specialist directly whenever you need one — no primary care referral required.",
  },
  {
    title: "HSA-Compatible Plans",
    description:
      "Pair your plan with a Health Savings Account for tax-advantaged savings. Contribute pre-tax dollars to pay for qualified medical expenses.",
  },
  {
    title: "$0 Co-Pay Telemedicine",
    description:
      "Talk to a board-certified doctor anytime from anywhere with zero co-pay virtual visits, available 24/7/365.",
  },
  {
    title: "Coverage in All 50 States",
    description:
      "Whether you live in California, travel to New York, or work remotely from anywhere — your coverage goes where you go.",
  },
];

const planTiers = [
  {
    name: "Essential",
    description:
      "A budget-friendly plan with comprehensive coverage for everyday medical needs. Ideal for healthy individuals who want solid protection.",
  },
  {
    name: "Enhanced",
    description:
      "Balanced coverage with lower deductibles and co-pays. Great for individuals who visit the doctor regularly and want more predictable costs.",
  },
  {
    name: "Premium",
    description:
      "Our most comprehensive plan with the lowest out-of-pocket costs. Perfect for individuals who want maximum coverage and peace of mind.",
  },
];

const idealFor = [
  "Self-employed professionals and freelancers",
  "1099 contractors and gig workers",
  "Early retirees not yet eligible for Medicare",
  "Individuals between jobs seeking quality coverage",
  "Small business owners covering themselves",
  "Anyone looking for an alternative to ACA marketplace plans",
];

export default function IndividualMedicalHealthPlansPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium text-primary mb-4 tracking-wide uppercase">
                Individual Plans
              </p>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
                Individual Medical Health Plans
              </h1>
              <p className="text-lg text-foreground/70 mb-8 max-w-lg">
                Premium Cigna PPO medical plans built for independent
                professionals. Nationwide coverage, real doctors, and the
                flexibility you deserve — all at rates that make sense.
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
                src="/images/homepage-feature.png"
                alt="Individual medical health plans"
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
            You shouldn&apos;t have to choose between{" "}
            <strong className="text-foreground font-bold">
              professional freedom
            </strong>{" "}
            and{" "}
            <strong className="text-foreground font-bold">
              great health coverage.
            </strong>{" "}
            Our Cigna PPO plans give you Fortune 500-level benefits — without
            the corporate job.
          </p>
        </div>
      </section>

      {/* PPO Features Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
            Cigna PPO Plan Features
          </h2>
          <p className="text-foreground/70 text-lg mb-12 max-w-2xl">
            Every individual medical plan includes these built-in benefits.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {ppoFeatures.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-2xl border border-foreground/10 hover:border-primary/30 transition-colors"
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

      {/* Plan Tiers */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4 text-center">
            Choose Your Plan
          </h2>
          <p className="text-foreground/70 text-lg mb-16 max-w-2xl text-center mx-auto">
            Three plan tiers designed to fit different needs and budgets.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {planTiers.map((tier) => (
              <div
                key={tier.name}
                className="bg-white p-8 rounded-2xl shadow-sm border border-foreground/10 hover:border-primary/30 transition-colors"
              >
                <h3 className="text-xl font-bold text-primary mb-3">
                  {tier.name}
                </h3>
                <p className="text-foreground/70 leading-relaxed mb-6">
                  {tier.description}
                </p>
                <Link
                  href="/get-a-quote"
                  className="inline-flex px-6 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
                >
                  Get a Quote
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ideal For Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6">
                Who Is This For?
              </h2>
              <p className="text-foreground/70 text-lg mb-8">
                Our individual medical plans are built for anyone who needs
                reliable, quality health coverage outside of an employer plan.
              </p>
              <div className="space-y-4">
                {idealFor.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-foreground/80">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="bg-cream rounded-2xl p-8 lg:p-12 shadow-sm max-w-md">
                <p className="text-2xl lg:text-3xl font-bold text-foreground leading-snug">
                  The same quality coverage.{" "}
                  <span className="text-primary">
                    Without the corporate strings.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Ready to get covered?
          </h2>
          <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
            Get a personalized quote in minutes. Our team will help you find the
            right Cigna PPO plan for your needs and budget.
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
