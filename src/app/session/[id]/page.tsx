'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Nav } from '@/components/nav'
import { useStore } from '@/lib/store'
import { generateReflection, updateSessionWithReflection, saveSession } from '@/server/actions/session'
import { saveDraft, loadDraft, clearDraft } from '@/lib/localStorage'
import Link from 'next/link'

const letterPrompts: Record<string, string> = {
  'hurt-someone':
    'What do you wish you could say to someone you have hurt? Take your time. There is no pressure to be perfect—just honest.',
  'hurt-by-someone':
    'What have you been holding back? What do you need to say to someone who has hurt you? You are safe here.',
  'younger-self':
    'What would you tell your younger self? What did they need to hear but no one told them?',
  'free-writing':
    'Let your thoughts flow freely. There is no right or wrong way to express yourself here.',
}

const healingActions = [
  {
    id: 'breathe',
    title: 'Take Three Deep Breaths',
    description:
      'Close your eyes and breathe deeply three times. Notice how your body feels afterward.',
    icon: '🌬️',
  },
  {
    id: 'walk',
    title: 'Go for a Gentle Walk',
    description:
      'Even five minutes outside or around your space can help you process. No rush.',
    icon: '🚶',
  },
  {
    id: 'kindness',
    title: 'Extend Kindness to Yourself',
    description:
      'Do one small, kind thing for yourself today. It could be as simple as making a cup of tea.',
    icon: '☕',
  },
  {
    id: 'rest',
    title: 'Rest Without Guilt',
    description:
      'Give yourself permission to rest. Your healing is important work.',
    icon: '🛏️',
  },
  {
    id: 'gratitude',
    title: 'Find One Thing to Notice',
    description:
      'Look for one small thing around you that brings you a moment of peace or curiosity.',
    icon: '🌿',
  },
  {
    id: 'choice',
    title: 'You Are Free to Choose',
    description:
      'Remember: you don’t have to do anything right now. You can simply let this moment be as it is.',
    icon: '🕊️',
  },
]

interface PageProps {
  params: { id: string }
}

export default function SessionPage({ params }: PageProps) {
  const router = useRouter()
  const { data: session } = useSession()
  const { currentSession, setCurrentSession } = useStore()
  const [content, setContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [reflection, setReflection] = useState<string | null>(null)
  const [showHealing, setShowHealing] = useState(false)
  const [selectedActions, setSelectedActions] = useState<string[]>([])
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const letterType = currentSession?.letterType || ''
  const sessionId = params.id

  useEffect(() => {
    // Load draft if it exists
    const draft = loadDraft()
    if (draft && draft.sessionId === sessionId) {
      setContent(draft.content)
    } else if (currentSession?.content) {
      setContent(currentSession.content)
    }

    // Focus textarea
    textareaRef.current?.focus()
  }, [sessionId, currentSession])

  // Autosave to localStorage
  useEffect(() => {
    if (content && sessionId) {
      saveDraft({
        sessionId,
        letterType: currentSession?.letterType || '',
        content,
        lastSaved: new Date().toISOString(),
      })
    }
  }, [content, sessionId, currentSession?.letterType])

  const handleGenerateReflection = async () => {
    if (!content.trim()) return

    setIsGenerating(true)
    try {
      const result = await generateReflection({
        content,
        letterType,
      })

      if (result.success && result.reflection) {
        setReflection(result.reflection)
        setShowHealing(true)

        // Update session with reflection
        await updateSessionWithReflection(sessionId, result.reflection)
        clearDraft()

        // Auto-save to database if user is logged in
        if (session?.user) {
          await handleSaveToDatabase()
        }
      } else {
        alert(
          result.error || 'Failed to generate reflection. Please try again.'
        )
      }
    } catch (error) {
      console.error('Error generating reflection:', error)
      alert('Something went wrong. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleActionClick = (actionId: string) => {
    setSelectedActions((prev) =>
      prev.includes(actionId)
        ? prev.filter((id) => id !== actionId)
        : [...prev, actionId]
    )
  }

  const handleSaveToDatabase = async () => {
    if (saved || saving || !session?.user) return

    setSaving(true)
    try {
      await saveSession({
        sessionId,
        letterType,
        content,
        userId: session.user.id as string,
      })
      setSaved(true)
    } catch (error) {
      console.error('Error saving to database:', error)
    } finally {
      setSaving(false)
    }
  }

  const getRandomHealingActions = () => {
    const shuffled = [...healingActions].sort(() => 0.5 - Math.random())
    return shuffled.slice(0, 3)
  }

  return (
    <>
      <Nav />
      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-3xl">
          {/* Writing Room */}
          <Card className="p-8 mb-6 animate-fade-in">
            <h1 className="text-3xl font-semibold text-sage-900 mb-6">
              Your Writing Room
            </h1>
            <p className="text-lg text-sage-600 mb-8 leading-relaxed">
              {letterPrompts[letterType] ||
                'Express yourself freely. You are safe here.'}
            </p>

            <Textarea
              ref={textareaRef}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Take your time. There's no rush."
              className="min-h-[400px] text-base leading-relaxed"
            />

            <div className="mt-6 flex justify-between items-center">
              <p className="text-sm text-sage-500">
                {content.length > 0 ? 'Your words are being saved locally' : ''}
              </p>
              <Button
                onClick={handleGenerateReflection}
                disabled={!content.trim() || isGenerating}
                size="lg"
              >
                {isGenerating ? 'Reflecting...' : 'Continue'}
              </Button>
            </div>
          </Card>

          {/* Reflection */}
          {reflection && (
            <Card variant="soft" className="p-8 mb-6 animate-fade-in">
              <h2 className="text-2xl font-semibold text-sage-900 mb-4">
                Reflection
              </h2>
              <p className="text-lg text-sage-700 leading-relaxed whitespace-pre-wrap">
                {reflection}
              </p>
            </Card>
          )}

          {/* Healing Actions */}
          {showHealing && (
            <div className="animate-fade-in">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-semibold text-sage-900 mb-4">
                  Gentle Next Steps
                </h2>
                <p className="text-lg text-sage-600">
                  Consider these small actions when you feel ready. No pressure.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-8">
                {getRandomHealingActions().map((action) => (
                  <button
                    key={action.id}
                    onClick={() => handleActionClick(action.id)}
                    className={`text-left animate-fade-in ${selectedActions.includes(action.id) ? 'scale-[1.02]' : ''}`}
                  >
                    <Card
                      className={`p-6 transition-all duration-300 ${
                        selectedActions.includes(action.id)
                          ? 'border-2 border-sage-500 shadow-lg bg-warm-50/50'
                          : 'border border-sage-100 hover:border-sage-300 hover:shadow-md'
                      }`}
                    >
                      <div className="text-3xl mb-3">{action.icon}</div>
                      <h3 className="text-lg font-semibold text-sage-900 mb-2">
                        {action.title}
                      </h3>
                      <p className="text-sm text-sage-600 leading-relaxed">
                        {action.description}
                      </p>
                    </Card>
                  </button>
                ))}
              </div>

              <div className="flex flex-col items-center gap-4">
                {session?.user && !saved && (
                  <p className="text-sm text-sage-600">
                    Want to save this to your history?
                  </p>
                )}
                <div className="flex gap-3">
                  {session?.user && !saved && (
                    <Button
                      onClick={handleSaveToDatabase}
                      disabled={saving}
                      variant="secondary"
                    >
                      {saving ? 'Saving...' : 'Save to History'}
                    </Button>
                  )}
                  {saved && (
                    <Link href="/history">
                      <Button variant="secondary">View History</Button>
                    </Link>
                  )}
                  <Button
                    variant="ghost"
                    onClick={() => {
                      router.push('/')
                      setCurrentSession(null)
                    }}
                  >
                    Return Home
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
