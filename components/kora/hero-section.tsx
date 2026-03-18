'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ArrowRight, Play } from 'lucide-react'
import { OperationalPathEngine } from './operational-path-engine'

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const eyebrowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 }
      )
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1 },
          '-=0.4'
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.4'
        )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-[#18D7D1]/5 to-[#249BFF]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-[#249BFF]/5 to-[#2563FF]/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left side - Content */}
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div
              ref={eyebrowRef}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#18D7D1]/10 to-[#249BFF]/10 rounded-full mb-6 border border-[#18D7D1]/20"
            >
              <span className="w-2 h-2 rounded-full bg-[#18D7D1] animate-pulse" />
              <span className="text-sm font-medium text-[#0B1830]">
                Automatización operativa + IA aplicada
              </span>
            </div>

            {/* Main Headline */}
            <h1
              ref={headlineRef}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-[#0B1830] mb-6 text-balance"
            >
              Automatización de procesos e{' '}
              <span className="gradient-text">inteligencia artificial</span> para
              empresas
            </h1>

            {/* Supporting paragraph */}
            <p
              ref={subtitleRef}
              className="text-lg md:text-xl text-[#5B6B80] leading-relaxed mb-8 text-pretty"
            >
              Diseñamos el{' '}
              <span className="font-serif italic text-[#0B1830]">camino</span> para
              que tus procesos avancen solos. KORA transforma tareas manuales en
              flujos automáticos, claros y medibles, conectando atención,
              operaciones, finanzas y datos en sistemas que trabajan por tu
              negocio.
            </p>

            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contacto"
                className="btn-premium group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#18D7D1] to-[#249BFF] text-white font-semibold rounded-full text-lg"
              >
                Solicitar diagnóstico
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </a>
              <a
                href="#como-funciona"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white border border-[#0B1830]/10 text-[#0B1830] font-semibold rounded-full text-lg hover:bg-[#EEF3F8] hover:border-[#18D7D1]/30 transition-all duration-300"
              >
                <span className="w-10 h-10 rounded-full bg-[#EEF3F8] flex items-center justify-center group-hover:bg-[#18D7D1]/10 transition-colors duration-300">
                  <Play
                    size={16}
                    className="text-[#18D7D1] ml-0.5"
                    fill="currentColor"
                  />
                </span>
                Ver cómo funciona
              </a>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 pt-8 border-t border-[#0B1830]/10">
              <p className="text-sm text-[#5B6B80] mb-4">
                Transformación operativa para empresas de todo tipo
              </p>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#18D7D1]" />
                  <span className="text-sm font-medium text-[#0B1830]">
                    PYMEs
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#249BFF]" />
                  <span className="text-sm font-medium text-[#0B1830]">
                    E-commerce
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#2563FF]" />
                  <span className="text-sm font-medium text-[#0B1830]">
                    Servicios
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Animated Path Engine */}
          <div className="relative lg:h-[600px] flex items-center justify-center">
            <OperationalPathEngine />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-[#5B6B80] uppercase tracking-widest">
          Scroll
        </span>
        <div className="w-6 h-10 rounded-full border-2 border-[#0B1830]/20 flex justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-[#18D7D1] animate-bounce" />
        </div>
      </div>
    </section>
  )
}
