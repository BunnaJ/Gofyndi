import React from 'react'
import { SignIn } from '@clerk/nextjs'

export default function page() {
  return (
    <div className=' grid place-items-center py-48'>
      <SignIn/>
    </div>
  )
}
