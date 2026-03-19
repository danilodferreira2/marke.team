'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-brand-dark/95 backdrop-blur-md border-b border-brand-border shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="font-heading font-800 text-2xl tracking-tight">
            <span className="text-gradient">Marke</span>
            <span className="text-white">Team</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
            Página Inicial
          </Link>
          <div className="relative group">
            <button className="text-gray-300 hover:text-white transition-colors text-sm font-medium flex items-center gap-1">
              Serviços
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </button>
            <div className="absolute top-full left-0 mt-2 w-52 bg-brand-card border border-brand-border rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 shadow-xl">
              <Link href="/google-ads-pro" className="block px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-brand-border transition-colors">
                🔍 Google Ads Pro
              </Link>
              <Link href="/facebook-ads-pro" className="block px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-brand-border transition-colors">
                📘 Facebook Ads Pro
              </Link>
            </div>
          </div>
          <Link href="/contato" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
            Contato
          </Link>
        </div>

        {/* CTA */}
        <a
          href="https://api.whatsapp.com/send?phone=551340422264&text=Oi!%20Estava%20no%20Site%20e%20Quero%20saber%20sobre%20a%20consultoria"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-brand-orange text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-500 transition-colors animate-pulse-glow"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Falar no WhatsApp
        </a>

        {/* Mobile burger */}
        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? <path d="M18 6L6 18M6 6l12 12"/> : <path d="M3 12h18M3 6h18M3 18h18"/>}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-brand-card border-t border-brand-border px-6 py-4 space-y-4">
          <Link href="/" className="block text-gray-300 hover:text-white py-2">Página Inicial</Link>
          <Link href="/google-ads-pro" className="block text-gray-300 hover:text-white py-2">Google Ads Pro</Link>
          <Link href="/facebook-ads-pro" className="block text-gray-300 hover:text-white py-2">Facebook Ads Pro</Link>
          <Link href="/contato" className="block text-gray-300 hover:text-white py-2">Contato</Link>
          <a
            href="https://api.whatsapp.com/send?phone=551340422264&text=Oi!%20Estava%20no%20Site%20e%20Quero%20saber%20sobre%20a%20consultoria"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-brand-orange text-white px-5 py-3 rounded-full text-center font-semibold"
          >
            Falar no WhatsApp
          </a>
        </div>
      )}
    </nav>
  )
}
