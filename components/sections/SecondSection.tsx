"use client";

import React from "react";
import Link from "next/link";
import {
  MoveRight,
  Store,
  Scissors,
  Utensils,
  Shirt,
  PartyPopper,
  Smartphone,
  Home,
  HeartPulse,
  BookOpen,
  Car,
  Building2,
  Printer,
  Package,
  Sprout,
  Briefcase,
  Baby,
} from "lucide-react";

const categories = [
  { name: "Hair & Beauty", description: "Hair vendors, salons, barbers, makeup & spa 💇🏽‍♀️", icon: Scissors, color: "#E91E63" }, 
  { name: "Food & Drinks", description: "Restaurants, caterers, snacks, bars & chilled drinks 🍲", icon: Utensils, color: "#FF9800" }, 
  { name: "Fashion & Clothing", description: "Tailors, boutiques, designers & accessories 👗", icon: Shirt, color: "#9C27B0" }, 
  { name: "Events & Entertainment", description: "Photographers, MCs, DJs, decorators, planners 🎉", icon: PartyPopper, color: "#3F51B5" }, 
  { name: "Tech & Gadgets", description: "Phones, laptops, repairs, electronics & accessories 📱", icon: Smartphone, color: "#2196F3" }, 
  { name: "Home Services", description: "Plumbers, electricians, cleaners, carpenters & more 🏡", icon: Home, color: "#4CAF50" }, 
  { name: "Health & Wellness", description: "Pharmacies, trainers, spa, fitness & medical services 🩺", icon: HeartPulse, color: "#F44336" }, 
  { name: "Education & Training", description: "Tutors, skill trainers & online classes 📘", icon: BookOpen, color: "#00BCD4" }, 
  { name: "Automobile Services", description: "Mechanics, car dealers, spare parts & car wash 🚗", icon: Car, color: "#795548" }, 
  { name: "Real Estate & Housing", description: "Agents, shortlets, rentals, property listings 🏠", icon: Building2, color: "#673AB7" }, 
  { name: "Printing & Branding", description: "Custom shirts, designs, signage & business branding 🖨️", icon: Printer, color: "#009688" }, 
  { name: "Logistics & Delivery", description: "Dispatch, courier & delivery services 📦", icon: Package, color: "#607D8B" }, 
  { name: "Agriculture & Farming", description: "Farm produce, suppliers & agro equipment 🌱", icon: Sprout, color: "#8BC34A" }, 
  { name: "Finance & Professional", description: "Lawyers, accountants, consultants & services 💼", icon: Briefcase, color: "#FF5722" }, 
  { name: "Kids & Baby", description: "Baby clothes, toys, daycare & schools 🧸", icon: Baby, color: "#FFC107" }, 
];

export default function SecondSection() {
  return (
    <section className="py-16 relative overflow-hidden">
      {/* Background soft circles */}
      <div className="absolute left-32 top-20 w-[1000px] h-[1000px] bg-[var(--color2)] rounded-full blur-3xl opacity-50"></div>
      <div className="absolute right-32 top-40 w-[1000px] h-[1000px] bg-[var(--color2)] rounded-full blur-3xl opacity-50"></div>
      {/* <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[var(--color1)] rounded-full blur-3xl opacity-10"></div> */}

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Small caption */}
        <div className="flex items-center justify-center mb-2">
          <div className="flex items-center p-2 text-xs w-[300px] rounded-3xl justify-center gap-3 bg-[var(--color3)] ">
            <Store className="text-blue-300" size={15} />
            <p className="text-[var(--color1)] font-bold">Find The Right Fit</p>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Explore Vendors by Category</h2>
          <p className="text-gray-600 mt-2">
            Whatever you need, GoFyndi connects you with verified vendors near you. <br />
            Whatever service you offer, GoFyndi helps customers discover you.
          </p>
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <div
                key={index}
                className="p-4 w-[300px] rounded-2xl border-l-[var(--gray)] border-l border-t border-t-[var(--color1)] bg-white shadow hover:shadow-lg transition-all duration-300 border border-gray-100 text-center"
              >
                {/* Icon */}
                <div className="flex justify-center mb-3">
                  <Icon className="w-10 h-10" style={{ color: cat.color }} />
                </div>

                {/* Category Name */}
                <h3 className="font-semibold text-gray-900">{cat.name}</h3>

                {/* Description */}
                <p className="text-gray-600 mt-2">{cat.description}</p>
              </div>
            );
          })}
        </div>

        {/* Register button */}
        <div className="text-center mt-12 w-[300px] flex items-center justify-center mx-auto">
          <Link
            href={"/vendorspage"}
            className="flex items-center justify-center gap-2 px-6 py-2 rounded-xl font-bold text-sm text-center
              bg-gradient-to-r from-gray-400 via-[var(--color1)] to-[var(--color1)]
              hover:from-[var(--color1)] hover:via-[var(--color1)] hover:to-[var(--color3)]
              transition-all duration-300 ease-in-out shadow-lg"
          >
            <p className="font-bold">Register as Vendors</p>
            <MoveRight className="text-amber-100" />
          </Link>
        </div>
      </div>
    </section>
  );
}
