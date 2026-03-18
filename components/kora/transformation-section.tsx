'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { 
  MessageSquareOff, 
  Clock,
  FileQuestion,
  Repeat,
  Search,
  ArrowRight,
  MessageSquare,
  CalendarCheck,
  FileCheck,
  Database,
  Bell
} from 'lucide-react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const chaosItems = [
  { icon: MessageSquareOff, label: 'Mensajes sin responder' },
  { icon: Clock, label: 'Cobros dispersos' },
  { icon: FileQuestion, label: 'Datos sueltos' },
  { icon: Repeat, label: 'Tareas repetidas' },
  { icon: Search, label: 'Seguimiento manual' },
]

const orderItems = [
  { icon: MessageSquare, label: 'Flujos automáticos' },
  { icon: CalendarCheck, label: 'Seguimiento programado' },
  { icon: FileCheck, label: 'Documentos generados' },
  { icon: Database, label: 'Datos estructurados' },
  { icon: Bell, label: 'Alertas y control' },
]

export function TransformationSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const chaosRef = useRef<HTMLDivElement>(null)
  const orderRef = useRef<HTMLDivElement>(null)
  const arrowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Chaos items scatter animation
      const chaosItems = chaosRef.current?.querySelectorAll('.chaos-item')
      if (chaosItems) {
        gsap.set(chaosItems, {
          rotation: () => gsap.utils.random(-15, 15),
          x: () => gsap.utils.random(-20, 20),
          y: () => gsap.utils.random(-10, 10),
        })

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 60%',
          onEnter: () => {
            gsap.to(chaosItems, {
              rotation: 0,
              x: 0,
              y: 0,
              duration: 1,
              stagger: 0.1,
              ease: 'power3.out',
            })
          },
        })
      }

      // Order items reveal
      const orderItemsEl = orderRef.current?.querySelectorAll('.order-item')
      if (orderItemsEl) {
        gsap.fromTo(
          orderItemsEl,
          { opacity: 0, x: 30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.15,
            scrollTrigger: {
              trigger: orderRef.current,
              start: 'top 70%',
            },
          }
        )
      }

      // Arrow pulse
      if (arrowRef.current) {
        gsap.to(arrowRef.current, {
          scale: 1.1,
          duration: 0.8,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32 bg-gradient-to-b from-[#F7F9FC] to-[#EEF3F8]"
    >
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-[#0B1830]/10">
            <span className="text-sm font-medium text-[#5B6B80]">
              El problema que resolvemos
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1830] mb-6 text-balance">
            Del caos manual al{' '}
            <span className="gradient-text">flujo operativo</span>
          </h2>
          <p className="text-lg text-[#5B6B80] text-pretty">
            En KORA transformamos tareas manuales en recorridos operativos
            claros: desde la atención y los datos hasta los cobros, documentos y
            operaciones internas.
          </p>
        </div>

        {/* Before/After comparison */}
        <div className="grid lg:grid-cols-[1fr,auto,1fr] gap-8 lg:gap-4 items-center">
          {/* Before - Chaos */}
          <div ref={chaosRef} className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-red-500/5 to-orange-500/5 rounded-[2.5rem] blur-2xl" />
            <div className="relative bg-white/60 backdrop-blur-sm rounded-[2rem] p-8 border border-red-200/50">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <span className="text-sm font-mono text-red-500 uppercase tracking-wider">
                  Antes
                </span>
              </div>
              <div className="space-y-4">
                {chaosItems.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={index}
                      className="chaos-item flex items-center gap-4 p-4 bg-white rounded-xl border border-[#0B1830]/10 shadow-sm"
                    >
                      <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-red-400" />
                      </div>
                      <span className="text-[#5B6B80] font-medium">
                        {item.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div
            ref={arrowRef}
            className="hidden lg:flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#18D7D1] to-[#249BFF] shadow-lg shadow-[#18D7D1]/20"
          >
            <ArrowRight className="w-8 h-8 text-white" />
          </div>

          {/* Mobile arrow */}
          <div className="lg:hidden flex justify-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#18D7D1] to-[#249BFF] flex items-center justify-center shadow-lg shadow-[#18D7D1]/20 rotate-90">
              <ArrowRight className="w-6 h-6 text-white" />
            </div>
          </div>

          {/* After - Order */}
          <div ref={orderRef} className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#18D7D1]/10 to-[#249BFF]/10 rounded-[2.5rem] blur-2xl" />
            <div className="relative bg-white/60 backdrop-blur-sm rounded-[2rem] p-8 border border-[#18D7D1]/30">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-3 h-3 rounded-full bg-[#18D7D1]" />
                <span className="text-sm font-mono text-[#18D7D1] uppercase tracking-wider">
                  Con KORA
                </span>
              </div>
              <div className="space-y-4">
                {orderItems.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={index}
                      className="order-item flex items-center gap-4 p-4 bg-white rounded-xl border border-[#18D7D1]/20 shadow-sm"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#18D7D1]/10 to-[#249BFF]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[#18D7D1]" />
                      </div>
                      <span className="text-[#0B1830] font-medium">
                        {item.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
