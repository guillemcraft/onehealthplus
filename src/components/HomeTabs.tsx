"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const tabs = [
  {
    id: 1,
    label: "Independent Professionals",
    superscript: "1",
    subtitle: "Whether you're self-employed",
    description:
      "You don't have to choose between professional freedom and great benefits. Get health coverage built for those who think outside the employee paradigm.",
    cta: { href: "/individuals", label: "Explore Plans" },
    image: "/images/tab-1.jpg",
  },
  {
    id: 2,
    label: "Small Businesses",
    superscript: "2",
    subtitle: "Part of a small team",
    description:
      "Whether you're a team of one or 50, or anywhere in between, you deserve the peace of mind that comes with premium, nationwide health coverage — at rates that make sense.",
    cta: { href: "/employers", label: "Explore Plans" },
    image: "/images/tab-2.jpg",
  },
  {
    id: 3,
    label: "Solo Entrepreneurs",
    superscript: "3",
    subtitle: "Or growing something on your own",
    description:
      "You don't have to choose between professional freedom and great benefits. Get health coverage built for those who think outside the employee paradigm.",
    cta: { href: "/individuals", label: "Explore Plans" },
    image: "/images/tab-3.png",
  },
];

export default function HomeTabs() {
  const [activeTab, setActiveTab] = useState(0);
  const tab = tabs[activeTab];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section header */}
        <div className="mb-12">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
            Plans for
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground leading-tight">
            Nationwide plans. Fortune 500-level benefits.
          </h2>
        </div>

        {/* Feature list */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-12 text-sm text-foreground/80">
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">•</span>
            Private health plan with a national care network
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">•</span>
            Corporate-level coverage at rates built for your budget
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">•</span>
            Extras like dental, vision, and accident plans
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">•</span>
            Real people to walk you through it all
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">•</span>
            One platform to manage everything
          </li>
        </ul>

        <p className="text-sm text-foreground/60 mb-8">
          Built for 1099s, entrepreneurs, and everyone in between.
        </p>

        {/* "We're not a carrier / We're your guide" */}
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-lg lg:text-xl font-semibold text-foreground">
            We&apos;re not a carrier.
          </h3>
          <h3 className="text-lg lg:text-xl font-semibold text-foreground">
            We&apos;re your guide.
          </h3>
        </div>

        {/* Tab buttons */}
        <div className="flex flex-wrap gap-3 mb-10">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(i)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-colors ${
                activeTab === i
                  ? "bg-primary text-white"
                  : "bg-secondary-bg text-primary hover:bg-primary/10"
              }`}
            >
              <span className="text-xs align-super mr-1">{t.superscript}</span>
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src={tab.image}
              alt={tab.label}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-sm text-primary font-semibold mb-2">
              <sup>{tab.superscript}</sup> {tab.subtitle}
            </p>
            <p className="text-foreground/80 leading-relaxed mb-6">
              {tab.description}
            </p>
            <Link
              href={tab.cta.href}
              className="inline-flex px-6 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
            >
              {tab.cta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
