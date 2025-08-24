"use client";
import React, { useEffect, useState } from "react";
import { MoveRight, Bot, Check } from "lucide-react";
import Link from "next/link";
import FloatingFeatures from "../wayHouse/LeftSide";

const rotatingWords = [
  "Trusted Vendors Only.",
  "Security Assured.",
  "Find Vendors With AI",
  "24/7 Support.",
];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let charIndex = 0;
    let typingInterval: NodeJS.Timeout;

    const typeWord = () => {
      typingInterval = setInterval(() => {
        setDisplayedText(rotatingWords[wordIndex].slice(0, charIndex + 1));
        charIndex++;

        if (charIndex === rotatingWords[wordIndex].length) {
          clearInterval(typingInterval);
          // Wait 1s then move to next word
          setTimeout(() => {
            setWordIndex((prev) => (prev + 1) % rotatingWords.length);
          }, 1000);
        }
      }, 150); // typing speed
    };

    typeWord();

    return () => clearInterval(typingInterval);
  }, [wordIndex]);

  return (
    <div className="">
        {/* <div className="absolute top-0 -z-10 h-full w-full bg-white"><div className="absolute bottom-auto right-auto top-0 h-[500px] w-[600px] -translate-x-[10%] translate-y-[20%] rounded-full bg-[var(--color1)] opacity-40 blur-[130px]"></div></div> */}
      <div className=" container mx-auto px-52 py-2  md:pt-52 flex items-center gap-48">
        <div className="">
          <h1 className="text-4xl md:text-5xl font-bold md:w-[600px] text-gray-900">
            Find Trusted Vendors Effortlessly with GoFyndi
          </h1>

          <p className="mt-4 text-2xl w-[600px] md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color1)] via-pink-500 to-yellow-500 min-h-[2.5rem]">
            {displayedText}
            <span className="animate-pulse bg-[var(--color1)] ">|</span>{" "}
            {/* blinking cursor */}
          </p>
          <p className="mt-4 md:w-[600px] text-gray-700 text-lg">
            GoFyndi helps you discover verified vendors around your location for any service, connect
            with them instantly , and make smarter choices for your
            needs — all in one seamless platform.
          </p>

          <div className="flex items-center gap-4 pt-5">
            <Link
              href={"/vendorspage"}
              className="flex  items-center justify-center gap-2 px-6 py-2 rounded-xl font-bold text-sm text-center
                 bg-gradient-to-r from-gray-400 via-[var(--color1)] to-[var(--color1)]
                 hover:from-[var(--color1)] hover:via-[var(--color1)] hover:to-[var(--color3)]
                 transition-all duration-300 ease-in-out shadow-lg"
            >
              <p className="font-bold">Find Vendors</p>
              <MoveRight className="text-amber-100" />
            </Link>
            <Link
              href={"#"}
              className=" flex items-center gap-2  hover:bg-[var(--color2)] justify-center border text-sm  border-[var(--color1)] px-6 py-2 rounded-xl bg-amber-50 "
            >
              <p className="font-bold "> Find Vendors With AI</p>
              <Bot className="text-sky-500" />
            </Link>
          </div>

          {/* 4 list */}
          <div className=" grid grid-cols-2 mt-7 space-y-3">
            <div className="flex items-center gap-5">
              <div className="bg-[var(--color2)] p-2 rounded-full border border-transparent hover:border-[var(--color1)] hover:scale-105 transition-all duration-300">
              <Check className="text-[var(--color1)]" size={15}/>
              </div>
              <p className="text-[var(--gray)]">Free vendor connections </p>
            </div>
            <div className="flex items-center gap-5">
              <div className="bg-[var(--color2)] p-2 rounded-full border border-transparent hover:border-[var(--color1)] hover:scale-105 transition-all duration-300">
              <Check className="text-[var(--color1)]" size={15}/>
              </div>
              <p className="text-[var(--gray)]">Exclusive tools for businesses & users</p>
            </div>
            <div className="flex items-center gap-5">
              <div className="bg-[var(--color2)] p-2 rounded-full border border-transparent hover:border-[var(--color1)] hover:scale-105 transition-all duration-300">
              <Check className="text-[var(--color1)]" size={15}/>
              </div>
              <p className="text-[var(--gray)]">Free, reliable vendor search</p>
            </div>
            <div className="flex items-center gap-5">
              <div className="bg-[var(--color2)] p-2 rounded-full border border-transparent hover:border-[var(--color1)] hover:scale-105 transition-all duration-300">
              <Check className="text-[var(--color1)]" size={15}/>
              </div>
              <p className="text-[var(--gray)]">Easy to use, easy to trust</p>
            </div>
            
          </div>
        </div>
        {/* second */}
        <div className="shadow-amber-50">
        <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div></div>
          <FloatingFeatures/>
        </div>
      </div>
    </div>
  );
}


