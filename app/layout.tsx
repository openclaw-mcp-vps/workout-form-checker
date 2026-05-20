import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WorkoutFormChecker – AI Analyzes Your Exercise Form',
  description: 'Real-time AI-powered workout form analysis using your phone camera. Get instant feedback on posture and technique for safer, more effective workouts.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d372dc38-f657-48fa-af65-43eedf395ab1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
