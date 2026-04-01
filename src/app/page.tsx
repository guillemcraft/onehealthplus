import Image from "next/image";
import Link from "next/link";
import HomeTabs from "@/components/HomeTabs";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-12 lg:py-20">
          <div className="text-center mb-8">
            <p className="text-sm font-medium text-foreground/60 mb-4">
              Premium health coverage
            </p>
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
              for individuals, entrepreneurs,
              <br className="hidden lg:block" /> and small businesses.
            </h1>
          </div>

          {/* Hero Image */}
          <div className="relative w-full max-w-4xl mx-auto aspect-[16/9] rounded-2xl overflow-hidden mb-8">
            <Image
              src="/images/hero-graphic.png"
              alt="OneHealth Plus hero"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Hero CTAs */}
          <div className="flex justify-center gap-4">
            <Link
              href="/plans"
              className="px-8 py-3 text-sm font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
            >
              View Our Plans
            </Link>
            <Link
              href="/get-a-quote"
              className="px-8 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Plans For / Tabs Section */}
      <HomeTabs />

      {/* Bold Text Callout */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <p className="text-2xl lg:text-4xl leading-relaxed text-foreground/80 max-w-4xl">
            A modern health benefits solution{" "}
            <strong className="text-foreground font-bold">made</strong> to
            support independent professionals, small businesses, and broker
            networks, designed{" "}
            <strong className="text-foreground font-bold">
              for efficiency, flexibility, and growth.
            </strong>{" "}
            With{" "}
            <strong className="text-foreground font-bold">you</strong> in mind.
          </p>
        </div>
      </section>

      {/* "You don't need a corporate ladder" section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
              You don&apos;t need a corporate ladder
              <br />
              to get world-class benefits.
            </h2>
            <h2 className="text-2xl lg:text-3xl font-bold text-primary">
              You just need
              <br />
              OneHealth Plus.
            </h2>
          </div>

          <p className="text-foreground/70 text-lg mb-8 max-w-3xl">
            From real estate agents and designers to dentists and consultants
          </p>

          <Link
            href="/plans"
            className="inline-flex px-8 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors mb-12"
          >
            View Our Plans
          </Link>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            {[
              "A comprehensive alternative to the ACA marketplace",
              "A competitive solution to community-rated health plans",
              "A simpler option than a PEO, without the extra fees",
              "A more affordable choice across the board",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                <p className="text-sm text-foreground/80">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsCarousel />

      {/* "Health coverage doesn't have to be complicated" */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-square rounded-2xl overflow-hidden max-w-md">
              <Image
                src="/images/homepage-unsplash.jpg"
                alt="Health coverage"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6">
                Health coverage doesn&apos;t have to be complicated.
              </h2>
              <div className="flex items-center gap-4 mb-6">
                <Image
                  src="/images/decorative-1.png"
                  alt=""
                  width={40}
                  height={40}
                  className="w-10 h-10"
                />
                <div>
                  <p className="text-foreground font-medium">
                    We don&apos;t sell plans.
                  </p>
                  <p className="text-foreground/70">
                    We help you find coverage that works for you.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Link
                  href="/contact-us"
                  className="px-6 py-3 text-sm font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                >
                  Talk to Us
                </Link>
                <Link
                  href="/get-a-quote"
                  className="px-6 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { src: "/images/homepage-section.png", alt: "OneHealth lifestyle" },
              { src: "/images/homepage-feature-2.jpg", alt: "OneHealth lifestyle" },
              { src: "/images/lifestyle-photo.jpg", alt: "OneHealth lifestyle" },
              { src: "/images/homepage-gallery.jpg", alt: "OneHealth lifestyle" },
            ].map((img) => (
              <div
                key={img.src}
                className="relative aspect-square rounded-2xl overflow-hidden"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
