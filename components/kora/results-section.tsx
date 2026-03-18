'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Clock,
  ShieldCheck,
  Eye,
  Lightbulb,
  Timer,
} from 'lucide-react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const results = [
  {
    icon: Clock,
    metric: '80%',
    label: 'Menos tareas manuales',
    description: 'Tiempo liberado para lo que realmente importa',
  },
  {
    icon: ShieldCheck,
    metric: '95%',
    label: 'Menos errores humanos',
    description: 'Procesos consistentes y confiables',
  },
  {
    icon: Eye,
    metric: '100%',
    label: 'Más control',
    description: 'Visibilidad total sobre tu operación',
  },
  {
    icon: Lightbulb,
    metric: '3x',
    label: 'Mejores decisiones',
    description: 'Datos estructurados para decidir',
  },
  {
    icon: Timer,
    metric: '+40h',
    label: 'Horas recuperadas',
    description: 'Cada mes por cada proceso automatizado',
  },
]

function AnimatedCounter({ value, suffix = '' }: { value: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState('0')
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const numericValue = parseInt(value.replace(/\D/g, ''))
    const hasPlus = value.includes('+')
    const hasX = value.includes('x')

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: numericValue,
            duration: 2,
            ease: 'power2.out',
            onUpdate: function () {
              const current = Math.round(this.targets()[0].val)
              setDisplayValue(
                (hasPlus ? '+' : '') + current + (hasX ? 'x' : suffix)
              )
            },
          })
        },
      })
    })

    return () => ctx.revert()
  }, [value, suffix])

  return <span ref={ref}>{displayValue}</span>
}

export function ResultsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.result-card',
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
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
      id="resultados"
      className="py-24 lg:py-32 bg-[#EEF3F8]"
    >
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-[#0B1830]/10">
            <span className="text-sm font-medium text-[#5B6B80]">
              Resultados reales
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1830] mb-6 text-balance">
            Qué cambia con{' '}
            <span className="gradient-text">KORA</span>
          </h2>
          <p className="text-lg text-[#5B6B80] text-pretty">
            Impacto medible desde el primer mes de implementación.
          </p>
        </div>

        {/* Results grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {results.map((result, index) => {
            const Icon = result.icon

            return (
              <div
                key={index}
                className="result-card group"
              >
                <div className="relative h-full card-premium rounded-[2rem] p-6 lg:p-8 text-center hover:shadow-2xl hover:shadow-[#18D7D1]/10 transition-all duration-500">
                  {/* Icon */}
                  <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-[#18D7D1]/10 to-[#249BFF]/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-[#18D7D1]" />
                  </div>

                  {/* Metric */}
                  <div className="text-4xl lg:text-5xl font-bold gradient-text mb-2">
                    <AnimatedCounter
                      value={result.metric}
                      suffix={result.metric.includes('%') ? '%' : ''}
                    />
                  </div>

                  {/* Label */}
                  <h3 className="text-lg font-semibold text-[#0B1830] mb-2">
                    {result.label}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#5B6B80]">
                    {result.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
