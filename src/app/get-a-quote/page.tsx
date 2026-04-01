import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Get a Quote - OneHealth Plus",
  description:
    "Get a personalized health insurance quote from OneHealth Plus. Plans for individuals, employers, and brokers.",
};

export default function GetAQuotePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Get a Quote
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Plan options are available for individuals, families, and small and
            large groups. Tell us more about what you&apos;re looking for.
          </p>
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-3xl px-6 lg:px-12">
          <div className="bg-white rounded-2xl p-8 lg:p-12">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Tell us about yourself
            </h2>
            <p className="text-foreground/60 text-sm mb-8">
              We&apos;ll get back to you within one business day.
            </p>

            <form className="space-y-6">
              {/* Type selector */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  I am a(n):
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {["Individual", "Employer", "Broker"].map((type) => (
                    <label
                      key={type}
                      className="flex items-center justify-center px-4 py-3 rounded-full border-2 border-gray-200 cursor-pointer hover:border-primary transition-colors text-sm font-medium text-foreground has-[:checked]:bg-primary has-[:checked]:text-white has-[:checked]:border-primary"
                    >
                      <input
                        type="radio"
                        name="type"
                        value={type.toLowerCase()}
                        className="sr-only"
                      />
                      {type}
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Phone *
                </label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  State *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm"
                  placeholder="e.g., New Jersey"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  How many people need coverage?
                </label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm bg-white">
                  <option>Just me</option>
                  <option>Me + spouse</option>
                  <option>Me + children</option>
                  <option>Me + family</option>
                  <option>2-9 employees</option>
                  <option>10-50 employees</option>
                  <option>50+ employees</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Anything else we should know?
                </label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
              >
                Submit
              </button>
            </form>
          </div>

          <p className="text-center text-xs text-foreground/40 mt-6">
            Coverage that&apos;s clear. Support that feels personal.
          </p>
        </div>
      </section>
    </>
  );
}
