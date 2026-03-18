'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Workflow,
  Bot,
  MessageSquare,
  Settings2,
  Receipt,
  BarChart3,
} from 'lucide-react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const domains = [
  {
    id: 'flujos',
    title: 'Flujos de trabajo automáticos',
    description: 'Procesos que se ejecutan sin intervención manual',
    icon: Workflow,
    visual: 'workflow',
  },
  {
    id: 'agentes',
    title: 'Agentes IA que ejecutan',
    description: 'Inteligencia artificial que toma acciones reales',
    icon: Bot,
    visual: 'bot',
  },
  {
    id: 'whatsapp',
    title: 'Automatización WhatsApp-first',
    description: 'El canal de tus clientes, automatizado',
    icon: MessageSquare,
    visual: 'chat',
  },
  {
    id: 'operaciones',
    title: 'Operaciones sin fricción',
    description: 'Procesos internos que fluyen naturalmente',
    icon: Settings2,
    visual: 'gear',
  },
  {
    id: 'finanzas',
    title: 'Procesos financieros automáticos',
    description: 'Cobros, conciliaciones y control financiero',
    icon: Receipt,
    visual: 'receipt',
  },
  {
    id: 'datos',
    title: 'Datos, OCR y KPIs en cloud',
    description: 'Información estructurada y accesible',
    icon: BarChart3,
    visual: 'chart',
  },
]

export function SpecializationSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeDomain, setActiveDomain] = useState<string | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.domain-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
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

  const renderVisual = (visual: string, isActive: boolean) => {
    const baseClasses = `transition-all duration-500 ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`

    switch (visual) {
      case 'workflow':
        return (
          <div className={`absolute inset-0 flex items-center justify-center ${baseClasses}`}>
            <svg viewBox="0 0 100 50" className="w-full h-12">
              <circle cx="15" cy="25" r="4" fill="#18D7D1" className="animate-pulse" />
              <line x1="19" y1="25" x2="40" y2="25" stroke="#18D7D1" strokeWidth="1.5" strokeDasharray="4 2">
                <animate attributeName="stroke-dashoffset" from="6" to="0" dur="1s" repeatCount="indefinite" />
              </line>
              <circle cx="50" cy="25" r="4" fill="#249BFF" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
              <line x1="54" y1="25" x2="75" y2="25" stroke="#249BFF" strokeWidth="1.5" strokeDasharray="4 2">
                <animate attributeName="stroke-dashoffset" from="6" to="0" dur="1s" repeatCount="indefinite" />
              </line>
              <circle cx="85" cy="25" r="4" fill="#2563FF" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
            </svg>
          </div>
        )
      case 'bot':
        return (
          <div className={`absolute inset-0 flex items-center justify-center ${baseClasses}`}>
            <div className="relative">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#18D7D1] to-[#249BFF] flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              </div>
              <div className="absolute -right-8 top-0 text-[10px] font-mono text-[#18D7D1]">EXEC</div>
            </div>
          </div>
        )
      case 'chat':
        return (
          <div className={`absolute inset-0 flex items-center justify-center gap-2 ${baseClasses}`}>
            <div className="px-3 py-1.5 bg-[#18D7D1]/20 rounded-full text-[10px] text-[#18D7D1]">Hola!</div>
            <div className="px-3 py-1.5 bg-[#249BFF]/20 rounded-full text-[10px] text-[#249BFF] animate-pulse">...</div>
          </div>
        )
      case 'gear':
        return (
          <div className={`absolute inset-0 flex items-center justify-center ${baseClasses}`}>
            <Settings2 className="w-10 h-10 text-[#18D7D1] animate-spin" style={{ animationDuration: '8s' }} />
          </div>
        )
      case 'receipt':
        return (
          <div className={`absolute inset-0 flex items-center justify-center ${baseClasses}`}>
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-6 bg-gradient-to-t from-[#18D7D1] to-[#249BFF] rounded-full animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s`, height: `${16 + i * 8}px` }}
                />
              ))}
            </div>
          </div>
        )
      case 'chart':
        return (
          <div className={`absolute inset-0 flex items-end justify-center gap-1 pb-2 ${baseClasses}`}>
            {[40, 60, 45, 80, 55].map((h, i) => (
              <div
                key={i}
                className="w-3 bg-gradient-to-t from-[#18D7D1] to-[#249BFF] rounded-t transition-all duration-500"
                style={{ height: isActive ? `${h}%` : '20%', transitionDelay: `${i * 100}ms` }}
              />
            ))}
          </div>
        )
      default:
        return null
    }
  }

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32 bg-[#F7F9FC]"
    >
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-[#0B1830]/10">
            <span className="text-sm font-medium text-[#5B6B80]">
              Board de inteligencia operativa
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1830] mb-6 text-balance">
            Áreas de{' '}
            <span className="gradient-text">especialización</span>
          </h2>
          <p className="text-lg text-[#5B6B80] text-pretty">
            Dominios donde KORA genera impacto real y medible en tu operación.
          </p>
        </div>

        {/* Domain grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {domains.map((domain) => {
            const Icon = domain.icon
            const isActive = activeDomain === domain.id

            return (
              <div
                key={domain.id}
                className="domain-card group cursor-pointer"
                onMouseEnter={() => setActiveDomain(domain.id)}
                onMouseLeave={() => setActiveDomain(null)}
              >
                <div
                  className={`relative h-full card-premium rounded-[2rem] p-8 transition-all duration-500 overflow-hidden ${
                    isActive ? 'bg-white shadow-2xl shadow-[#18D7D1]/10' : 'bg-white/60'
                  }`}
                >
                  {/* Visual area */}
                  <div className="relative h-16 mb-6">
                    {/* Default icon */}
                    <div
                      className={`absolute inset-0 flex items-center transition-all duration-300 ${
                        isActive ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                      }`}
                    >
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#18D7D1]/10 to-[#249BFF]/10 flex items-center justify-center">
                        <Icon className="w-7 h-7 text-[#18D7D1]" />
                      </div>
                    </div>
                    {/* Active visual */}
                    {renderVisual(domain.visual, isActive)}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-[#0B1830] mb-2">
                    {domain.title}
                  </h3>
                  <p className="text-[#5B6B80] text-sm">
                    {domain.description}
                  </p>

                  {/* Border highlight */}
                  <div
                    className={`absolute inset-0 rounded-[2rem] border-2 transition-all duration-500 ${
                      isActive ? 'border-[#18D7D1]/30' : 'border-transparent'
                    }`}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
