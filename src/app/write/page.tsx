'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Nav } from '@/components/nav'
import { useStore } from '@/lib/store'
import { generateId } from '@/lib/utils'

interface LetterType {
  id: string
  title: string
  description: string
  icon: string
  prompt: string
}

const letterTypes: LetterType[] = [
  {
    id: 'hurt-someone',
    title: 'To Someone I Hurt',
    description:
      'Express regret, apologize from the heart, or acknowledge the impact of your actions.',
    icon: '💔',
    prompt:
      'What do you wish you could say to someone you have hurt? Take your time. There is no pressure to be perfect—just honest.',
  },
  {
    id: 'hurt-by-someone',
    title: 'To Someone Who Hurt Me',
    description:
      'Acknowledge the pain they caused. Speak your truth without holding back.',
    icon: '🎭',
    prompt:
      'What have you been holding back? What do you need to say to someone who has hurt you? You are safe here.',
  },
  {
    id: 'younger-self',
    title: 'To My Younger Self',
    description:
      'Offer compassion, wisdom, or comfort to the person you used to be.',
    icon: '🌙',
    prompt:
      'What would you tell your younger self? What did they need to hear but no one told them?',
  },
  {
    id: 'free-writing',
    title: 'Free Writing',
    description: 'Write whatever is on your heart. No structure, no judgment.',
    icon: '💫',
    prompt:
      'Let your thoughts flow freely. There is no right or wrong way to express yourself here.',
  },
]

export default function WritePage() {
  const router = useRouter()
  const { setCurrentSession } = useStore()
  const [selectedType, setSelectedType] = useState<string | null>(null)

  const handleStartWriting = () => {
    if (!selectedType) return

    const type = letterTypes.find((lt) => lt.id === selectedType)
    if (!type) return

    const sessionId = generateId()
    const session = {
      id: sessionId,
      letterType: type.id,
      content: '',
      createdAt: new Date(),
    }

    setCurrentSession(session)
    router.push(`/session/${sessionId}`)
  }

  return (
    <>
      <Nav />
      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-sage-900 mb-4">
              Choose What You Need to Express
            </h1>
            <p className="text-lg text-sage-600 max-w-2xl mx-auto">
              There are no right or wrong choices. Follow your intuition about
              what feels right for you today.
            </p>
          </div>

          <div className="space-y-4 mb-8">
            {letterTypes.map((type, index) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`w-full text-left animate-fade-in ${
                  selectedType === type.id ? 'scale-[1.02]' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card
                  className={`p-6 transition-all duration-300 ${
                    selectedType === type.id
                      ? 'border-2 border-sage-500 shadow-lg bg-warm-50/50'
                      : 'border border-sage-100 hover:border-sage-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">
                      {type.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-sage-900 mb-2">
                        {type.title}
                      </h3>
                      <p className="text-sage-600 leading-relaxed">
                        {type.description}
                      </p>
                    </div>
                    <div
                      className={`flex-shrink-0 w-6 h-6 rounded-full border-2 border-sage-500 transition-all ${
                        selectedType === type.id
                          ? 'bg-sage-500'
                          : 'bg-white'
                      }`}
                    >
                      {selectedType === type.id && (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </button>
            ))}
          </div>

          <div className="text-center animate-fade-in">
            <button
              onClick={handleStartWriting}
              disabled={!selectedType}
              className="inline-flex items-center justify-center rounded-lg bg-sage-600 text-white font-medium px-8 py-4 text-lg transition-all duration-200 hover:bg-sage-700 active:bg-sage-800 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg disabled:shadow-sm"
            >
              Continue
            </button>
            <p className="text-sm text-sage-500 mt-4">
              No pressure to be ready. Take your time.
            </p>
          </div>
        </div>
      </main>
    </>
  )
}
