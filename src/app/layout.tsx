import type { Metadata } from 'next'
import { Barlow_Condensed, DM_Sans } from 'next/font/google'
import './globals.css'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-barlow-condensed',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Thompson Electrical | Bromley Electricians | NICEIC Approved',
  description:
    'Domestic rewiring, consumer unit replacement, EV charger installation and emergency callouts in Bromley, Kent. NICEIC approved. Est. 2008. Call 020 8460 3312.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${barlowCondensed.variable} ${dmSans.variable}`}>
      <body className="font-body bg-brand-black text-brand-paper antialiased">
        {children}
      </body>
    </html>
  )
}
