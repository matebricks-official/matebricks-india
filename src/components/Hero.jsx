import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Building2,
  ShieldCheck,
  Sparkles,
  CheckCheck,
  Search,
  Globe2,
} from 'lucide-react'
import { gsap } from 'gsap'
import { HERO_METRICS, INDIAN_SCRIPTS_SHOWCASE } from '../data/indiaData'

export default function Hero({ onOpenContact, onJumpToSuite }) {
  const heroRef = useRef(null)
  const [query, setQuery] = useState('')
  const [scriptIdx, setScriptIdx] = useState(0)

  // Cycle through Indian scripts smoothly every 2.8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setScriptIdx((prev) => (prev + 1) % INDIAN_SCRIPTS_SHOWCASE.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out' }
      )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  const currentScript = INDIAN_SCRIPTS_SHOWCASE[scriptIdx]

  const handleHeroSubmit = (e) => {
    e.preventDefault()
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) {
      onJumpToSuite('matebricks-hr')
      return
    }
    if (trimmed.includes('hr') || trimmed.includes('payroll') || trimmed.includes('epf') || trimmed.includes('salary')) {
      onJumpToSuite('matebricks-hr')
    } else if (trimmed.includes('orion') || trimmed.includes('ai') || trimmed.includes('voice')) {
      onJumpToSuite('orion-ai')
    } else if (trimmed.includes('cyangel') || trimmed.includes('security') || trimmed.includes('vault') || trimmed.includes('search')) {
      onJumpToSuite('cyangel')
    } else if (trimmed.includes('covey') || trimmed.includes('browser') || trimmed.includes('sandbox')) {
      onJumpToSuite('covey')
    } else if (trimmed.includes('lazy') || trimmed.includes('meet') || trimmed.includes('video')) {
      onJumpToSuite('lazylink-matemeet')
    } else {
      onOpenContact(`Hero Inquiry (India): ${query.trim()}`)
    }
  }

  return (
    <section ref={heroRef} className="relative pt-24 sm:pt-28 pb-12 px-3 sm:px-6 overflow-hidden">
      {/* Main Luminous Obsidian Stage Card */}
      <div className="relative max-w-7xl mx-auto rounded-[32px] sm:rounded-[42px] border border-white/10 bg-[#080A10] overflow-hidden shadow-[0_32px_90px_-24px_rgba(0,0,0,0.9)]">
        {/* Drifting Tiranga Aurora Orbs + Architectural Grid */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute inset-0 bg-grid-dark opacity-45" />
          <div
            className="animate-aurora-drift absolute -top-28 -left-24 w-[520px] h-[420px] rounded-full blur-[130px] opacity-35"
            style={{ background: 'radial-gradient(circle, rgba(255,103,31,0.55) 0%, transparent 70%)' }}
          />
          <div
            className="animate-aurora-drift absolute top-1/4 left-1/2 -translate-x-1/2 w-[560px] h-[340px] rounded-full blur-[140px] opacity-25"
            style={{ background: 'radial-gradient(circle, rgba(79,123,255,0.5) 0%, transparent 70%)' }}
          />
          <div
            className="animate-aurora-drift absolute -bottom-28 -right-20 w-[520px] h-[420px] rounded-full blur-[130px] opacity-30"
            style={{ background: 'radial-gradient(circle, rgba(4,106,56,0.65) 0%, transparent 70%)' }}
          />
        </div>

        <div className="relative z-10 px-5 sm:px-10 pt-10 sm:pt-14 pb-12 sm:pb-16">
          {/* Top Floating Interactive Preview Cards Row */}
          <div className="hero-stagger grid grid-cols-1 md:grid-cols-12 gap-5 items-center mb-10 sm:mb-12">
            {/* Left Floating Product Cards */}
            <div className="md:col-span-5 flex flex-col gap-3 items-start animate-float-gentle">
              <button
                type="button"
                onClick={() => onJumpToSuite('matebricks-hr')}
                className="glass-stage-card rounded-2xl p-3.5 pr-5 flex items-center gap-3.5 text-left transition-all duration-300 hover:scale-[1.03] hover:border-white/25 cursor-pointer max-w-[330px]"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF671F]/25 to-[#FF9E6D]/10 border border-[#FF671F]/35 flex items-center justify-center text-[#FF9E6D] shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-white flex items-center gap-2">
                    <span>Matebricks HR</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-[10px] font-mono text-emerald-300">
                      Dec 10, 2026
                    </span>
                  </div>
                  <div className="text-[11.5px] text-zinc-400 mt-0.5">
                    Org Free ₹0 up to 25 staff · EPF &amp; TDS
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onJumpToSuite('cyangel')}
                className="glass-stage-card rounded-2xl p-3.5 pr-5 flex items-center gap-3.5 text-left transition-all duration-300 hover:scale-[1.03] hover:border-white/25 cursor-pointer sm:ml-8 max-w-[335px]"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/25 to-emerald-400/10 border border-emerald-500/35 flex items-center justify-center text-emerald-300 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-white flex items-center gap-2">
                    <span>CyAngel Vault</span>
                    <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-mono text-zinc-200">
                      AES-256-GCM
                    </span>
                  </div>
                  <div className="text-[11.5px] text-zinc-400 mt-0.5">
                    DPDP Act 2023 · Zero ad-tracking
                  </div>
                </div>
              </button>
            </div>

            {/* Center Live Indian Script Pill */}
            <div className="md:col-span-2 flex justify-center">
              <div className="glass-stage-card rounded-2xl px-4 py-3 text-center min-w-[165px]">
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1">
                  <Globe2 className="w-3 h-3 text-[#FF9E6D]" />
                  <span>{currentScript.lang}</span>
                </div>
                <div className="text-lg font-semibold text-white tracking-tight">
                  {currentScript.script}
                </div>
                <div className="text-[10.5px] text-zinc-400 truncate max-w-[170px] mt-0.5">
                  {currentScript.region}
                </div>
              </div>
            </div>

            {/* Right Floating Orion AI Dialogue Bubbles */}
            <div className="hidden md:flex md:col-span-5 flex-col gap-2.5 items-end animate-float-gentle-delayed">
              <div className="glass-stage-card rounded-2xl px-4 py-3 max-w-[330px]">
                <p className="text-[12.5px] text-zinc-100 leading-snug">
                  “Hey Orion, verify November EPF ECR &amp; attendance for 226 staff.”
                </p>
                <div className="mt-1.5 flex items-center justify-end gap-1.5 text-[10px] font-mono text-zinc-400">
                  <span>Zero model training · Ephemeral</span>
                  <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                </div>
              </div>

              <button
                type="button"
                onClick={() => onJumpToSuite('orion-ai')}
                className="glass-stage-card rounded-2xl px-4 py-3 max-w-[335px] mr-4 text-left transition-all duration-300 hover:scale-[1.03] hover:border-white/25 cursor-pointer"
              >
                <div className="flex items-center gap-2 text-[11px] font-mono text-[#FF9E6D] mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Hey Orion™ Voice &amp; Neural AI</span>
                </div>
                <p className="text-[12.5px] text-zinc-200 leading-snug">
                  {currentScript.greeting} — verified across 22 scheduled Indian scripts.
                </p>
              </button>
            </div>
          </div>

          {/* Center Hero Headline & Interactive Command Bar */}
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            <div className="hero-stagger inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-mono text-zinc-300 mb-7 tracking-widest uppercase">
              <span className="inline-flex h-2 w-4 rounded-full bg-tricolor-line" />
              <span>Indian Division of Matebricks International</span>
            </div>

            <h1 className="hero-stagger text-4xl sm:text-6xl md:text-[68px] font-semibold text-white tracking-[-0.035em] leading-[1.06] mb-6 max-w-4xl">
              Software crafted for{' '}
              <span className="font-serif italic font-normal text-tricolor-glow text-[1.08em]">
                and only for
              </span>{' '}
              Indians and India.
            </h1>

            <p className="hero-stagger text-base sm:text-lg text-zinc-300/90 font-normal leading-relaxed max-w-2xl mb-9">
              Fast, calm, sovereign software engineered for India’s 22 scheduled languages,
              statutory payroll standards, real-world mobile networks, and zero-trust privacy.
            </p>

            {/* Elevated Interactive Search / Quick-Jump Bar */}
            <form
              onSubmit={handleHeroSubmit}
              className="hero-stagger w-full max-w-xl bg-white/[0.07] backdrop-blur-2xl rounded-full p-1.5 pl-4 sm:pl-5 flex items-center justify-between gap-2 border border-white/15 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.75)] focus-within:border-white/35 transition-colors mb-6"
            >
              <div className="flex items-center gap-2.5 flex-1 min-w-0">
                <Search className="w-4 h-4 text-zinc-400 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try Matebricks HR, Orion AI, CyAngel, or Covey..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none truncate"
                />
              </div>

              <button type="submit" className="btn-tricolor-white !py-2.5 !px-5 !text-xs sm:!text-sm shrink-0 gap-2">
                <span>Explore Suite</span>
                <span className="w-6 h-6 rounded-full bg-tricolor-orb text-[#090B10] inline-flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </form>

            {/* Quick Interactive Jump Chips */}
            <div className="hero-stagger flex flex-wrap items-center justify-center gap-2 text-xs">
              {[
                { label: 'Matebricks HR · ₹0 Starter', id: 'matebricks-hr', dot: 'bg-emerald-400' },
                { label: 'Hey Orion™ AI', id: 'orion-ai', dot: 'bg-[#FF9E6D]' },
                { label: 'CyAngel AES-256', id: 'cyangel', dot: 'bg-sky-400' },
                { label: 'Covey Browser (Paused)', id: 'covey', dot: 'bg-zinc-500' },
              ].map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => onJumpToSuite(chip.id)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-zinc-300 hover:text-white transition-all cursor-pointer"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${chip.dot}`} />
                  <span>{chip.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 5-Metric Sovereign Highlights Strip Below Hero */}
      <div className="max-w-7xl mx-auto mt-4">
        <div className="india-panel rounded-[24px] px-5 sm:px-8 py-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="space-y-0.5 text-center sm:text-left">
              <div className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-500">
                {item.label}
              </div>
              <div className="text-lg sm:text-xl font-semibold tracking-tight text-white">
                {item.value}
              </div>
              <div className="text-xs text-zinc-400">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
