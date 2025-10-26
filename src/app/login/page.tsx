'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Nav } from '@/components/nav'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await signIn('credentials', {
        redirect: false,
        email,
        password,
      })

      if (result?.error) {
        setError('Invalid email or password')
      } else {
        router.push('/history')
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Nav />
      <main className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-md">
          <Card className="p-8 animate-fade-in">
            <h1 className="text-3xl font-semibold text-sage-900 mb-6">
              Sign In
            </h1>
            <p className="text-sage-600 mb-8">
              Sign in to save your writing sessions and view your history.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-sage-900 mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-sage-200 bg-white px-4 py-3 text-base text-sage-900 placeholder:text-sage-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-0 transition-colors duration-200"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-sage-900 mb-2"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-sage-200 bg-white px-4 py-3 text-base text-sage-900 placeholder:text-sage-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-0 transition-colors duration-200"
                  placeholder="••••••••"
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-sage-600">
              <p>
                Don&apos;t have an account?{' '}
                <Link href="/register" className="text-sage-700 font-medium hover:text-sage-900">
                  Create one
                </Link>
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-sage-200">
              <p className="text-sm text-sage-500 text-center">
                You don&apos;t need an account to use Heartspace.{' '}
                <Link href="/write" className="text-sage-700 font-medium hover:text-sage-900">
                  Start writing without signing in
                </Link>
              </p>
            </div>
          </Card>
        </div>
      </main>
    </>
  )
}
