'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  MessageSquare,
  Phone,
  UserPlus,
  Clock,
  RefreshCcw,
  Star,
  Calendar,
  Package,
  FileText,
  FolderOpen,
  Users,
  Receipt,
  GitMerge,
  Wallet,
  TrendingUp,
  ListTodo,
  CheckSquare,
  UserCheck,
  CalendarOff,
  MessageCircle,
  BarChart3,
  ScanLine,
  Database,
  Bot,
  Shield,
  Megaphone,
  Bell,
  HardDrive,
} from 'lucide-react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const serviceClusters = [
  {
    id: 'atencion',
    title: 'Atención + Ventas',
    description: 'Automatiza la comunicación y captura leads sin esfuerzo',
    color: '#18D7D1',
    icon: MessageSquare,
    items: [
      { icon: MessageSquare, label: 'WhatsApp bot + voz' },
      { icon: UserPlus, label: 'Captura de leads' },
      { icon: Clock, label: 'Follow-ups D0/D+1/D+7' },
      { icon: RefreshCcw, label: 'Reactivación' },
      { icon: Star, label: 'Reviews y reputación' },
    ],
  },
  {
    id: 'operacion',
    title: 'Operación',
    description: 'Gestiona reservas, stock y documentos automáticamente',
    color: '#249BFF',
    icon: Calendar,
    items: [
      { icon: Calendar, label: 'Reservas + calendario' },
      { icon: Package, label: 'Stock + pedidos + proveedores' },
      { icon: FileText, label: 'Documentos' },
      { icon: FolderOpen, label: 'Archivos y datos' },
      { icon: Users, label: 'Reuniones' },
    ],
  },
  {
    id: 'finanzas',
    title: 'Finanzas',
    description: 'Cobros automáticos y control financiero total',
    color: '#2563FF',
    icon: Wallet,
    items: [
      { icon: Receipt, label: 'Cobros automáticos' },
      { icon: GitMerge, label: 'Conciliaciones' },
      { icon: Wallet, label: 'Gastos y presupuestos' },
      { icon: TrendingUp, label: 'Proyecciones' },
    ],
  },
  {
    id: 'gestion',
    title: 'Gestión interna',
    description: 'Procesos internos sin fricción ni seguimiento manual',
    color: '#18D7D1',
    icon: ListTodo,
    items: [
      { icon: ListTodo, label: 'Tareas + SLA' },
      { icon: CheckSquare, label: 'Checklists' },
      { icon: UserCheck, label: 'Onboarding/offboarding' },
      { icon: CalendarOff, label: 'Ausencias' },
      { icon: MessageCircle, label: 'Feedback' },
      { icon: BarChart3, label: 'Performance' },
    ],
  },
  {
    id: 'datos',
    title: 'Datos + IA',
    description: 'Inteligencia artificial que ejecuta acciones reales',
    color: '#249BFF',
    icon: Bot,
    items: [
      { icon: ScanLine, label: 'OCR' },
      { icon: Database, label: 'ETL/ELT KPIs' },
      { icon: Bot, label: 'Agente analista' },
      { icon: Shield, label: 'Agente auditor' },
      { icon: Megaphone, label: 'Agente QA/marketing' },
      { icon: Shield, label: 'Agente compliance' },
      { icon: Bell, label: 'Alertas y backups' },
      { icon: HardDrive, label: 'Respaldos' },
    ],
  },
]

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeCluster, setActiveCluster] = useState<string | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger reveal clusters
      gsap.fromTo(
        '.service-cluster',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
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
      id="servicios"
      className="py-24 lg:py-32 bg-[#F7F9FC]"
    >
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-[#0B1830]/10">
            <span className="text-sm font-medium text-[#5B6B80]">
              Atlas de automatización
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1830] mb-6 text-balance">
            Servicios que transforman tu{' '}
            <span className="gradient-text">operación</span>
          </h2>
          <p className="text-lg text-[#5B6B80] text-pretty">
            No automatizamos tareas aisladas. Diseñamos sistemas completos que
            conectan cada parte de tu negocio en flujos inteligentes.
          </p>
        </div>

        {/* Service clusters grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceClusters.map((cluster) => {
            const ClusterIcon = cluster.icon
            const isActive = activeCluster === cluster.id

            return (
              <div
                key={cluster.id}
                className="service-cluster group"
                onMouseEnter={() => setActiveCluster(cluster.id)}
                onMouseLeave={() => setActiveCluster(null)}
              >
                <div
                  className={`relative h-full card-premium rounded-[2rem] p-6 lg:p-8 transition-all duration-500 ${
                    isActive ? 'bg-white shadow-2xl shadow-[#18D7D1]/10' : 'bg-white/60'
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300"
                      style={{
                        background: isActive
                          ? `linear-gradient(135deg, ${cluster.color}20, ${cluster.color}40)`
                          : `${cluster.color}10`,
                      }}
                    >
                      <ClusterIcon
                        className="w-7 h-7 transition-colors duration-300"
                        style={{ color: cluster.color }}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-[#0B1830] mb-1">
                        {cluster.title}
                      </h3>
                      <p className="text-sm text-[#5B6B80]">
                        {cluster.description}
                      </p>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="space-y-3">
                    {cluster.items.map((item, index) => {
                      const ItemIcon = item.icon
                      return (
                        <div
                          key={index}
                          className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                            isActive
                              ? 'bg-[#EEF3F8]'
                              : 'bg-transparent hover:bg-[#EEF3F8]/50'
                          }`}
                          style={{
                            transitionDelay: isActive ? `${index * 50}ms` : '0ms',
                          }}
                        >
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: `${cluster.color}15` }}
                          >
                            <ItemIcon
                              className="w-4 h-4"
                              style={{ color: cluster.color }}
                            />
                          </div>
                          <span className="text-sm font-medium text-[#0B1830]">
                            {item.label}
                          </span>

                          {/* Active indicator */}
                          {isActive && (
                            <div className="ml-auto">
                              <div
                                className="w-2 h-2 rounded-full animate-pulse"
                                style={{ backgroundColor: cluster.color }}
                              />
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>

                  {/* Route line decoration */}
                  <div className="absolute bottom-0 left-8 right-8 h-1 rounded-full overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        background: `linear-gradient(90deg, ${cluster.color}, transparent)`,
                        width: isActive ? '100%' : '0%',
                      }}
                    />
                  </div>

                  {/* Telemetry text */}
                  <div
                    className={`absolute top-4 right-4 text-[10px] font-mono uppercase tracking-wider transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{ color: cluster.color }}
                  >
                    ACTIVE
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
