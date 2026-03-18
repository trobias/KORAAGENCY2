'use client'

import { useEffect, useState, useRef } from 'react'
import { gsap } from 'gsap'
import { Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Para quién', href: '#para-quien' },
  { label: 'Resultados', href: '#resultados' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (navRef.current) {
      gsap.to(navRef.current, {
        backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.85)' : 'rgba(247, 249, 252, 0)',
        backdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
        boxShadow: scrolled 
          ? '0 4px 30px rgba(11, 24, 48, 0.08)' 
          : '0 0 0 rgba(11, 24, 48, 0)',
        borderColor: scrolled ? 'rgba(11, 24, 48, 0.08)' : 'rgba(11, 24, 48, 0)',
        duration: 0.4,
        ease: 'power2.out',
      })
    }
  }, [scrolled])

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl rounded-[2rem] border border-transparent px-6 py-3 transition-all duration-300"
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="relative w-10 h-10">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <circle cx="20" cy="20" r="18" stroke="url(#kora-gradient)" strokeWidth="2.5" className="group-hover:stroke-[#249BFF] transition-colors duration-300" />
                <path
                  d="M12 20C12 20 16 14 20 14C24 14 28 20 28 20C28 20 24 26 20 26C16 26 12 20 12 20Z"
                  stroke="url(#kora-gradient)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:stroke-[#249BFF] transition-colors duration-300"
                />
                <circle cx="20" cy="20" r="3" fill="url(#kora-gradient)" className="group-hover:fill-[#249BFF] transition-colors duration-300" />
                <defs>
                  <linearGradient id="kora-gradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#18D7D1" />
                    <stop offset="1" stopColor="#249BFF" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-[#0B1830]">KORA</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-item-trace text-sm font-medium text-[#5B6B80] hover:text-[#0B1830] transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#contacto"
              className="btn-premium inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#18D7D1] to-[#249BFF] text-white text-sm font-semibold rounded-full"
            >
              Solicitar diagnóstico
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-[#EEF3F8] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-[#0B1830]/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
        <div
          className={`absolute top-20 left-4 right-4 bg-white rounded-[2rem] p-6 shadow-2xl transition-all duration-500 ${
            mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-[#0B1830] hover:text-[#18D7D1] transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-premium mt-4 inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#18D7D1] to-[#249BFF] text-white font-semibold rounded-full"
            >
              Solicitar diagnóstico
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
