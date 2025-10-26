'use server'

import { prisma } from '@/lib/prisma'
import { openai } from '@/lib/openai'

interface SaveSessionParams {
  sessionId: string
  letterType: string
  content: string
  userId?: string
}

export async function saveSession({
  sessionId,
  letterType,
  content,
  userId,
}: SaveSessionParams) {
  try {
    const session = await prisma.writingSession.create({
      data: {
        id: sessionId,
        userId,
        letterType,
        content,
      },
    })
    return { success: true, session }
  } catch (error) {
    console.error('Error saving session:', error)
    return { success: false, error: 'Failed to save session' }
  }
}

interface GenerateReflectionParams {
  content: string
  letterType: string
}

export async function generateReflection({
  content,
  letterType,
}: GenerateReflectionParams) {
  try {
    const letterTypeContext: Record<string, string> = {
      'hurt-someone': 'this person is expressing regret to someone they hurt',
      'hurt-by-someone': 'this person is expressing pain to someone who hurt them',
      'younger-self': 'this person is writing to their younger self',
      'free-writing': 'this person is engaging in free writing',
    }

    const systemPrompt = `You are a compassionate, wise, and emotionally intelligent counselor. Your role is to provide thoughtful reflections on someone's writing.

Principles:
- Never judge, blame, or try to "fix" the person
- Validate their feelings and the courage it took to express them
- Reflect back what you notice - emotions, intentions, patterns
- Offer gentle insights or questions that encourage self-awareness and self-compassion
- Keep it brief but meaningful (2-4 sentences)
- Use language that is warm, grounded, and human - not spiritually performative

The person is writing ${letterTypeContext[letterType] || 'a personal letter'}.`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: `Here is what they wrote:\n\n${content}\n\nPlease provide a brief, compassionate reflection.`,
        },
      ],
      temperature: 0.7,
      max_tokens: 300,
    })

    const reflection = completion.choices[0]?.message?.content

    if (!reflection) {
      throw new Error('No reflection generated')
    }

    return { success: true, reflection }
  } catch (error) {
    console.error('Error generating reflection:', error)
    return {
      success: false,
      error: 'Failed to generate reflection. Please try again.',
    }
  }
}

export async function updateSessionWithReflection(
  sessionId: string,
  reflection: string
) {
  try {
    const session = await prisma.writingSession.update({
      where: { id: sessionId },
      data: { reflection },
    })
    return { success: true, session }
  } catch (error) {
    console.error('Error updating session:', error)
    return { success: false }
  }
}

export async function getSessionsForUser(userId: string) {
  try {
    const sessions = await prisma.writingSession.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    })
    return { success: true, sessions }
  } catch (error) {
    console.error('Error fetching sessions:', error)
    return { success: false, sessions: [] }
  }
}

export async function deleteSession(sessionId: string, userId: string) {
  try {
    await prisma.writingSession.delete({
      where: {
        id: sessionId,
        userId, // Ensure user can only delete their own sessions
      },
    })
    return { success: true }
  } catch (error) {
    console.error('Error deleting session:', error)
    return { success: false }
  }
}
