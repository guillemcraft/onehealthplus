import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dental Insurance Plans - OneHealth Plus",
  description:
    "Affordable dental insurance plans through Equitable. Preventive, basic, and major dental coverage for individuals, families, and small businesses.",
};

const coverageTypes = [
  {
    title: "Preventive Care",
    description:
      "Routine cleanings, exams, and X-rays covered at 100% in-network. Stay on top of your oral health with no out-of-pocket costs for preventive visits.",
  },
  {
    title: "Basic Services",
    description:
      "Fillings, extractions, and periodontic treatments covered at competitive rates. Get the care you need without worrying about the cost.",
  },
  {
    title: "Major Services",
    description:
      "Crowns, bridges, dentures, and root canals included. Our plans help cover the big-ticket dental work when you need it most.",
  },
  {
    title: "Orthodontia",
    description:
      "Select plans include orthodontic coverage for children and adults, including braces and aligners.",
  },
];

const highlights = [
  "Plans underwritten by Equitable",
  "Nationwide network of dental providers",
  "No waiting periods on preventive care",
  "Individual, family, and group options",
  "Easy online enrollment",
  "Pairs with any OneHealth medical plan",
];

export default function DentalPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium text-primary mb-4 tracking-wide uppercase">
                Dental Coverage
              </p>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
                Dental Insurance Plans
              </h1>
              <p className="text-lg text-foreground/70 mb-8 max-w-lg">
                Comprehensive dental coverage through Equitable — one of
                America&apos;s most trusted insurance carriers. From routine
                cleanings to major procedures, we&apos;ve got your smile covered.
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
                src="/images/dental.png"
                alt="Dental insurance plans"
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
            Good dental health is{" "}
            <strong className="text-foreground font-bold">
              essential to your overall well-being.
            </strong>{" "}
            Our dental plans make it easy to stay on top of your oral health with{" "}
            <strong className="text-foreground font-bold">
              affordable, comprehensive coverage.
            </strong>
          </p>
        </div>
      </section>

      {/* Coverage Types */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
            What&apos;s Covered
          </h2>
          <p className="text-foreground/70 text-lg mb-12 max-w-2xl">
            Our dental plans through Equitable cover a full range of services.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {coverageTypes.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl border border-foreground/10 hover:border-primary/30 transition-colors"
              >
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6">
                Plan Highlights
              </h2>
              <div className="space-y-4">
                {highlights.map((item) => (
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
                  A healthy smile starts with{" "}
                  <span className="text-primary">the right plan.</span>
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
            Ready to add dental coverage?
          </h2>
          <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
            Get a personalized quote in minutes. Pair dental with your medical
            plan for complete coverage.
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
