import React from 'react'
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";


export default function page() {
    const userId  = auth();

    // If user is not logged in, redirect to sign-in page
    if (!userId) {
      redirect("/sign-in");}
  return (
    <div>
      well come to the vendors
    </div>
  ) 
}
