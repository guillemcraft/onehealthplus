"use client";

import { useState } from "react";
import Image from "next/image";

const tabs = [
  {
    id: 0,
    label: "Dental Insurance",
    image: "/images/dental.png",
    bullets: [
      "Equitable dental coverage",
      "Nationwide network of providers",
      "Basic and preventive care included",
      "Multiple plan options to fit your budget",
      "Individual and family plans available",
    ],
  },
  {
    id: 1,
    label: "Vision Insurance",
    image: "/images/vision.png",
    bullets: [
      "Guardian vision coverage",
      "Nationwide network of providers",
      "Basic and preventive eye care",
      "Prescription eyewear benefits",
      "Multiple plan options available",
    ],
  },
  {
    id: 2,
    label: "Additional Benefits",
    image: "/images/benefits.png",
    bullets: [
      "Accident insurance",
      "Hospital Indemnity coverage",
      "Critical Illness protection",
    ],
  },
];

export default function PlansTabs() {
  const [activeTab, setActiveTab] = useState(0);
  const tab = tabs[activeTab];

  return (
    <div>
      {/* Tab buttons */}
      <div className="flex flex-wrap gap-3 mb-10">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-6 py-3 rounded-full text-sm font-semibold transition-colors ${
              activeTab === t.id
                ? "bg-primary text-white"
                : "bg-secondary-bg text-primary hover:bg-primary/10"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary-bg">
          <Image
            src={tab.image}
            alt={tab.label}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h4 className="text-xl lg:text-2xl font-bold text-foreground mb-4">
            {tab.label}
          </h4>
          <ul className="space-y-3">
            {tab.bullets.map((bullet, i) => (
              <li
                key={i}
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
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
