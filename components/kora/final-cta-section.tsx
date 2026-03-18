'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Sparkles } from 'lucide-react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function FinalCtaSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const pathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate converging paths
      if (pathRef.current) {
        const pathLength = pathRef.current.getTotalLength()
        gsap.set(pathRef.current, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        })

        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        })
      }

      // Animate content
      gsap.fromTo(
        '.cta-content',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="contacto"
      className="relative py-32 lg:py-48 bg-gradient-to-b from-[#EEF3F8] to-[#F7F9FC] overflow-hidden"
    >
      {/* Background visual - converging paths */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="cta-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#18D7D1" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#249BFF" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#2563FF" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          {/* Multiple converging paths */}
          <path
            d="M 0 20 Q 30 30 50 50 T 100 80"
            fill="none"
            stroke="url(#cta-gradient)"
            strokeWidth="0.2"
          />
          <path
            d="M 0 80 Q 30 70 50 50 T 100 20"
            fill="none"
            stroke="url(#cta-gradient)"
            strokeWidth="0.2"
          />
          <path
            ref={pathRef}
            d="M 0 50 L 100 50"
            fill="none"
            stroke="url(#cta-gradient)"
            strokeWidth="0.5"
          />
          {/* Center convergence point */}
          <circle cx="50" cy="50" r="2" fill="#18D7D1" opacity="0.5">
            <animate attributeName="r" values="2;4;2" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0.8;0.5" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

      {/* Decorative glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#18D7D1]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#249BFF]/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 lg:px-8 relative">
        <div className="cta-content max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-8 border border-[#18D7D1]/20 shadow-lg shadow-[#18D7D1]/10">
            <Sparkles className="w-4 h-4 text-[#18D7D1]" />
            <span className="text-sm font-medium text-[#0B1830]">
              Empezá tu transformación
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0B1830] mb-6 text-balance">
            Empezá el{' '}
            <span className="font-serif italic font-normal">camino</span> de
            automatización con{' '}
            <span className="gradient-text">KORA</span>
          </h2>

          {/* Supporting text */}
          <p className="text-xl text-[#5B6B80] mb-12 max-w-2xl mx-auto text-pretty">
            Transformá procesos desordenados en sistemas automáticos y recorré el
            camino hacia una operación más eficiente, clara y escalable.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="btn-premium group inline-flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-[#18D7D1] to-[#249BFF] text-white font-semibold rounded-full text-lg shadow-xl shadow-[#18D7D1]/20"
            >
              Solicitar diagnóstico
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </a>
            <a
              href="#"
              className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-white border-2 border-[#0B1830]/10 text-[#0B1830] font-semibold rounded-full text-lg hover:border-[#18D7D1]/30 hover:bg-[#18D7D1]/5 transition-all duration-300"
            >
              Iniciar mi KORA
            </a>
          </div>

          {/* Trust message */}
          <p className="mt-8 text-sm text-[#5B6B80]">
            Sin compromiso. Diagnóstico gratuito de tu operación.
          </p>
        </div>
      </div>
    </section>
  )
}
