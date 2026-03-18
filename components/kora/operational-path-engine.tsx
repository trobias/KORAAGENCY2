'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { 
  MessageSquare, 
  Database, 
  Zap, 
  FileCheck, 
  Send,
  CheckCircle2
} from 'lucide-react'

const nodes = [
  { id: 'input', label: 'Input', icon: MessageSquare, x: 10, y: 50 },
  { id: 'validation', label: 'Validación', icon: CheckCircle2, x: 30, y: 25 },
  { id: 'routing', label: 'Routing', icon: Zap, x: 50, y: 50 },
  { id: 'storage', label: 'Storage', icon: Database, x: 70, y: 25 },
  { id: 'trigger', label: 'Trigger', icon: FileCheck, x: 70, y: 75 },
  { id: 'output', label: 'Output', icon: Send, x: 90, y: 50 },
]

const connections = [
  { from: 'input', to: 'validation' },
  { from: 'input', to: 'routing' },
  { from: 'validation', to: 'routing' },
  { from: 'routing', to: 'storage' },
  { from: 'routing', to: 'trigger' },
  { from: 'storage', to: 'output' },
  { from: 'trigger', to: 'output' },
]

export function OperationalPathEngine() {
  const containerRef = useRef<HTMLDivElement>(null)
  const nodesRef = useRef<(HTMLDivElement | null)[]>([])
  const signalsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate nodes appearing
      gsap.fromTo(
        nodesRef.current,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'back.out(1.7)',
          delay: 0.5,
        }
      )

      // Animate signals flowing
      signalsRef.current.forEach((signal, index) => {
        if (signal) {
          gsap.to(signal, {
            opacity: 1,
            duration: 0.3,
            delay: 1.5 + index * 0.2,
            onComplete: () => {
              gsap.to(signal, {
                keyframes: [
                  { scale: 1.2, opacity: 1 },
                  { scale: 1, opacity: 0.6 },
                ],
                repeat: -1,
                duration: 1.5,
                ease: 'power1.inOut',
              })
            },
          })
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const getNodePosition = (id: string) => {
    const node = nodes.find((n) => n.id === id)
    return node ? { x: node.x, y: node.y } : { x: 0, y: 0 }
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[400px] lg:h-[500px]"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#18D7D1]/5 via-transparent to-[#249BFF]/5 rounded-[2.5rem]" />

      {/* SVG for connections */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="path-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#18D7D1" />
            <stop offset="100%" stopColor="#249BFF" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connection paths */}
        {connections.map((conn, index) => {
          const from = getNodePosition(conn.from)
          const to = getNodePosition(conn.to)
          const midX = (from.x + to.x) / 2
          const midY = (from.y + to.y) / 2 + (index % 2 === 0 ? -5 : 5)

          return (
            <g key={`${conn.from}-${conn.to}`}>
              <path
                d={`M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`}
                fill="none"
                stroke="url(#path-gradient)"
                strokeWidth="0.3"
                strokeOpacity="0.3"
                className="path-animate"
                style={{ animationDelay: `${index * 0.2}s` }}
              />
              {/* Animated signal dot */}
              <circle r="0.8" fill="#18D7D1" filter="url(#glow)">
                <animateMotion
                  dur={`${2 + index * 0.3}s`}
                  repeatCount="indefinite"
                  begin={`${index * 0.5}s`}
                >
                  <mpath href={`#path-${index}`} />
                </animateMotion>
              </circle>
              <path
                id={`path-${index}`}
                d={`M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`}
                fill="none"
                stroke="transparent"
              />
            </g>
          )
        })}
      </svg>

      {/* Nodes */}
      {nodes.map((node, index) => {
        const Icon = node.icon
        return (
          <div
            key={node.id}
            ref={(el) => { nodesRef.current[index] = el }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#18D7D1] to-[#249BFF] rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300" />

              {/* Node card */}
              <div className="relative card-premium rounded-2xl p-4 flex flex-col items-center gap-2 min-w-[80px]">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#18D7D1]/10 to-[#249BFF]/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#18D7D1]" />
                </div>
                <span className="text-xs font-medium text-[#0B1830] whitespace-nowrap">
                  {node.label}
                </span>

                {/* Pulse indicator */}
                <div
                  ref={(el) => { signalsRef.current[index] = el }}
                  className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#18D7D1] opacity-0"
                >
                  <span className="absolute inset-0 rounded-full bg-[#18D7D1] animate-ping" />
                </div>
              </div>
            </div>
          </div>
        )
      })}

      {/* Floating labels */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between text-[10px] font-mono text-[#5B6B80] opacity-60">
        <span>PROCESS_ID: KORA_FLOW_001</span>
        <span>STATUS: ACTIVE</span>
      </div>
    </div>
  )
}
