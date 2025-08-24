"use client";
import React from "react";
import Logo from "../wayHouse/Logo";
import { NavList } from "../Utility /NavList";
import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export default function NavBar() {
  return (
    <div className="fixed top-0 w-full bg-white shadow-2xs z-50">
      <div className="container mx-auto px-52 ">
        <div className="flex items-center justify-between">
          {/* Left side - Logo + Navigation */}
          <div className="flex items-center">
            <div className="mr-10">
              <Logo />
            </div>

            <div className="flex space-x-6">
              {NavList.map((l, index) => (
                <Link key={index} href={l.href}>
                  <span className="text-gray-700 font-bold text-sm hover:text-[var(--color1)] cursor-pointer">
                    {l.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right side - Auth links */}
          <div className="flex items-center gap-6">
            {/* Show if user is signed OUT */}
            <SignedOut>
              <Link href="/sign-in">
                <span className="text-gray-700 font-bold text-sm hover:text-[var(--color1)] cursor-pointer">
                  Sign in
                </span>
              </Link>

              <Link href="/sign-up">
                <span className="font-bold text-xs  cursor-pointer p-3 px-5 rounded-lg bg-gradient-to-r from-[var(--color1)] to-[var(--color2)] text-gray-600 border-r border-l hover:bg-[var(--color2)] hover:text-[var(--black)]">
                  Come On Board
                </span>
              </Link>
            </SignedOut>

            <div className=" ">
              {/* Show if user is signed IN */}
              <SignedIn>
                <UserButton
                  afterSignOutUrl="/"
                  appearance={{
                    elements: {
                      userButtonAvatarBox:
                        "w-10 h-10 rounded-full border-2 border-[var(--color1)] shadow-md",
                        
                    },
                  }}
                />
              </SignedIn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
