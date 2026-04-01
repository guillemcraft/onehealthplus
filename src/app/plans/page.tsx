import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PlansTabs from "@/components/PlansTabs";

export const metadata: Metadata = {
  title: "Health Plans | Flexible & Affordable Coverage | OneHealth Plus",
};

const features = [
  "A national network of 1.3 million care providers",
  "The ability to see any doctor, in or out of network",
  "The flexibility to see a specialist without a referral",
  "The option to choose a primary care provider \u2014 or not",
  "Coverage in all 50 states, with no exclusions",
  "8 deductible options, including 2 that are HSA-compatible",
  "$0 co-pay telemedicine",
  "No hidden limits on care or coverage",
  "Rates that make sense",
];

export default function PlansPage() {
  return (
    <>
      {/* Section 1 - Hero */}
      <section className="relative bg-white overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left column */}
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                Our Plans
              </p>
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight mb-8">
                Health Coverage That Meets You Where You Are
              </h1>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 mb-8">
                <Link
                  href="/contact"
                  className="px-8 py-3 text-sm font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                >
                  Talk to Us
                </Link>
                <Link
                  href="/get-a-quote"
                  className="px-8 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
                >
                  Get a Quote
                </Link>
              </div>

              {/* Quick links */}
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/employers"
                  className="px-5 py-2 text-xs font-semibold text-primary bg-secondary-bg rounded-full hover:bg-primary/10 transition-colors"
                >
                  Employers
                </Link>
                <Link
                  href="/brokers"
                  className="px-5 py-2 text-xs font-semibold text-primary bg-secondary-bg rounded-full hover:bg-primary/10 transition-colors"
                >
                  Brokers
                </Link>
                <Link
                  href="/individuals"
                  className="px-5 py-2 text-xs font-semibold text-primary bg-secondary-bg rounded-full hover:bg-primary/10 transition-colors"
                >
                  Individuals
                </Link>
              </div>
            </div>

            {/* Right column - Hero image */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/plans-hero.jpg"
                alt="Health coverage plans"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 - Intro */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <p className="text-2xl lg:text-4xl font-bold text-foreground leading-relaxed max-w-4xl mb-12">
            For the self-employed, the solopreneur, the startup, the small
            business.
          </p>

          <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden mb-12">
            <Image
              src="/images/plans-banner.jpg"
              alt="OneHealth Plus plans banner"
              fill
              className="object-cover"
            />
          </div>

          <div className="max-w-3xl">
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              Until now, you&apos;ve had to settle for second-rate benefits or a
              plan beyond your budget. OneHealth Plus is here to change that.
            </p>
            <p className="text-lg font-semibold text-foreground leading-relaxed">
              The options you want. The support you deserve. The quality you
              won&apos;t find anywhere else.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3 - Major Medical Plan */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="max-w-3xl mb-12">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
              Coverage
            </p>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              Major Medical Plan
            </h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Built on the Cigna PPO network, our major medical plan gives you
              access to one of the largest provider networks in the country
              &mdash; with the freedom and flexibility you&apos;d expect from a
              premium plan.
            </p>
          </div>

          {/* 9 numbered features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {features.map((feature, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 rounded-xl bg-cream"
              >
                <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-primary text-white text-sm font-bold">
                  {i + 1}
                </span>
                <p className="text-foreground/80 text-sm leading-relaxed">
                  {feature}
                </p>
              </div>
            ))}
          </div>

          <p className="text-lg font-semibold text-foreground leading-relaxed max-w-3xl">
            No gimmicks. No surprise restrictions. Just real, reliable health
            coverage that&apos;s there when you need it most.
          </p>
        </div>
      </section>

      {/* Section 4 - Premium Coverage Is Just the Beginning */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground leading-tight mb-8">
              Premium Coverage Is Just the Beginning
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-foreground/80">
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1 shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.3 4.3L6 11.6L2.7 8.3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                Fast, easy enrollment
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1 shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.3 4.3L6 11.6L2.7 8.3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                Superior customer service
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1 shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.3 4.3L6 11.6L2.7 8.3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                One easy-to-use platform
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1 shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.3 4.3L6 11.6L2.7 8.3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                Stable rates year after year
              </li>
            </ul>
          </div>

          {/* Tabbed section */}
          <PlansTabs />
        </div>
      </section>

      {/* Section 5 - CTA */}
      <section className="py-16 lg:py-24 bg-primary">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight mb-8">
            Ready to Take Control of
            <br className="hidden lg:block" /> Your Health Coverage?
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/get-a-quote"
              className="px-8 py-3 text-sm font-semibold text-primary bg-white rounded-full hover:bg-cream transition-colors"
            >
              Get a Quote
            </Link>
            <Link
              href="tel:8003458903"
              className="px-8 py-3 text-sm font-semibold text-white border-2 border-white rounded-full hover:bg-white/10 transition-colors"
            >
              Call Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
