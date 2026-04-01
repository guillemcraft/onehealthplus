import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Health Insurance for Brokers | Partner with OneHealth Plus",
  description:
    "Partner with OneHealth Plus to deliver affordable, flexible health coverage solutions for your clients. Simple broker support and nationwide plans.",
};

const partnerReasons = [
  {
    title: "Competitive Products",
    description:
      "Offer your clients plans that compete with the best in the market, from PPO networks to HSA-compatible options.",
  },
  {
    title: "Dedicated Account Management",
    description:
      "Get a dedicated account manager who understands your book of business and helps you close deals faster.",
  },
  {
    title: "Fast Quoting",
    description:
      "Generate quotes in minutes, not days. Our streamlined quoting tools let you respond to clients quickly.",
  },
  {
    title: "Easy Enrollment",
    description:
      "A modern enrollment experience that makes onboarding clients and their employees simple and painless.",
  },
  {
    title: "Marketing Support",
    description:
      "Access co-branded materials, sales collateral, and marketing resources to help you grow your business.",
  },
];

const features = [
  "Nationwide PPO coverage across all 50 states",
  "Dental, vision, and ancillary options",
  "Simple, transparent commission structure",
  "Dedicated broker support line",
  "Online portal for managing your book of business",
  "Competitive rates for groups of all sizes",
];

export default function BrokersPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium text-primary mb-4 tracking-wide uppercase">
                For Brokers
              </p>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
                Partner With Us
              </h1>
              <p className="text-lg text-foreground/70 mb-8 max-w-lg">
                Join a growing network of brokers who trust OneHealth Plus to
                deliver affordable, flexible health coverage for their clients.
                Competitive commissions, dedicated support, and products your
                clients will love.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/get-a-quote"
                  className="px-8 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
                >
                  Become a Partner
                </Link>
                <Link
                  href="/contact-us"
                  className="px-8 py-3 text-sm font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/brokers-hero.jpg"
                alt="Broker partnership with OneHealth Plus"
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
            We believe in{" "}
            <strong className="text-foreground font-bold">
              empowering brokers
            </strong>{" "}
            with the tools, products, and support they need to{" "}
            <strong className="text-foreground font-bold">
              grow their business
            </strong>{" "}
            and deliver real value to their clients.
          </p>
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
            Why Partner With OneHealth Plus?
          </h2>
          <p className="text-foreground/70 text-lg mb-12 max-w-2xl">
            We make it easy for you to win more business and keep your clients
            happy.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {partnerReasons.map((reason) => (
              <div
                key={reason.title}
                className="p-6 rounded-2xl border border-foreground/10 hover:border-primary/30 transition-colors"
              >
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6">
                What You Get as a Partner
              </h2>
              <p className="text-foreground/70 text-lg mb-8">
                Everything you need to serve your clients with confidence.
              </p>
              <div className="space-y-4">
                {features.map((item) => (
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
                  Your success is{" "}
                  <span className="text-primary">our success.</span>
                </p>
                <p className="text-foreground/70 mt-4">
                  We invest in our broker relationships because we know that
                  when you grow, we grow together.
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
            Ready to grow your business with OneHealth Plus?
          </h2>
          <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
            Join our broker network today and start offering your clients
            better health coverage with better support.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/get-a-quote"
              className="px-8 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
            >
              Become a Partner
            </Link>
            <Link
              href="/contact-us"
              className="px-8 py-3 text-sm font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
