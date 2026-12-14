import React, { useState } from 'react'
import {
  Feather,
  Globe2,
  ShieldCheck,
  Wifi,
  Lock,
  Building2,
  Sparkles,
  Search,
  Users2,
  ArrowUpRight,
} from 'lucide-react'
import {
  ARCHITECTURE_PILLARS,
  ORBITAL_NODES,
  INDIAN_SCRIPTS_SHOWCASE,
} from '../data/indiaData'

const PILLAR_ICONS = {
  Feather,
  Globe2,
  ShieldCheck,
  Wifi,
  Lock,
}

const ORBITAL_ICONS = {
  Building2,
  ShieldCheck,
  Sparkles,
  Search,
  Users2,
}

export default function Manifesto({ onOpenContact }) {
  const [activeId, setActiveId] = useState(ARCHITECTURE_PILLARS[0].id)
  const [selectedLangIdx, setSelectedLangIdx] = useState(0)

  const selectedScript = INDIAN_SCRIPTS_SHOWCASE[selectedLangIdx]

  return (
    <section id="thesis" className="py-20 sm:py-28 px-3 sm:px-6 relative">
      <div className="max-w-7xl mx-auto india-panel rounded-[34px] sm:rounded-[42px] px-6 sm:px-12 lg:px-16 py-14 sm:py-20 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Interactive Engineering Accordion */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono uppercase tracking-widest text-zinc-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>The India-First Thesis</span>
              </span>
              <h2 className="text-3xl sm:text-[42px] font-semibold tracking-tight text-white leading-[1.14]">
                Engineered for India’s{' '}
                <span className="font-serif italic font-normal text-tricolor-glow">
                  scale, languages,
                </span>{' '}
                and dignity.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                India operates at unmatched cultural diversity and technological momentum. Every layer
                of Matebricks is purpose-built for Indian realities.
              </p>
            </div>

            <div className="divide-y divide-white/[0.08]">
              {ARCHITECTURE_PILLARS.map((item) => {
                const Icon = PILLAR_ICONS[item.icon] || Feather
                const isActive = activeId === item.id
                return (
                  <div key={item.id} className="py-4 first:pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className="w-full flex items-center justify-between gap-3.5 text-left group cursor-pointer focus:outline-none"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all shrink-0 border ${
                            isActive
                              ? 'bg-white text-[#090B10] border-white shadow-md'
                              : 'bg-white/[0.04] text-zinc-400 border-white/10 group-hover:text-white'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span
                          className={`text-base sm:text-[17px] font-medium transition-colors truncate ${
                            isActive ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-200'
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>

                      <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-zinc-400 shrink-0 hidden sm:inline-block">
                        {item.badge}
                      </span>
                    </button>

                    {isActive && (
                      <div className="pl-12 pt-3 pr-2 animate-fade-in">
                        <p className="text-sm text-zinc-300 leading-relaxed">{item.summary}</p>
                        <div className="mt-4 h-[2px] w-full bg-tricolor-line rounded-full opacity-90" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {onOpenContact && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenContact('Architecture & India Deployment Inquiry')}
                  className="btn-tricolor gap-2"
                >
                  <span>Discuss India Deployment</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Right: Live Animated Orbital Ecosystem */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[30px] overflow-hidden min-h-[440px] sm:min-h-[500px] flex items-center justify-center bg-[#06080E] border border-white/12 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.95)]">
              {/* Ambient Tiranga Radial Aura */}
              <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full blur-[110px] opacity-30"
                  style={{
                    background:
                      'conic-gradient(from 90deg, rgba(255,103,31,0.55), rgba(255,255,255,0.25), rgba(4,106,56,0.6), rgba(255,103,31,0.55))',
                  }}
                />
                <div className="absolute inset-0 bg-dots-dark opacity-40" />
              </div>

              {/* Rotating Concentric Orbital Rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] rounded-full border border-dashed border-white/20 animate-orbit-spin" />
                <div className="absolute w-[340px] h-[240px] sm:w-[420px] sm:h-[290px] rounded-full border border-white/15 rotate-12 animate-orbit-spin-reverse" />
                <div className="absolute w-[380px] h-[260px] sm:w-[470px] sm:h-[320px] rounded-full border border-[#FF671F]/20 -rotate-12" />
              </div>

              {/* Center Devanagari Emblem Tile */}
              <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-[28px] bg-[#0B0E17]/95 backdrop-blur-xl border border-white/20 shadow-[0_24px_60px_-10px_rgba(0,0,0,0.9)] flex flex-col items-center justify-center p-4 animate-float-gentle">
                <img
                  src="/matebricks-emblem-white.png"
                  alt="Matebricks India Core"
                  className="w-12 h-12 object-contain brightness-125"
                />
                <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-400 mt-1">
                  India Core
                </span>
              </div>

              {/* Floating Orbital Ecosystem Pills */}
              {ORBITAL_NODES.map((node) => {
                const NodeIcon = ORBITAL_ICONS[node.icon] || Building2
                return (
                  <div
                    key={node.id}
                    className={`absolute ${node.position} z-10 glass-stage-card rounded-full px-3.5 py-2 flex items-center gap-2.5 text-xs transition-transform duration-300 hover:scale-105`}
                  >
                    <span className="w-6 h-6 rounded-full bg-white/10 text-[#FF9E6D] flex items-center justify-center shrink-0">
                      <NodeIcon className="w-3.5 h-3.5" />
                    </span>
                    <div className="leading-tight">
                      <div className="font-semibold text-white whitespace-nowrap">{node.label}</div>
                      <div className="text-[10px] font-mono text-zinc-400 whitespace-nowrap">
                        {node.sub}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Interactive Indian Scripts Playground Bar */}
        <div className="pt-8 border-t border-white/[0.08] space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#FF9E6D] block mb-1">
                Live Script Pipeline Preview
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-white">
                Click any Indian language to preview native script rendering
              </h3>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-white/[0.04] border border-white/10 text-right">
              <div className="text-base sm:text-lg font-semibold text-white">
                {selectedScript.greeting}
              </div>
              <div className="text-[11px] font-mono text-zinc-400">
                {selectedScript.lang} ({selectedScript.script}) · {selectedScript.region}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {INDIAN_SCRIPTS_SHOWCASE.map((item, idx) => (
              <button
                key={item.lang}
                type="button"
                onClick={() => setSelectedLangIdx(idx)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                  idx === selectedLangIdx
                    ? 'bg-white text-[#090B10] border-white shadow-md'
                    : 'bg-white/[0.04] text-zinc-300 border-white/10 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                <span className="font-semibold mr-1.5">{item.script}</span>
                <span className={idx === selectedLangIdx ? 'text-zinc-600' : 'text-zinc-500'}>
                  {item.lang}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
