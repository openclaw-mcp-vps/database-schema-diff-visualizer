import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DB Schema Diff Visualizer — Visualize database changes between environments',
  description: 'Compare database schemas across environments. Instantly see added, removed, and modified tables, columns, indexes, and constraints.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d9cd84c6-bd98-49ed-9a8c-cde56887f736"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
