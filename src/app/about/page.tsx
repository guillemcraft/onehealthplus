import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About OneHealth Plus | Health Coverage Made Simple",
  description:
    "Learn about OneHealth Plus — our mission, founders, and values. We offer top-tier medical, dental, and vision plans for business owners, small businesses, and independent professionals.",
};

const valuePillars = [
  {
    title: "Honesty and Transparency",
    description:
      "We believe in clear, upfront communication — no hidden fees, no fine print surprises.",
  },
  {
    title: "Integrity",
    description:
      "We do the right thing, even when no one is watching. Our word is our bond.",
  },
  {
    title: "Service",
    description:
      "We go above and beyond to make your experience seamless and supportive.",
  },
  {
    title: "Relationships",
    description:
      "We build lasting partnerships rooted in trust, respect, and mutual success.",
  },
  {
    title: "Innovation",
    description:
      "We constantly evolve our platform and approach to stay ahead of the curve.",
  },
  {
    title: "Privacy",
    description:
      "Your personal information is sacred. We protect it with the highest standards.",
  },
  {
    title: "Diversity",
    description:
      "We celebrate differences and are committed to serving people from all walks of life.",
  },
];

const newsArticles = [
  {
    source: "Finance Buzz",
    title: "5 Insurance Agents Share Their Best Money-Saving Tips",
    image: "/images/media-1.png",
    link: "https://financebuzz.com/insurance-agents-tips-saving-money",
  },
  {
    source: "Truemed",
    title: "HSA vs FSA: 2025 Comparison Guide & Chart",
    image: "/images/media-2.png",
    link: "https://www.truemed.com/blog/hsa-vs-fsa",
  },
  {
    source: "Truemed",
    title: "The Ultimate List of 100+ HSA-/FSA-Eligible Expenses",
    image: "/images/media-3.png",
    link: "https://www.truemed.com/blog/hsa-eligible-items",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="max-w-3xl mb-12">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-8">
              What is OneHealth Plus?
            </h1>
            <div className="space-y-3">
              <p className="text-lg lg:text-xl text-foreground/70">
                We&apos;re not a health insurance carrier.
              </p>
              <p className="text-lg lg:text-xl text-foreground/70">
                We&apos;re not the state marketplace.
              </p>
              <p className="text-lg lg:text-xl text-foreground/70">
                And we&apos;re not like any other option out there.
              </p>
            </div>
          </div>
          <div className="relative w-full aspect-[16/7] rounded-2xl overflow-hidden">
            <Image
              src="/images/about-hero.jpg"
              alt="OneHealth Plus team"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Why We Stand Out */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8">
            Why We Stand Out
          </h2>
          <div className="max-w-3xl space-y-6">
            <p className="text-lg text-foreground/80 leading-relaxed">
              OneHealth Plus is on a mission to separate your job title from your
              health benefits. We offer top-tier medical, dental, and vision
              plans at rates that make sense for business owners, small
              businesses, and independent professionals.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              We pair that with an innovative, all-in-one platform to manage your
              benefits and a dedicated team that supports you every step of the
              way. That&apos;s the OneHealth Plus difference.
            </p>
          </div>
        </div>
      </section>

      {/* Meet Our Founders */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
            Meet Our Founders
          </h2>
          <p className="text-lg text-foreground/80 leading-relaxed max-w-3xl mb-12">
            As friends and colleagues who had spent 15 years in the insurance
            industry, Sean and Brian recognized a glaring problem: high-quality,
            affordable health coverage just wasn&apos;t available to people like
            them &mdash; independent professionals, small business owners, and
            self-employed individuals who didn&apos;t have access to
            employer-sponsored plans.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl">
            <div className="text-center">
              <div className="relative w-48 h-48 mx-auto rounded-2xl overflow-hidden mb-4">
                <Image
                  src="/images/sean-ceo.png"
                  alt="Sean Colrick, CEO"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                Sean Colrick
              </h3>
              <p className="text-foreground/60 font-medium">CEO</p>
            </div>
            <div className="text-center">
              <div className="relative w-48 h-48 mx-auto rounded-2xl overflow-hidden mb-4">
                <Image
                  src="/images/brian-coo.png"
                  alt="Brian Miller, COO"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                Brian Miller
              </h3>
              <p className="text-foreground/60 font-medium">COO</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Value Pillars */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-10">
                At OneHealth Plus, our mission is supported and guided by these 7
                value pillars:
              </h2>
              <div className="space-y-6">
                {valuePillars.map((pillar, index) => (
                  <div key={pillar.title} className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">
                        {pillar.title}
                      </h3>
                      <p className="text-foreground/70 mt-1">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:flex flex-col gap-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/images/values-1.png"
                  alt="OneHealth Plus values"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <Image
                    src="/images/values-2.jpg"
                    alt="OneHealth Plus values"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <Image
                    src="/images/values-3.png"
                    alt="OneHealth Plus values"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* In The News */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-10">
            In the news
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsArticles.map((article) => (
              <Link
                key={article.link}
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-sm font-medium text-primary mb-1">
                  {article.source}
                </p>
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-secondary-bg">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8">
                Welcome to a better health coverage experience. We&apos;re so
                glad you&apos;re here.
              </h2>
              <div className="flex gap-4">
                <Link
                  href="/contact-us"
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
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/about-cta.png"
                alt="OneHealth Plus"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
