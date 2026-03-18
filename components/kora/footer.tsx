'use client'

import { Linkedin, MessageCircle, MapPin } from 'lucide-react'

const footerLinks = {
  servicios: [
    { label: 'Atención + Ventas', href: '#servicios' },
    { label: 'Operación', href: '#servicios' },
    { label: 'Finanzas', href: '#servicios' },
    { label: 'Gestión interna', href: '#servicios' },
    { label: 'Datos + IA', href: '#servicios' },
  ],
  empresa: [
    { label: 'Cómo funciona', href: '#como-funciona' },
    { label: 'Para quién', href: '#para-quien' },
    { label: 'Resultados', href: '#resultados' },
    { label: 'Contacto', href: '#contacto' },
  ],
}

export function Footer() {
  return (
    <footer className="relative bg-[#0B1830] text-white rounded-t-[3rem] overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative">
        {/* Main footer content */}
        <div className="py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Brand column */}
            <div className="lg:col-span-5">
              {/* Logo */}
              <a href="#" className="inline-flex items-center gap-3 mb-6 group">
                <div className="relative w-12 h-12">
                  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <circle cx="20" cy="20" r="18" stroke="url(#kora-footer-gradient)" strokeWidth="2.5" />
                    <path
                      d="M12 20C12 20 16 14 20 14C24 14 28 20 28 20C28 20 24 26 20 26C16 26 12 20 12 20Z"
                      stroke="url(#kora-footer-gradient)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="20" cy="20" r="3" fill="url(#kora-footer-gradient)" />
                    <defs>
                      <linearGradient id="kora-footer-gradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#18D7D1" />
                        <stop offset="1" stopColor="#249BFF" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <span className="text-2xl font-bold tracking-tight">KORA</span>
              </a>

              {/* Description */}
              <p className="text-white/60 leading-relaxed mb-8 max-w-md">
                KORA — Automatización de procesos e inteligencia artificial aplicada
                a empresas. Diseñamos el camino para que tus procesos avancen solos.
              </p>

              {/* Social links */}
              <div className="flex items-center gap-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#18D7D1]/20 hover:text-[#18D7D1] transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#18D7D1]/20 hover:text-[#18D7D1] transition-all duration-300"
                  aria-label="WhatsApp"
                >
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>

            {/* Links columns */}
            <div className="lg:col-span-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-6">
                Servicios
              </h4>
              <ul className="space-y-4">
                {footerLinks.servicios.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/60 hover:text-[#18D7D1] transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-6">
                Empresa
              </h4>
              <ul className="space-y-4">
                {footerLinks.empresa.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/60 hover:text-[#18D7D1] transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact column */}
            <div className="lg:col-span-2">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-6">
                Contacto
              </h4>
              <div className="space-y-4">
                <a
                  href="#"
                  className="flex items-center gap-3 text-white/60 hover:text-[#18D7D1] transition-colors duration-300"
                >
                  <MapPin size={16} />
                  <span>Argentina</span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 text-white/60 hover:text-[#18D7D1] transition-colors duration-300"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-sm text-white/40">
              {new Date().getFullYear()} KORA Agency. Todos los derechos reservados.
            </p>

            {/* Status indicator */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#18D7D1] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#18D7D1]" />
                </span>
                <span className="text-xs font-mono text-white/40 uppercase tracking-wider">
                  Operational Path Active
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
