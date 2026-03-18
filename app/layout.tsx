import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'KORA Agency | Automatización de procesos e inteligencia artificial para empresas',
  description: 'Diseñamos el camino para que tus procesos avancen solos. Automatización operativa, flujos de trabajo automáticos, bots y agentes IA para empresas.',
  keywords: 'automatización de procesos, inteligencia artificial para empresas, automatización operativa, flujos de trabajo automáticos, automatización empresarial, bots y agentes IA, automatización administrativa y financiera, OCR facturas, automatización para pymes, transformación digital empresarial',
  generator: 'KORA Agency',
  authors: [{ name: 'KORA Agency' }],
  openGraph: {
    title: 'KORA Agency | Automatización de procesos e IA',
    description: 'Diseñamos el camino para que tus procesos avancen solos mediante flujos automáticos y sistemas inteligentes.',
    type: 'website',
    locale: 'es_AR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KORA Agency | Automatización de procesos e IA',
    description: 'Diseñamos el camino para que tus procesos avancen solos mediante flujos automáticos y sistemas inteligentes.',
  },
}

export const viewport: Viewport = {
  themeColor: '#F7F9FC',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-[#F7F9FC] text-[#0B1830] overflow-x-hidden">
        <div className="grain-overlay" aria-hidden="true" />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
