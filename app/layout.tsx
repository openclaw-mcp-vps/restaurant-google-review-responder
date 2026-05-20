import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ReviewReply AI — Auto-respond to Google Reviews',
  description: 'AI-powered Google review responses for restaurants. Monitor reviews, generate brand-appropriate replies, and post with one click.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6594fefc-a96f-488d-b58b-54ed77f12f86"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
