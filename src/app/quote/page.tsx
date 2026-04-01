import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Quote - OneHealth Plus",
  description: "Get a personalized health insurance quote. Choose your path: Employer, Individual, or Broker.",
};

export default function QuotePage() {
  return (
    <>
      <section className="bg-primary py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Let&apos;s get you a quote.
          </h1>
          <p className="text-white/80 text-lg">
            Tell us which of these best describes you:
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Employer",
                description: "I want to offer health benefits to my team",
                href: "/get-a-quote-employer",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ),
              },
              {
                title: "Individual",
                description: "I need coverage for myself or my family",
                href: "/get-a-quote",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                ),
              },
              {
                title: "Broker",
                description: "I want to offer OneHealth plans to my clients",
                href: "/get-a-quote-broker",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                ),
              },
            ].map((option) => (
              <Link
                key={option.title}
                href={option.href}
                className="flex flex-col items-center p-10 rounded-2xl bg-white hover:shadow-lg transition-shadow text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-secondary-bg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  {option.icon}
                </div>
                <h2 className="text-xl font-bold text-foreground mb-2">
                  {option.title}
                </h2>
                <p className="text-sm text-foreground/60">{option.description}</p>
              </Link>
            ))}
          </div>

          <p className="text-center text-sm text-foreground/50 mt-12">
            Coverage that&apos;s clear. Support that feels personal.
          </p>
        </div>
      </section>
    </>
  );
}
