"use client";

import React from "react";
import Image from "next/image";
import { Quote } from "lucide-react";
import { Star } from "lucide-react";

export default function FourthSection() {
  const reviews = [
    {
      name: "Chioma U.",
      category: "Event Planner",
      image: "/market1.jpg",
      review:
        "GoFyndi has helped me get clients faster! I love how customers can reach me directly on WhatsApp without stress.",
    },
    {
      name: "Tunde A.",
      category: "Electrician",
      image: "/market2.PNG",
      review:
        "I gained trust from new customers immediately after getting verified. This platform is a game-changer for small businesses.",
    },
    {
      name: "Aisha B.",
      category: "Fashion Designer",
      image: "/market1.jpg",
      review:
        "My business visibility doubled! I’ve connected with amazing clients through GoFyndi. Highly recommend!",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative">
      <div className="max-w-7xl mx-auto px-6 text-center">
       {/* Small caption */}
       <div className="flex items-center justify-center mb-2">
          <div className="flex items-center p-2 text-xs w-[300px] rounded-3xl justify-center gap-3 bg-[var(--color3)] ">
            <Star className="text-blue-300" size={15} />
            <p className="text-[var(--color1)] font-bold">what our user say</p>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Trusted by Businesses & Customers Alike</h2>
          <p className="text-gray-600 mt-2">
          Hear directly from vendors and customers who use GoFyndi every day. <br />
          Real stories, real growth, and real connections that build trust.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
           {/* Background soft circles */}
      <div className="absolute left-32 top-20 w-[500px] h-[500px] bg-[var(--color2)] rounded-full blur-3xl opacity-50"></div>
      <div className="absolute right-32 top-40 w-[500px] h-[500px] bg-[var(--color2)] rounded-full blur-3xl opacity-50"></div>
      {/* <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[var(--color1)] rounded-full blur-3xl opacity-10"></div> */}

          {reviews.map((review, index) => (
            <div
              key={index}
              className="relative bg-white rounded-3xl p-3 shadow-xl border border-gray-100 hover:shadow-2xl hover:scale-[1.02] transition transform duration-300"
            >
              {/* Fancy Quote Icon */}
              <div className="absolute -top-5 left-6 bg-[var(--color2)] text-amber-100 p-2 rounded-full shadow-lg">
                <Quote className="w-5 h-5" />
              </div>

              {/* Image */}
              <div className="w-16 h-16 mx-auto rounded-full overflow-hidden border-2 border-[var(--color1)] shadow-md">
                <Image
                  src={review.image}
                  alt={review.name}
                  width={80}
                  height={80}
                  className="object-cover"
                />
              </div>

              {/* Name & Category */}
              <h3 className="mt-5 font-semibold text-xs text-gray-900">
                {review.name}
              </h3>
              <p className="text-xs text-[var(--color1)] font-medium uppercase tracking-wide">
                {review.category}
              </p>

              {/* Review */}
              <p className="text-gray-600 mt-5 leading-relaxed text-xm italic">
                “{review.review}”
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
