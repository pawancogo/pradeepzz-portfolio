import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/src/index.css'
import { PortfolioDataProvider } from '@/src/contexts/PortfolioDataContext'
import { selectTheme } from '@/src/data/themeConfig'
import { themeToCssVariables } from '@/src/utils/themeCssVars'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: {
    default: 'Portfolio',
    template: '%s | Portfolio',
  },
  description: 'Professional Portfolio - Showcase your skills, experience, and projects',
  keywords: ['portfolio', 'resume', 'cv', 'professional', 'developer', 'designer'],
  authors: [{ name: 'Portfolio' }],
  creator: 'Portfolio',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Portfolio',
    title: 'Portfolio',
    description: 'Professional Portfolio - Showcase your skills, experience, and projects',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio',
    description: 'Professional Portfolio - Showcase your skills, experience, and projects',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const theme = selectTheme(process.env.NEXT_PUBLIC_THEME)

  // Map the current theme config to CSS custom properties on <html>
  // Uses the comprehensive themeToCssVariables function
  const themeStyles = themeToCssVariables(theme) as CSSProperties

  return (
    <html lang="en" className={inter.variable} style={themeStyles}>
      <body className={inter.className} suppressHydrationWarning>
        <PortfolioDataProvider>
          {children}
        </PortfolioDataProvider>
      </body>
    </html>
  )
}
