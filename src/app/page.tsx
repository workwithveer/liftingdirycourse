'use client'

import { SignIn, SignUp } from '@clerk/nextjs'
import { useState } from 'react'

export default function Home() {
  const [showSignUp, setShowSignUp] = useState(false)

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-zinc-50 dark:bg-zinc-950">
      <SignIn
        routing="hash"
        signUpUrl="#"
        fallbackRedirectUrl="/dashboard"
        appearance={{
          elements: { footer: { display: 'none' } },
        }}
      />

      <p className="text-sm text-zinc-500">
        Don&apos;t have an account?{' '}
        <button
          onClick={() => setShowSignUp(true)}
          className="font-medium text-zinc-900 underline hover:no-underline dark:text-zinc-100"
        >
          Sign up
        </button>
      </p>

      {showSignUp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowSignUp(false)
          }}
        >
          <div className="relative">
            <button
              onClick={() => setShowSignUp(false)}
              className="absolute -right-3 -top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white text-zinc-600 shadow hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-400"
            >
              ✕
            </button>
            <SignUp routing="hash" signInUrl="/" />
          </div>
        </div>
      )}
    </div>
  )
}
