import type { Metadata } from 'next'
import './globals.css'
import { Providers } from '@/components/providers'

export const metadata: Metadata = {
  title: 'Heartspace – A Safe Place for Healing',
  description: 'Process your emotions through guided writing, reflection, and gentle healing actions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Providers>
          <div className="min-h-screen bg-gradient-to-b from-warm-50 to-white">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  )
}
