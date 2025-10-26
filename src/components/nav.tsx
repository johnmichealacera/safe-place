'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserMenu } from './user-menu'

export function Nav() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-warm-200 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-2xl font-semibold text-sage-700">
            Heartspace
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/write"
              className={`text-sm font-medium transition-colors hover:text-sage-700 ${
                pathname === '/write' ? 'text-sage-700' : 'text-sage-500'
              }`}
            >
              Write
            </Link>
            <Link
              href="/about"
              className={`text-sm font-medium transition-colors hover:text-sage-700 ${
                pathname === '/about' ? 'text-sage-700' : 'text-sage-500'
              }`}
            >
              About
            </Link>
            <UserMenu />
          </div>
        </div>
      </div>
    </nav>
  )
}
