import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ShubInvests – SEBI Registered Research Analyst | Clarity Over Noise',
  description: 'ShubInvests is a SEBI Registered Research Analyst platform focused on structured, research-driven market insights for young and retail investors.',
  keywords: 'SEBI Research Analyst, ShubInvests, equity research, small cap, mid cap, stock market India',
  authors: [{ name: 'Shubham Ganesh Shirkar' }],
  openGraph: {
    title: 'ShubInvests – SEBI Registered Research Analyst',
    description: 'Clarity Over Noise. Research-driven market insights for young and retail investors.',
    type: 'website',
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
