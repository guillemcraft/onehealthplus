import Link from "next/link";
import Image from "next/image";

const footerLinks = [
  { href: "/plans", label: "Our plans" },
  { href: "/about", label: "About us" },
  { href: "/employers", label: "Employers" },
  { href: "/individuals", label: "Individuals" },
  { href: "/brokers", label: "Brokers" },
  { href: "/contact-us", label: "Contact" },
];

const socialLinks = [
  {
    href: "https://www.linkedin.com/company/onehealthplus/",
    label: "LinkedIn",
  },
  {
    href: "https://www.instagram.com/onehealth_plus",
    label: "Instagram",
  },
];

export default function Footer() {
  return (
    <footer className="bg-cream">
      {/* Top CTA Section */}
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary leading-tight">
              Coverage that&apos;s clear.
            </h2>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary leading-tight mt-1">
              Support that feels personal.
            </h2>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary leading-tight mt-1">
              All in one place.
            </h2>
            <div className="flex gap-4 mt-8">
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

          <div className="flex flex-col sm:flex-row gap-10 lg:gap-16">
            {/* Page links */}
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Social + email */}
            <div className="flex flex-col gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="mailto:info@onehealthplus.com"
                className="text-sm text-foreground hover:text-primary transition-colors mt-2"
              >
                info@onehealthplus.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom logo section */}
      <div className="border-t border-gray-200">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-8 flex items-center justify-center">
          <Link href="/">
            <Image
              src="/images/footer-logo.png"
              alt="OneHealth Plus"
              width={300}
              height={60}
              className="h-10 w-auto opacity-80"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}
