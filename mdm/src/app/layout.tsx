import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/styles/globals.css'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Nexus MDM - Navigator OS Control Panel',
    template: '%s | Nexus MDM',
  },
  description: 'Navigator OS Control Panel - System Management Dashboard',
  keywords: ['nexus', 'mdm', 'control panel', 'system management'],
  authors: [{ name: 'Nexus Team' }],
  creator: 'Nexus Team',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Nexus MDM - Navigator OS Control Panel',
    description: 'Navigator OS Control Panel - System Management Dashboard',
    siteName: 'Nexus MDM',
  },
  robots: {
    index: false,
    follow: false,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <Toaster
          position="top-right"
          richColors
          closeButton
          toastOptions={{
            duration: 4000,
            style: {
              background: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              color: 'hsl(var(--foreground))',
            },
          }}
        />
      </body>
    </html>
  )
}
