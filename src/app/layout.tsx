import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'BlogPipeline Starter',
  description: 'A beautiful, AI-ready reading experience.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900 antialiased`}>
        <header className="w-full bg-white border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="text-xl font-bold tracking-tight text-indigo-600">
              BlogPipeline
            </div>
            <nav className="flex gap-6">
              <a href="/" className="text-sm font-medium hover:text-indigo-600 transition-colors">Home</a>
              <a href="/studio" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Admin</a>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  )
}
