import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['700', '800'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600'],
})

export const metadata = {
  title: 'MarkeTeam – Chegou seu Momento de Crescer',
  description: 'Agência MarkeTeam – Especialistas em Google Ads e Facebook Ads para negócios locais. Mais de 30 empresas impactadas no Brasil e Equador.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="bg-brand-dark text-white font-body antialiased">
        {children}
      </body>
    </html>
  )
}
