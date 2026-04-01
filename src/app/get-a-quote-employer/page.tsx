import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get a Quote - Employer - OneHealth Plus",
  description: "Get a group health insurance quote for your small business from OneHealth Plus.",
};

export default function GetAQuoteEmployerPage() {
  return (
    <>
      <section className="bg-primary py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Get a Quote for Your Team
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Plan options are available for small and large groups. Tell us more about your business.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-3xl px-6 lg:px-12">
          <div className="bg-white rounded-2xl p-8 lg:p-12">
            <h2 className="text-2xl font-bold text-foreground mb-2">Employer Information</h2>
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
                <label className="block text-sm font-medium text-foreground mb-1.5">Company Name *</label>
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
                <label className="block text-sm font-medium text-foreground mb-1.5">Number of Employees *</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm bg-white">
                  <option>2-9</option>
                  <option>10-50</option>
                  <option>50-100</option>
                  <option>100+</option>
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
