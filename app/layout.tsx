import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import type { CSSProperties, ReactNode } from 'react'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Enabled Talent Awards Page',
  description: 'Next.js scaffold for the Enabled Talent Awards Page project.',
  icons: {
    icon: '/assets/hero section/enabled logo.svg',
    shortcut: '/assets/hero section/enabled logo.svg',
    apple: '/assets/hero section/enabled logo.svg',
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className} style={{ '--font': inter.style.fontFamily } as CSSProperties}>
        {children}
      </body>
    </html>
  )
}
