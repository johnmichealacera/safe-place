'use client'

import { signOut, useSession } from 'next-auth/react'
import Link from 'next/link'

export function UserMenu() {
  const { data: session } = useSession()

  if (!session) {
    return (
      <div className="flex items-center gap-3">
        <Link
          href="/login"
          className="text-sm font-medium text-sage-600 hover:text-sage-900 transition-colors"
        >
          Sign In
        </Link>
        <Link href="/write">
          <button className="rounded-lg bg-sage-600 text-white px-4 py-2 text-sm font-medium hover:bg-sage-700 transition-colors">
            Start Writing
          </button>
        </Link>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-4">
      <Link
        href="/history"
        className="text-sm font-medium text-sage-600 hover:text-sage-900 transition-colors"
      >
        History
      </Link>
      <span className="text-sm text-sage-500">{session.user?.email}</span>
      <button
        onClick={() => signOut()}
        className="text-sm text-sage-500 hover:text-sage-900 transition-colors"
      >
        Sign Out
      </button>
    </div>
  )
}
