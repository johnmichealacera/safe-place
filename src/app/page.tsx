import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Nav } from '@/components/nav'

export default function Home() {
  return (
    <>
      <Nav />
      <main className="container mx-auto px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          {/* Hero Section */}
          <div className="text-center mb-20 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-sage-900 mb-6 leading-tight">
              A Safe Place to{' '}
              <span className="text-sage-600">Heal and Reflect</span>
            </h1>
            <p className="text-xl text-sage-600 mb-8 max-w-2xl mx-auto">
              Process your emotions through guided writing. No judgment, no
              pressure. Just a quiet space where your feelings matter.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/write">
                <Button size="lg">
                  Begin Your Healing Journey
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="secondary" size="lg">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>

          {/* How It Works */}
          <div className="space-y-8 mb-20">
            <h2 className="text-3xl font-semibold text-sage-900 text-center mb-12">
              How It Works
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="p-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="text-4xl mb-4">✍️</div>
                <h3 className="text-xl font-semibold text-sage-900 mb-3">
                  Write Freely
                </h3>
                <p className="text-sage-600 leading-relaxed">
                  Choose what you need to express today. You&apos;re safe to be
                  honest, raw, and real.
                </p>
              </Card>

              <Card className="p-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="text-4xl mb-4">💭</div>
                <h3 className="text-xl font-semibold text-sage-900 mb-3">
                  Receive Reflection
                </h3>
                <p className="text-sage-600 leading-relaxed">
                  Get a compassionate, thoughtful reflection that acknowledges
                  your feelings without judgment.
                </p>
              </Card>

              <Card className="p-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <div className="text-4xl mb-4">🌱</div>
                <h3 className="text-xl font-semibold text-sage-900 mb-3">
                  Choose Healing
                </h3>
                <p className="text-sage-600 leading-relaxed">
                  Consider gentle healing actions when you&apos;re ready.
                  There&apos;s no pressure to move faster than you can.
                </p>
              </Card>
            </div>
          </div>

          {/* Values Section */}
          <Card variant="soft" className="p-10">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-semibold text-sage-900 mb-6">
                Privacy & Safety First
              </h2>
              <p className="text-lg text-sage-700 leading-relaxed mb-6">
                Your writing is yours alone. We never share your content with
                anyone. Your healing journey is private, and you control what
                gets saved.
              </p>
              <p className="text-base text-sage-600 italic">
                &quot;You&apos;re safe to express what you truly feel.&quot;
              </p>
            </div>
          </Card>
        </div>
      </main>
    </>
  )
}
