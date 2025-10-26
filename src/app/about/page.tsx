import { Card } from '@/components/ui/card'
import { Nav } from '@/components/nav'

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-3xl space-y-12">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-sage-900 mb-6">
              About Heartspace
            </h1>
            <p className="text-xl text-sage-600 leading-relaxed">
              A healing web app where emotional safety comes first.
            </p>
          </div>

          <Card variant="soft" className="p-10 animate-fade-in">
            <h2 className="text-2xl font-semibold text-sage-900 mb-4">
              Our Intent
            </h2>
            <p className="text-lg text-sage-700 leading-relaxed mb-4">
              Heartspace was created to provide a safe, non-judgmental space
              for processing emotions through guided writing. We believe that
              everyone deserves a place where they can express themselves freely,
              without pressure, gamification, or performative healing.
            </p>
            <p className="text-lg text-sage-700 leading-relaxed">
              This is not therapy. This is not a replacement for professional
              help. This is simply a quiet room where your feelings matter and
              where you have the freedom to move at your own pace.
            </p>
          </Card>

          <Card className="p-10 animate-fade-in">
            <h2 className="text-2xl font-semibold text-sage-900 mb-4">
              Our Values
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-sage-900 mb-2">
                  Emotional Safety First
                </h3>
                <p className="text-sage-700 leading-relaxed">
                  Your comfort and emotional well-being guide every decision we
                  make in this app. No surprises, no pressure, no triggers.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-sage-900 mb-2">
                  Data Minimalism
                </h3>
                <p className="text-sage-700 leading-relaxed">
                  We collect as little data as possible. Your writing is yours.
                  We never share, sell, or use your content for any purpose
                  other than your own healing.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-sage-900 mb-2">
                  Gentle Guidance Always
                </h3>
                <p className="text-sage-700 leading-relaxed">
                  Every word, every suggestion, every interaction is crafted
                  with compassion and respect for your process. We trust you to
                  know what you need.
                </p>
              </div>
            </div>
          </Card>

          <Card variant="soft" className="p-10 animate-fade-in">
            <h2 className="text-2xl font-semibold text-sage-900 mb-4">
              Privacy & Safety Disclaimer
            </h2>
            <div className="space-y-4 text-sage-700 leading-relaxed">
              <p>
                <strong className="text-sage-900">Your Privacy:</strong> Your
                content is encrypted and stored securely. If you choose not to
                create an account, your writing lives only in your browser&apos;s
                local storage and can be cleared at any time.
              </p>
              <p>
                <strong className="text-sage-900">AI Reflections:</strong> When
                you request a reflection, your content is sent to OpenAI&apos;s
                API to generate a compassionate response. We do not store this
                interaction data permanently or use it for any other purpose.
              </p>
              <p>
                <strong className="text-sage-900">When to Seek Help:</strong>{' '}
                If you&apos;re experiencing thoughts of self-harm or suicide,
                please reach out to a mental health professional, crisis
                helpline, or emergency services immediately. This app is not a
                replacement for professional mental health care.
              </p>
            </div>
          </Card>

          <Card className="p-10 animate-fade-in">
            <h2 className="text-2xl font-semibold text-sage-900 mb-4">
              How This App Works
            </h2>
            <div className="space-y-6">
              <div>
                <div className="text-3xl mb-2">✍️</div>
                <h3 className="text-lg font-semibold text-sage-900 mb-2">
                  Write
                </h3>
                <p className="text-sage-700">
                  Choose from guided letter types or free writing. Your words
                  are automatically saved locally as you type.
                </p>
              </div>
              <div>
                <div className="text-3xl mb-2">💭</div>
                <h3 className="text-lg font-semibold text-sage-900 mb-2">
                  Reflect
                </h3>
                <p className="text-sage-700">
                  Receive a thoughtful, compassionate reflection on your
                  writing. Not counseling, just understanding.
                </p>
              </div>
              <div>
                <div className="text-3xl mb-2">🌱</div>
                <h3 className="text-lg font-semibold text-sage-900 mb-2">
                  Heal
                </h3>
                <p className="text-sage-700">
                  Choose small, gentle healing actions when you&apos;re ready.
                  Or don&apos;t. The choice is always yours.
                </p>
              </div>
            </div>
          </Card>

          <div className="text-center pt-12 text-sage-600 italic">
            <p>
              &quot;You&apos;re safe to express what you truly feel.&quot;
            </p>
            <p className="mt-2">
              No pressure to be ready—take your time.
            </p>
          </div>
        </div>
      </main>
    </>
  )
}
