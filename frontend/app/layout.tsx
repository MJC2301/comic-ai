import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = { title: 'Comic AI', description: 'AI Comic Creator' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}