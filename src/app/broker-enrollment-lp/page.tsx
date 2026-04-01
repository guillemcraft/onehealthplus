import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Broker Enrollment LP - OneHealth Plus",
  description:
    "Streamlined enrollment for brokers. Enroll your clients in OneHealth Plus health, dental, vision, and ancillary plans quickly and easily.",
};

const testimonials = [
  {
    quote:
      "OneHealth Plus has transformed how I serve my clients. The enrollment process is seamless and the plans are competitive.",
    name: "Michael R.",
    role: "Independent Broker, Texas",
  },
  {
    quote:
      "My clients love the PPO network and I love how easy it is to manage everything from one platform.",
    name: "Sarah K.",
    role: "Insurance Agent, Florida",
  },
  {
    quote:
      "The dedicated support team makes all the difference. I feel like I have a real partner, not just another carrier.",
    name: "David L.",
    role: "Benefits Consultant, California",
  },
];

const enrollmentSteps = [
  {
    number: "01",
    title: "Register as a Broker",
    description:
      "Complete our simple broker registration form. Get approved and access your broker dashboard within 24 hours.",
  },
  {
    number: "02",
    title: "Quote Your Clients",
    description:
      "Use our quoting tools to generate competitive proposals for individuals and groups in minutes.",
  },
  {
    number: "03",
    title: "Enroll & Earn",
    description:
      "Submit enrollments through our platform. Your clients get coverage fast, and you earn competitive commissions.",
  },
];

const benefits = [
  "Competitive commission structure",
  "Full suite of products: medical, dental, vision, ancillary",
  "Nationwide Cigna PPO coverage",
  "Dedicated broker support line",
  "Co-branded marketing materials",
  "Real-time enrollment tracking",
  "Online broker portal and dashboard",
  "Fast application-to-coverage turnaround",
];

export default function BrokerEnrollmentLPPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm font-medium text-primary mb-4 tracking-wide uppercase">
              Broker Enrollment
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              Enroll Your Clients in Minutes
            </h1>
            <p className="text-lg text-foreground/70 mb-8">
              OneHealth Plus makes it simple for brokers to offer competitive
              health, dental, vision, and ancillary plans. Fast quoting,
              seamless enrollment, and dedicated support every step of the way.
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

      {/* How It Works */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4 text-center">
            How It Works
          </h2>
          <p className="text-foreground/70 text-lg mb-16 max-w-2xl text-center mx-auto">
            Three simple steps to start enrolling your clients.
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

      {/* Benefits */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6">
                Why Brokers Choose OneHealth Plus
              </h2>
              <p className="text-foreground/70 text-lg mb-8">
                Everything you need to grow your book of business and deliver
                outstanding value to your clients.
              </p>
              <div className="space-y-4">
                {benefits.map((item) => (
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
                  Your clients get better coverage.{" "}
                  <span className="text-primary">You get a better partner.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-12 text-center">
            What Brokers Are Saying
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-white p-8 rounded-2xl shadow-sm border border-foreground/10"
              >
                <p className="text-foreground/80 leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div>
                  <p className="font-bold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-foreground/60">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Ready to start enrolling?
          </h2>
          <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
            Join our broker network and start offering your clients premium
            health coverage with competitive commissions.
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
