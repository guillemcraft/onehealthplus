import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Employer Health Benefits | OneHealth Plus",
  description:
    "Support your employees with comprehensive health benefits. OneHealth Plus offers affordable, flexible group health coverage for small businesses.",
};

const benefits = [
  {
    title: "Attract & Retain Top Talent",
    description:
      "Stand out in the job market by offering competitive health benefits that employees actually want.",
  },
  {
    title: "Affordable Group Rates",
    description:
      "Get access to group pricing that makes comprehensive coverage possible, even for small teams.",
  },
  {
    title: "Easy Enrollment & Management",
    description:
      "A simple, modern platform that makes adding employees, managing plans, and handling changes effortless.",
  },
  {
    title: "One Platform for Everything",
    description:
      "Health, dental, vision, and ancillary benefits all managed in a single, streamlined dashboard.",
  },
  {
    title: "Dental & Vision Add-Ons",
    description:
      "Offer a complete benefits package with optional dental and vision coverage your team will appreciate.",
  },
  {
    title: "Dedicated Support",
    description:
      "Your team gets a dedicated account manager who knows your business and is always a call away.",
  },
];

const steps = [
  {
    number: "01",
    title: "Get a Quote",
    description:
      "Tell us about your team size and needs. We'll provide a tailored quote with multiple plan options in minutes.",
  },
  {
    number: "02",
    title: "Choose Your Plan",
    description:
      "Select the coverage levels and add-ons that work best for your business and budget. We'll guide you through every option.",
  },
  {
    number: "03",
    title: "Enroll Your Team",
    description:
      "We handle the heavy lifting. Your employees get a simple enrollment experience and coverage kicks in fast.",
  },
];

export default function EmployersPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium text-primary mb-4 tracking-wide uppercase">
                For Employers
              </p>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
                Employer Health Benefits
              </h1>
              <p className="text-lg text-foreground/70 mb-8 max-w-lg">
                Give your team Fortune 500-level benefits without the Fortune
                500 budget. OneHealth Plus makes it simple and affordable to
                offer comprehensive health coverage for your small business.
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
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/employers-hero.jpg"
                alt="Employer health benefits for small businesses"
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
            Small businesses are the backbone of America.{" "}
            <strong className="text-foreground font-bold">
              Your employees deserve great benefits
            </strong>{" "}
            &mdash; and you deserve a partner who makes it{" "}
            <strong className="text-foreground font-bold">
              easy, affordable, and stress-free.
            </strong>
          </p>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
            Why Employers Choose OneHealth Plus
          </h2>
          <p className="text-foreground/70 text-lg mb-12 max-w-2xl">
            Everything you need to offer competitive benefits and keep your team
            happy.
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

      {/* How It Works */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4 text-center">
            How It Works
          </h2>
          <p className="text-foreground/70 text-lg mb-16 max-w-2xl text-center mx-auto">
            Getting started is simple. Three steps and your team is covered.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {steps.map((step) => (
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

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Ready to offer your team better benefits?
          </h2>
          <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
            Join hundreds of small businesses already providing world-class
            health coverage through OneHealth Plus.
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
