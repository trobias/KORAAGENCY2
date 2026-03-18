'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const comparisons = [
  { others: 'Herramientas aisladas', kora: 'Sistemas conectados' },
  { others: 'Automatizaciones fragmentadas', kora: 'Flujos operativos completos' },
  { others: 'Soluciones genéricas', kora: 'Caminos diseñados a medida' },
  { others: 'Implementación y adiós', kora: 'Optimización continua' },
]

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate words revealing
      if (wordsRef.current.length > 0) {
        gsap.fromTo(
          wordsRef.current,
          { opacity: 0.1 },
          {
            opacity: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: textRef.current,
              start: 'top 70%',
              end: 'bottom 50%',
              scrub: 0.5,
            },
          }
        )
      }

      // Animate comparison cards
      gsap.fromTo(
        '.comparison-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.comparison-grid',
            start: 'top 70%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const manifestoText =
    'No vendemos bots genéricos ni herramientas aisladas. Diseñamos recorridos operativos completos.'

  const words = manifestoText.split(' ')

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-40 bg-[#0B1830] text-white overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-8">
        {/* Manifesto */}
        <div ref={textRef} className="max-w-5xl mx-auto mb-24 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-12 border border-white/10">
            <span className="text-sm font-medium text-white/70">
              Nuestra filosofía
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
            {words.map((word, index) => (
              <span key={index} className="inline-block mr-[0.3em]">
                <span
                  ref={(el) => { wordsRef.current[index] = el }}
                  className={`inline-block ${
                    word === 'recorridos' || word === 'operativos' || word === 'completos.'
                      ? 'gradient-text'
                      : ''
                  }`}
                >
                  {word}
                </span>
              </span>
            ))}
          </h2>
        </div>

        {/* Comparison grid */}
        <div className="comparison-grid max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-4">
            {/* Others column header */}
            <div className="text-center mb-4">
              <span className="text-sm font-mono uppercase tracking-wider text-white/40">
                Otros
              </span>
            </div>
            {/* KORA column header */}
            <div className="text-center mb-4">
              <span className="text-sm font-mono uppercase tracking-wider text-[#18D7D1]">
                KORA
              </span>
            </div>

            {comparisons.map((comparison, index) => (
              <div key={index} className="contents">
                {/* Others */}
                <div className="comparison-card p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-white/30" />
                    <span className="text-white/60 line-through decoration-white/30">
                      {comparison.others}
                    </span>
                  </div>
                </div>
                {/* KORA */}
                <div className="comparison-card p-6 rounded-2xl bg-gradient-to-br from-[#18D7D1]/20 to-[#249BFF]/20 border border-[#18D7D1]/30">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#18D7D1] animate-pulse" />
                    <span className="text-white font-medium">
                      {comparison.kora}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-20 text-center">
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
            KORA no automatiza tareas aisladas.{' '}
            <span className="text-white">
              KORA diseña caminos operativos que avanzan solos.
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
