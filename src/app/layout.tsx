import type { Metadata } from 'next'
import { Lora } from 'next/font/google'
import './globals.css'

const lora = Lora({ 
  subsets: ['latin'],
  variable: '--font-lora'
})

export const metadata: Metadata = {
  title: 'QuickRatio - Aspect Ratio Calculator',
  description: 'Calculate responsive dimensions and generate CSS code instantly',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${lora.variable} font-serif`}>{children}</body>
    </html>
  )
}