import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get a Quote - Broker - OneHealth Plus",
  description: "Get a quote for your client. Plan options for individuals, families, and groups.",
};

export default function GetAQuoteBrokerPage() {
  return (
    <>
      <section className="bg-primary py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Get a Quote for Your Client
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Plan options are available for individuals, families, and small and large groups. Tell us more about what you&apos;re looking for.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-3xl px-6 lg:px-12">
          <div className="bg-white rounded-2xl p-8 lg:p-12">
            <h2 className="text-2xl font-bold text-foreground mb-2">Broker Information</h2>
            <p className="text-foreground/60 text-sm mb-8">We&apos;ll get back to you within one business day.</p>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">First Name *</label>
                  <input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Last Name *</label>
                  <input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Agency Name *</label>
                <input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Email *</label>
                <input type="email" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Phone *</label>
                <input type="tel" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Client Type</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm bg-white">
                  <option>Individual</option>
                  <option>Small Group (2-50)</option>
                  <option>Large Group (50+)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">State *</label>
                <input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Additional Information</label>
                <textarea rows={3} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm resize-none" />
              </div>
              <button type="submit" className="w-full py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors">Submit</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
