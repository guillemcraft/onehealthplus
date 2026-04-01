"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface PartnerPageProps {
  partnerName: string;
  partnerLogo: string;
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  individualQuoteLink: string;
  businessQuoteLink: string;
  speakToSomeoneLink: string;
}

const individualBenefits = [
  "Access to 1.3M+ providers nationwide",
  "See any doctor — no network restrictions",
  "No referrals needed for specialists",
  "HSA-compatible plan options",
  "$0 co-pay telemedicine, 24/7",
  "Coverage in all 50 states",
];

const businessBenefits = [
  "Fortune 500-level benefits at small business pricing",
  "Attract and retain top talent with competitive coverage",
  "Simple enrollment and plan management platform",
  "Flexible plan designs to fit any budget",
  "Dedicated account manager for your team",
  "Dental, vision, and ancillary add-ons available",
];

const ancillaryCards = [
  {
    title: "Dental Insurance",
    description:
      "Comprehensive dental plans through Equitable with preventive, basic, and major coverage options.",
  },
  {
    title: "Vision Insurance",
    description:
      "Quality vision plans through Guardian covering eye exams, frames, lenses, and contacts.",
  },
  {
    title: "Accident Insurance",
    description:
      "Financial protection for unexpected injuries with lump-sum cash benefits paid directly to you.",
  },
  {
    title: "Hospital Indemnity",
    description:
      "Cash benefits for hospital stays and related expenses to help cover out-of-pocket costs.",
  },
  {
    title: "Critical Illness",
    description:
      "Lump-sum benefit upon diagnosis of a covered critical illness such as cancer, heart attack, or stroke.",
  },
  {
    title: "Life Insurance",
    description:
      "Affordable term and whole life options to protect your family and provide peace of mind.",
  },
];

type TabKey = "individuals" | "business" | "ancillary";

export default function PartnerPageTemplate({
  partnerName,
  partnerLogo,
  heroTitle,
  heroDescription,
  heroImage,
  individualQuoteLink,
  businessQuoteLink,
  speakToSomeoneLink,
}: PartnerPageProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("individuals");

  const tabs: { key: TabKey; label: string }[] = [
    { key: "individuals", label: "Individuals" },
    { key: "business", label: "Small Business" },
    { key: "ancillary", label: "Ancillary" },
  ];

  return (
    <>
      {/* Partner Logos */}
      <section className="bg-white py-8">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex items-center justify-center gap-4 lg:gap-6">
            <Image
              src="/images/logo.svg"
              alt="OneHealth Plus"
              width={160}
              height={40}
              className="h-8 lg:h-10 w-auto"
            />
            <Image
              src="/images/plus.svg"
              alt="+"
              width={24}
              height={24}
              className="h-5 w-5 lg:h-6 lg:w-6"
            />
            <Image
              src={partnerLogo}
              alt={partnerName}
              width={160}
              height={40}
              className="h-8 lg:h-10 w-auto"
            />
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-3xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
                {heroTitle}
              </h1>
              <p className="text-lg text-foreground/70 mb-8 max-w-lg leading-relaxed">
                {heroDescription}
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={individualQuoteLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
                >
                  Get a Quote
                </a>
                <a
                  href={speakToSomeoneLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 text-sm font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                >
                  Speak to Someone
                </a>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={heroImage}
                alt={`${partnerName} partnership with OneHealth Plus`}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tabbed Section */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          {/* Tab buttons */}
          <div className="flex flex-wrap gap-3 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-colors ${
                  activeTab === tab.key
                    ? "bg-primary text-white"
                    : "bg-secondary-bg text-primary hover:bg-primary/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Individuals Tab */}
          {activeTab === "individuals" && (
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-2xl lg:text-4xl font-bold text-foreground mb-4">
                    Quality Individual Medical Coverage
                  </h2>
                  <p className="text-foreground/70 text-lg mb-8 max-w-lg">
                    Comprehensive PPO medical plans designed for individuals,
                    freelancers, and independent professionals. No compromises on
                    quality or access.
                  </p>
                  <ul className="space-y-3 mb-8">
                    {individualBenefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-foreground/80"
                      >
                        <span className="text-primary mt-1 shrink-0">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M13.3 4.3L6 11.6L2.7 8.3"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href={individualQuoteLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
                    >
                      Get an Individual Quote
                    </a>
                    <a
                      href={speakToSomeoneLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-3 text-sm font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                    >
                      Speak to Someone
                    </a>
                  </div>
                </div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary-bg">
                  <Image
                    src="/images/partner-individuals.jpg"
                    alt="Individual medical coverage"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Small Business Tab */}
          {activeTab === "business" && (
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-2xl lg:text-4xl font-bold text-foreground mb-4">
                    Exceptional Benefits for Every Team Size
                  </h2>
                  <p className="text-foreground/70 text-lg mb-8 max-w-lg">
                    Give your employees Fortune 500-level health benefits without
                    the Fortune 500 budget. Flexible group plans designed for
                    small businesses.
                  </p>
                  <ul className="space-y-3 mb-8">
                    {businessBenefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-foreground/80"
                      >
                        <span className="text-primary mt-1 shrink-0">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M13.3 4.3L6 11.6L2.7 8.3"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href={businessQuoteLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
                    >
                      Get a Business Quote
                    </a>
                    <a
                      href={speakToSomeoneLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-3 text-sm font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                    >
                      Speak to Someone
                    </a>
                  </div>
                </div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary-bg">
                  <Image
                    src="/images/partner-business.jpg"
                    alt="Small business health benefits"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Ancillary Tab */}
          {activeTab === "ancillary" && (
            <div>
              <h2 className="text-2xl lg:text-4xl font-bold text-foreground mb-4">
                Flexible Coverage Beyond Medical Plans
              </h2>
              <p className="text-foreground/70 text-lg mb-10 max-w-2xl">
                Round out your benefits package with dental, vision, and
                supplemental coverage options that keep you and your team
                protected.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {ancillaryCards.map((card) => (
                  <div
                    key={card.title}
                    className="p-6 rounded-2xl bg-white border border-foreground/10 hover:border-primary/30 transition-colors"
                  >
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-foreground/70 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href={individualQuoteLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
                >
                  Get a Quote
                </a>
                <a
                  href={speakToSomeoneLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 text-sm font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                >
                  Speak to Someone
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer CTA Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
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
              <div className="flex flex-wrap gap-4 mt-8">
                <a
                  href={individualQuoteLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
                >
                  Get a Quote
                </a>
                <a
                  href={speakToSomeoneLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 text-sm font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                >
                  Speak to Someone
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4 lg:gap-6">
              <Image
                src="/images/logo.svg"
                alt="OneHealth Plus"
                width={140}
                height={36}
                className="h-7 lg:h-9 w-auto"
              />
              <Image
                src="/images/plus.svg"
                alt="+"
                width={20}
                height={20}
                className="h-4 w-4 lg:h-5 lg:w-5"
              />
              <Image
                src={partnerLogo}
                alt={partnerName}
                width={140}
                height={36}
                className="h-7 lg:h-9 w-auto"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
