'use client'

import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-primary">
      <header className="bg-secondary border-b border-slate-700 p-4">
        <nav className="flex justify-between items-center max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-accent">🎨 Comic AI</h1>
          <div className="flex gap-4">
            <Link href="/studio" className="btn-primary">Studio</Link>
            <Link href="/gallery" className="btn-secondary">Gallery</Link>
          </div>
        </nav>
      </header>
      <main className="max-w-7xl mx-auto py-20 text-center">
        <h2 className="text-5xl font-bold mb-8">Create Comics with AI</h2>
        <p className="text-xl text-slate-300 mb-8">Generate amazing comic panels with DALL-E 3</p>
        <Link href="/studio" className="btn-primary text-lg px-8 py-3 inline-block">Start Creating</Link>
      </main>
    </div>
  )
}