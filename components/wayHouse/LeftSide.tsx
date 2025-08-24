"use client";
import React from "react";
import { ShieldCheck, Users, Clock, Star } from "lucide-react"; // Lucide icons

export default function FloatingFeatures() {
  const features = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-white" />,
      title: "Trusted Vendors",
      desc: "Verified & reliable vendors near you.",
    },
    {
      icon: <Users className="w-6 h-6 text-white" />,
      title: "Wide Network",
      desc: "Connect with vendors across Nigeria.",
    },
    {
      icon: <Clock className="w-6 h-6 text-white" />,
      title: "24/7 Availability",
      desc: "Vendors ready whenever you need them.",
    },
    {
      icon: <Star className="w-6 h-6 text-white" />,
      title: "Top Rated",
      desc: "Get the best services from rated vendors.",
    },
  ];

  return (
    <div className="relative w-full h-[500px] flex items-center justify-center">
      {features.map((item, index) => (
        <div
          key={index}
          className={`absolute flex items-center gap-4 
            bg-gradient-to-r from-[var(--color1)] to-[var(--color2)] 
            shadow-2xl shadow-[var(--color2)]/40 
            p-4 rounded-2xl w-[220px] hover:scale-105 transition-transform`}
          style={{
            top: `${index * 100}px`, // space them down
            left: index % 2 === 0 ? "-20px" : "40px", // stagger left/right
            transform: `rotate(${index % 2 === 0 ? "-3deg" : "3deg"})`, // rotate
          }}
        >
          <div className="flex items-center justify-center bg-black/20 p-2 rounded-full">
            {item.icon}
          </div>
          <div>
            <h3 className="text-gray-600 font-semibold">{item.title}</h3>
            <p className="text-sm text-white/90">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
