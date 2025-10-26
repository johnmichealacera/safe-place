'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Nav } from '@/components/nav'
import { getSessionsForUser, deleteSession } from '@/server/actions/session'

const letterTypes: Record<string, string> = {
  'hurt-someone': 'To Someone I Hurt',
  'hurt-by-someone': 'To Someone Who Hurt Me',
  'younger-self': 'To My Younger Self',
  'free-writing': 'Free Writing',
}

export default function HistoryPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [sessions, setSessions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)

  useEffect(() => {
    if (!session?.user) {
      router.push('/login')
      return
    }

    loadSessions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session])

  const loadSessions = async () => {
    if (!session?.user?.id) return

    const result = await getSessionsForUser(session.user.id as string)
    if (result.success) {
      setSessions(result.sessions)
    }
    setLoading(false)
  }

  const handleDelete = async (sessionId: string) => {
    if (!confirm('Are you sure you want to delete this session? This cannot be undone.')) {
      return
    }

    setDeleting(sessionId)
    const result = await deleteSession(sessionId, session?.user?.id as string)
    
    if (result.success) {
      setSessions(sessions.filter((s) => s.id !== sessionId))
    }
    setDeleting(null)
  }

  const handleExport = (session: any) => {
    const content = `Letter Type: ${letterTypes[session.letterType] || session.letterType}
Date: ${new Date(session.createdAt).toLocaleDateString()}

Content:
${session.content}

${session.reflection ? `Reflection:\n${session.reflection}` : ''}`

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `heartspace-${session.createdAt.toISOString().split('T')[0]}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (loading) {
    return (
      <>
        <Nav />
        <main className="container mx-auto px-4 py-16">
          <div className="text-center">
            <p className="text-sage-600">Loading your sessions...</p>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Nav />
      <main className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-sage-900 mb-4">Your Writing History</h1>
            <p className="text-lg text-sage-600">Your saved sessions are private and secure.</p>
          </div>

          {sessions.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="text-5xl mb-6">📝</div>
              <h2 className="text-2xl font-semibold text-sage-900 mb-4">
                No sessions yet
              </h2>
              <p className="text-sage-600 mb-6">
                Start writing to save your sessions here.
              </p>
              <Link href="/write">
                <Button size="lg">Start Writing</Button>
              </Link>
            </Card>
          ) : (
            <div className="space-y-4">
              {sessions.map((session) => (
                <Card key={session.id} className="p-6 animate-fade-in">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-sage-900 mb-2">
                        {letterTypes[session.letterType] || session.letterType}
                      </h3>
                      <p className="text-sm text-sage-500 mb-4">
                        {new Date(session.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                      <div className="prose max-w-none">
                        <p className="text-sage-700 line-clamp-3 mb-4">
                          {session.content.substring(0, 200)}
                          {session.content.length > 200 ? '...' : ''}
                        </p>
                        {session.reflection && (
                          <div className="bg-warm-50 rounded-lg p-4 mb-4">
                            <p className="text-sm font-medium text-sage-900 mb-2">Reflection:</p>
                            <p className="text-sm text-sage-700">
                              {session.reflection.substring(0, 150)}
                              {session.reflection.length > 150 ? '...' : ''}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => router.push(`/session/${session.id}`)}
                    >
                      View Full
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleExport(session)}
                    >
                      Export
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(session.id)}
                      disabled={deleting === session.id}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      {deleting === session.id ? 'Deleting...' : 'Delete'}
                    </Button>
                  </div>
                </Card>
              ))}
              <div className="mt-8 pt-8 border-t border-warm-200 text-center">
                <Link href="/write">
                  <Button size="lg">Write Again</Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
