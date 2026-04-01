"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const testimonials = [
  {
    name: "Steven Heyers",
    text: "Honest, affordable, and reliable coverage. It's a pleasure to work with a company whose representatives are always available and truly happy to help!",
  },
  {
    name: "Jodi Cahalan",
    text: "Choosing a health plan can be a daunting process, but working with OneHealth Plus was not only an easy process, but it also ended up with us getting a comparable plan to a Cobra offering at half the price.",
  },
  {
    name: "Jennifer Chu",
    text: "OneHealth Plus has been such a blessing for me and my family! Their plans offer incredible value, and we've saved so much compared to other options.",
  },
  {
    name: "Casey Markman",
    text: "Working with OneHealth Plus has been a pleasure – they are so accommodating and thorough! Highly recommend",
  },
  {
    name: "Susan Miller",
    text: "OneHealth Plus's medical plan was the perfect solution for me after I retired and before I was eligible for Medicare benefits. I was grateful to have such quality coverage that allowed me to see all my regular doctors and covered me while I traveled between states.",
  },
  {
    name: "Jeff Barnhouse",
    text: "OneHealth Plus was able to provide an affordable insurance when no other company could even compare. This made it affordable for my company to help with some of my employees cost on insurance.",
  },
];

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, next]);

  const visibleCount = 3;
  const getVisibleTestimonials = () => {
    const items = [];
    for (let i = 0; i < visibleCount; i++) {
      items.push(testimonials[(current + i) % testimonials.length]);
    }
    return items;
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-12">
          Testimonials
        </h2>

        {/* Desktop: show 3 cards */}
        <div className="hidden lg:grid grid-cols-3 gap-8">
          {getVisibleTestimonials().map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className="bg-cream rounded-2xl p-8 flex flex-col"
            >
              <h3 className="text-lg font-bold text-foreground mb-3">
                {t.name}
              </h3>
              <Image
                src="/images/5stars.png"
                alt="5 stars"
                width={120}
                height={24}
                className="h-5 w-auto mb-4"
              />
              <p className="text-sm text-foreground/80 leading-relaxed flex-1">
                {t.text}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile: show 1 card */}
        <div className="lg:hidden">
          <div className="bg-cream rounded-2xl p-8">
            <h3 className="text-lg font-bold text-foreground mb-3">
              {testimonials[current].name}
            </h3>
            <Image
              src="/images/5stars.png"
              alt="5 stars"
              width={120}
              height={24}
              className="h-5 w-auto mb-4"
            />
            <p className="text-sm text-foreground/80 leading-relaxed">
              {testimonials[current].text}
            </p>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrent(i);
                setIsAutoPlaying(false);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                i === current ? "bg-primary" : "bg-primary/20"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
