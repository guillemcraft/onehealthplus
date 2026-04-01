import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Individual Health Insurance Plans | OneHealth Plus",
  description:
    "Get peace of mind with OneHealth Plus individual plans. Affordable health, dental, and vision coverage designed for freelancers and independent workers.",
};

const features = [
  {
    title: "National PPO Network",
    description:
      "Access a nationwide PPO network with thousands of providers, hospitals, and specialists across the country.",
  },
  {
    title: "See Any Doctor",
    description:
      "Choose the doctors and specialists you trust. No gatekeepers, no hoops to jump through.",
  },
  {
    title: "No Referrals Needed",
    description:
      "Skip the referral process. See a specialist directly whenever you need one.",
  },
  {
    title: "HSA-Compatible Options",
    description:
      "Pair your plan with a Health Savings Account for tax-advantaged savings on medical expenses.",
  },
  {
    title: "$0 Co-Pay Telemedicine",
    description:
      "Talk to a doctor anytime from anywhere with zero co-pay virtual visits, 24/7.",
  },
  {
    title: "Coverage in All 50 States",
    description:
      "Whether you live in California or travel to New York, your coverage goes where you go.",
  },
];

const audiences = [
  "Freelancers & self-employed professionals",
  "Gig workers & 1099 contractors",
  "Early retirees not yet eligible for Medicare",
  "Independent contractors & consultants",
  "Solopreneurs & small business owners of one",
];

export default function IndividualsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium text-primary mb-4 tracking-wide uppercase">
                For Individuals
              </p>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
                Individual Health Insurance
              </h1>
              <p className="text-lg text-foreground/70 mb-8 max-w-lg">
                Whether you&apos;re self-employed, a freelancer, or a 1099
                worker, you deserve the same quality health coverage as any
                corporate employee. OneHealth Plus makes that possible.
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
                src="/images/individuals-hero.jpg"
                alt="Individual health insurance coverage"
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
            OneHealth Plus gives independent workers{" "}
            <strong className="text-foreground font-bold">
              access to the same quality coverage
            </strong>{" "}
            that corporate employees enjoy &mdash; without the corporate job.
            Comprehensive, affordable, and{" "}
            <strong className="text-foreground font-bold">
              designed around your life.
            </strong>
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
            What&apos;s Included
          </h2>
          <p className="text-foreground/70 text-lg mb-12 max-w-2xl">
            Every individual plan comes with these benefits built in.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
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

      {/* Who Is This For */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6">
                Who Is This For?
              </h2>
              <p className="text-foreground/70 text-lg mb-8">
                Our individual plans are built for people who work for
                themselves and need reliable, affordable health coverage.
              </p>
              <div className="space-y-4">
                {audiences.map((item) => (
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
                  You don&apos;t need an employer
                  <br />
                  to get{" "}
                  <span className="text-primary">employer-level benefits.</span>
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
            Ready to take control of your health coverage?
          </h2>
          <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
            Get a personalized quote in minutes. Our team is here to help you
            find the right plan for your needs and budget.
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
