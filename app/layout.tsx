import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Psicología & Talento | Dra. Ana Calderón',
  description: 'Acompañamiento psicológico profesional para alcanzar tu bienestar emocional y desarrollar todo tu potencial humano. Terapia individual, de pareja, niños y adolescentes en Costa Rica.',
  keywords: ['psicología', 'terapia', 'bienestar emocional', 'Costa Rica', 'psicóloga', 'salud mental', 'desarrollo personal'],
  authors: [{ name: 'Dra. Ana Calderón' }],
  openGraph: {
    title: 'Psicología & Talento | Dra. Ana Calderón',
    description: 'Acompañamiento psicológico profesional para alcanzar tu bienestar emocional y desarrollar todo tu potencial humano.',
    type: 'website',
    locale: 'es_CR',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
