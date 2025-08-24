"use client";

import React from "react";
import Image from "next/image";

export default function ThirdSection() {
  const benefits = [
    {
      title: "Boost Visibility",
      description:
        "Get discovered by thousands of customers searching for vendors in your category.",
    },
    {
      title: "Instant WhatsApp Connection",
      description:
        "Customers can reach you directly on WhatsApp — no middleman, no delays.",
    },
    {
      title: "Verified Trust",
      description:
        "Stand out as a verified vendor and build instant credibility with customers.",
    },
    {
      title: "Business Growth Insights",
      description:
        "Track engagement and performance to make smarter business decisions.",
    },
  ];

  return (
    <section className="py-20 relative bg-gradient-to-r from-[var(--color2)] via-white to-[var(--color2)]">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Right - Benefits */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Key Benefits of Our System for Your Business Efficiency
          </h2>

          <div className="relative border-l-2 border-[var(--color1)] pl-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="mb-10 last:mb-0 relative">
                {/* Number badge */}
                <div className="absolute -left-9 top-0 w-8 h-8 flex items-center justify-center rounded-full bg-[var(--color1)] text-white font-bold shadow">
                  {index + 1}
                </div>
                {/* Content */}
                <h3 className="text-lg font-semibold text-gray-900">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 mt-1">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Left - Image */}
        <div className="relative border p-2 border-[var(--color1)] rounded-3xl bg-white/80 shadow-lg">
          <Image
            src="/market2.PNG" // replace with your own image
            alt="Buying and Selling"
            width={700}
            height={500}
            className="rounded-2xl shadow-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
}
