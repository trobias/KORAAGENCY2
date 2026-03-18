'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Search, Map, Cog, TrendingUp } from 'lucide-react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const journeySteps = [
  {
    step: '01',
    title: 'Diagnóstico de procesos',
    description:
      'Analizamos tus flujos actuales, identificamos cuellos de botella y mapeamos oportunidades de automatización con impacto real.',
    icon: Search,
    metrics: ['Análisis de flujos', 'Mapeo de procesos', 'Identificación de puntos críticos'],
  },
  {
    step: '02',
    title: 'Diseño del camino operativo',
    description:
      'Creamos el blueprint de tu sistema automatizado: definimos rutas, triggers, validaciones y puntos de control.',
    icon: Map,
    metrics: ['Blueprint operativo', 'Definición de rutas', 'Arquitectura de flujos'],
  },
  {
    step: '03',
    title: 'Implementación de flujos',
    description:
      'Construimos e integramos los flujos automáticos con tus herramientas actuales, sin interrumpir tu operación.',
    icon: Cog,
    metrics: ['Integración nativa', 'Configuración de bots', 'Testing completo'],
  },
  {
    step: '04',
    title: 'Optimización continua',
    description:
      'Monitoreamos, medimos y mejoramos constantemente el sistema para maximizar eficiencia y adaptarnos a nuevos escenarios.',
    icon: TrendingUp,
    metrics: ['Monitoreo 24/7', 'Mejora iterativa', 'Escalabilidad'],
  },
]

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const stepsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the journey path
      if (pathRef.current) {
        const pathLength = pathRef.current.getTotalLength()
        gsap.set(pathRef.current, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        })

        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          duration: 2,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 50%',
            end: 'bottom 50%',
            scrub: 1,
          },
        })
      }

      // Animate steps
      stepsRef.current.forEach((step, index) => {
        if (step) {
          gsap.fromTo(
            step,
            { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: step,
                start: 'top 75%',
              },
            }
          )
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="como-funciona"
      className="py-24 lg:py-32 bg-gradient-to-b from-[#EEF3F8] to-[#F7F9FC] overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-[#0B1830]/10">
            <span className="text-sm font-medium text-[#5B6B80]">
              El recorrido KORA
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1830] mb-6 text-balance">
            Cómo transformamos tu{' '}
            <span className="font-serif italic font-normal">operación</span>
          </h2>
          <p className="text-lg text-[#5B6B80] text-pretty">
            Un proceso estructurado que convierte el caos operativo en sistemas
            que funcionan de forma autónoma e inteligente.
          </p>
        </div>

        {/* Journey path */}
        <div className="relative max-w-5xl mx-auto">
          {/* SVG Path - Hidden on mobile */}
          <svg
            className="absolute left-1/2 top-0 h-full w-4 -translate-x-1/2 hidden lg:block"
            viewBox="0 0 4 100"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="journey-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#18D7D1" />
                <stop offset="50%" stopColor="#249BFF" />
                <stop offset="100%" stopColor="#2563FF" />
              </linearGradient>
            </defs>
            <path
              ref={pathRef}
              d="M 2 0 L 2 100"
              fill="none"
              stroke="url(#journey-gradient)"
              strokeWidth="0.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Steps */}
          <div className="relative space-y-12 lg:space-y-24">
            {journeySteps.map((step, index) => {
              const Icon = step.icon
              const isEven = index % 2 === 0

              return (
                <div
                  key={step.step}
                  ref={(el) => { stepsRef.current[index] = el }}
                  className={`relative grid lg:grid-cols-2 gap-8 items-center ${
                    isEven ? '' : 'lg:direction-rtl'
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`${isEven ? 'lg:text-right lg:pr-16' : 'lg:pl-16 lg:col-start-2'}`}
                  >
                    <div
                      className={`inline-flex items-center gap-3 mb-4 ${
                        isEven ? 'lg:flex-row-reverse' : ''
                      }`}
                    >
                      <span className="text-4xl font-bold gradient-text">
                        {step.step}
                      </span>
                      <div className="w-12 h-0.5 bg-gradient-to-r from-[#18D7D1] to-[#249BFF]" />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-[#0B1830] mb-4">
                      {step.title}
                    </h3>
                    <p className="text-[#5B6B80] leading-relaxed mb-6">
                      {step.description}
                    </p>
                    <div
                      className={`flex flex-wrap gap-2 ${
                        isEven ? 'lg:justify-end' : ''
                      }`}
                    >
                      {step.metrics.map((metric, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs font-medium text-[#18D7D1] bg-[#18D7D1]/10 rounded-full"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Icon card */}
                  <div
                    className={`${isEven ? 'lg:col-start-2 lg:pl-16' : 'lg:col-start-1 lg:row-start-1 lg:pr-16'}`}
                  >
                    <div className="relative">
                      <div className="absolute -inset-4 bg-gradient-to-br from-[#18D7D1]/10 to-[#249BFF]/10 rounded-[2.5rem] blur-xl" />
                      <div className="relative card-premium rounded-[2rem] p-8 lg:p-12">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#18D7D1]/20 to-[#249BFF]/20 flex items-center justify-center mb-6">
                          <Icon className="w-10 h-10 text-[#18D7D1]" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[#18D7D1] animate-pulse" />
                            <span className="text-xs font-mono text-[#5B6B80] uppercase">
                              Step {step.step} Active
                            </span>
                          </div>
                          <div className="h-1 bg-[#EEF3F8] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#18D7D1] to-[#249BFF] rounded-full"
                              style={{ width: `${(index + 1) * 25}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Center node */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:block">
                    <div className="relative">
                      <div className="absolute inset-0 bg-[#18D7D1] rounded-full blur-md opacity-30 animate-pulse" />
                      <div className="relative w-6 h-6 rounded-full bg-gradient-to-br from-[#18D7D1] to-[#249BFF] border-4 border-white shadow-lg" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
