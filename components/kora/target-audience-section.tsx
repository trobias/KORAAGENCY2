'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Building2,
  Briefcase,
  Truck,
  ShoppingBag,
  Home,
  Headphones,
} from 'lucide-react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const segments = [
  {
    title: 'PYMEs',
    description: 'Empresas en crecimiento que necesitan escalar operaciones sin multiplicar recursos.',
    icon: Building2,
    examples: ['Gestión de leads', 'Cobros automáticos', 'Reportes'],
  },
  {
    title: 'Estudios profesionales',
    description: 'Contadores, abogados y consultores que buscan eficiencia operativa.',
    icon: Briefcase,
    examples: ['Documentación', 'Seguimiento', 'Facturación'],
  },
  {
    title: 'Empresas de servicios',
    description: 'Negocios donde la atención y coordinación son fundamentales.',
    icon: Truck,
    examples: ['Agendamiento', 'Comunicación', 'Control'],
  },
  {
    title: 'E-commerce',
    description: 'Tiendas online que necesitan automatizar desde el pedido hasta la entrega.',
    icon: ShoppingBag,
    examples: ['Stock', 'Pedidos', 'Atención post-venta'],
  },
  {
    title: 'Inmobiliarias',
    description: 'Gestión de propiedades, leads y transacciones sin esfuerzo manual.',
    icon: Home,
    examples: ['CRM', 'Seguimiento', 'Documentos'],
  },
  {
    title: 'Atención al cliente',
    description: 'Negocios con alto volumen de consultas y necesidad de respuesta rápida.',
    icon: Headphones,
    examples: ['Bots', 'Tickets', 'Escalamiento'],
  },
]

export function TargetAudienceSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.segment-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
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
      id="para-quien"
      className="py-24 lg:py-32 bg-gradient-to-b from-[#F7F9FC] to-[#EEF3F8]"
    >
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-[#0B1830]/10">
            <span className="text-sm font-medium text-[#5B6B80]">
              Para quién es KORA
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1830] mb-6 text-balance">
            Empresas que transforman su{' '}
            <span className="font-serif italic font-normal">operación</span>
          </h2>
          <p className="text-lg text-[#5B6B80] text-pretty">
            KORA trabaja con negocios que entienden que automatizar no es un gasto,
            es una inversión en escalabilidad.
          </p>
        </div>

        {/* Segments grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {segments.map((segment, index) => {
            const Icon = segment.icon

            return (
              <div
                key={index}
                className="segment-card group"
              >
                <div className="relative h-full card-premium rounded-[2rem] p-8 hover:shadow-2xl hover:shadow-[#18D7D1]/10 transition-all duration-500">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#18D7D1]/10 to-[#249BFF]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-[#18D7D1]" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-[#0B1830] mb-3">
                    {segment.title}
                  </h3>
                  <p className="text-[#5B6B80] text-sm mb-6 leading-relaxed">
                    {segment.description}
                  </p>

                  {/* Example flows */}
                  <div className="flex flex-wrap gap-2">
                    {segment.examples.map((example, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#EEF3F8] rounded-full text-xs font-medium text-[#5B6B80]"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#18D7D1]" />
                        {example}
                      </span>
                    ))}
                  </div>

                  {/* Hover route decoration */}
                  <div className="absolute bottom-4 left-8 right-8 h-0.5 bg-gradient-to-r from-[#18D7D1] to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
