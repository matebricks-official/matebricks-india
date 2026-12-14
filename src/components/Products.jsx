import React, { useEffect, useRef } from 'react'
import {
  Building2,
  Sparkles,
  ShieldCheck,
  Globe,
  Share2,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  PauseCircle,
  Terminal,
} from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SUITE_TABS, DIRECTORY_APPS } from '../data/indiaData'

gsap.registerPlugin(ScrollTrigger)

const TAB_ICONS = {
  'matebricks-hr': Building2,
  'orion-ai': Sparkles,
  cyangel: ShieldCheck,
  covey: Globe,
  'lazylink-matemeet': Share2,
}

export default function Products({
  activeTabId,
  onChangeTab,
  onSelectProduct,
  onOpenContact,
}) {
  const sectionRef = useRef(null)
  const activeTab = SUITE_TABS.find((t) => t.id === activeTabId) || SUITE_TABS[0]
  const ActiveIcon = TAB_ICONS[activeTab.id] || Building2

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.suite-reveal',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="suite" ref={sectionRef} className="py-20 sm:py-28 relative">
      <div id="products" className="max-w-7xl mx-auto px-6 sm:px-8 space-y-20">
        {/* Centered Header */}
        <div className="suite-reveal text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono uppercase tracking-widest text-[#FF9E6D]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF671F]" />
            <span>Core India Applications</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
            Turn everyday complexity into{' '}
            <span className="font-serif italic font-normal text-tricolor-glow">
              quiet clarity.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl mx-auto">
            Switch between Matebricks India’s platforms below to inspect live workflows,
            statutory readiness, and zero-trust architecture.
          </p>
        </div>

        {/* Interactive Tab Switcher */}
        <div className="suite-reveal">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-1.5 rounded-2xl sm:rounded-full bg-[#0C0E15] border border-white/10 mb-10">
            {SUITE_TABS.map((tab) => {
              const TabIcon = TAB_ICONS[tab.id] || Building2
              const isActive = tab.id === activeTab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onChangeTab(tab.id)}
                  className={`relative py-3 px-3 rounded-xl sm:rounded-full flex items-center justify-center gap-2 text-xs sm:text-[13px] font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#090B10] shadow-lg'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <TabIcon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{tab.name}</span>
                </button>
              )
            })}
          </div>

          {/* 2-Column Interactive Stage */}
          <div className="india-panel rounded-[32px] p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left: Atmospheric Interactive Visual Stage */}
              <div className="lg:col-span-6">
                <div className="relative rounded-[26px] overflow-hidden min-h-[410px] sm:min-h-[450px] p-6 sm:p-8 flex flex-col justify-between bg-[#06080E] border border-white/12 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.9)]">
                  {/* Atmospheric stage glows */}
                  <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                    <div className="absolute inset-0 bg-dots-dark opacity-45" />
                    <div
                      className="absolute -top-20 -left-16 w-72 h-72 rounded-full blur-[90px] opacity-35"
                      style={{
                        background: activeTab.isAvailable
                          ? 'radial-gradient(circle, rgba(255,103,31,0.6) 0%, transparent 70%)'
                          : 'radial-gradient(circle, rgba(148,163,184,0.35) 0%, transparent 70%)',
                      }}
                    />
                    <div
                      className="absolute -bottom-20 -right-16 w-72 h-72 rounded-full blur-[90px] opacity-30"
                      style={{
                        background: activeTab.isAvailable
                          ? 'radial-gradient(circle, rgba(22,163,74,0.6) 0%, transparent 70%)'
                          : 'radial-gradient(circle, rgba(100,116,139,0.25) 0%, transparent 70%)',
                      }}
                    />
                  </div>

                  {/* Top Stage Pill */}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-white">
                      <ActiveIcon className="w-3.5 h-3.5 text-[#FF9E6D]" />
                      <span>{activeTab.name}</span>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-mono border ${
                        activeTab.isAvailable
                          ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300'
                          : 'bg-zinc-800/80 border-zinc-700 text-zinc-400'
                      }`}
                    >
                      {activeTab.preview.badge}
                    </span>
                  </div>

                  {/* Simulated Live Interaction Bubbles */}
                  <div className="relative z-10 space-y-3 my-6">
                    <div className="glass-stage-card rounded-2xl px-4 py-3 ml-auto max-w-[88%] text-xs sm:text-[13px] text-zinc-100 leading-snug">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400 mb-1">
                        <Terminal className="w-3 h-3 text-[#FF9E6D]" />
                        <span>Command / Query</span>
                      </div>
                      {activeTab.preview.prompt}
                    </div>

                    <div className="glass-stage-card rounded-2xl px-4 py-3 mr-auto max-w-[90%] text-xs sm:text-[13px] text-zinc-100 leading-snug border-emerald-500/20">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 mb-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Matebricks Engine</span>
                      </div>
                      {activeTab.preview.reply}
                    </div>

                    {/* Mini Live Telemetry Chips */}
                    <div className="grid grid-cols-3 gap-2 pt-2">
                      {activeTab.preview.metrics.map((m) => (
                        <div
                          key={m.k}
                          className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-center"
                        >
                          <div className="text-[10px] font-mono text-zinc-500 uppercase truncate">
                            {m.k}
                          </div>
                          <div className="text-xs font-semibold text-white mt-0.5 truncate">
                            {m.v}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Crisp Summary Card */}
                  <div className="relative z-10 rounded-2xl bg-white text-[#090B10] p-4 flex items-center justify-between gap-4 shadow-xl">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">
                        {activeTab.preview.cardTitle}
                      </div>
                      <div className="text-xs text-zinc-600 mt-0.5 truncate">
                        {activeTab.preview.cardSubtitle}
                      </div>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-tricolor-orb flex items-center justify-center text-[#090B10] shrink-0">
                      {activeTab.isAvailable ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <PauseCircle className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Editorial Details & Actions */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-zinc-500">[{activeTab.num}]</span>
                  <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-zinc-300">
                    {activeTab.statusBadge}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-[34px] font-semibold tracking-tight text-white leading-[1.18]">
                  {activeTab.headline}
                </h3>

                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  {activeTab.description}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {activeTab.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-zinc-200">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Luminous Stat Highlight */}
                <div className="flex items-center gap-4 pt-2">
                  <div className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#FF671F]/20 via-white/10 to-[#046A38]/25 border border-white/15 text-lg sm:text-xl font-semibold text-white shrink-0">
                    {activeTab.statValue}
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-snug">
                    {activeTab.statLabel}
                  </p>
                </div>

                {/* Actions */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  {activeTab.isAvailable ? (
                    <button
                      type="button"
                      onClick={() => onOpenContact(`Inquiry: ${activeTab.name}`)}
                      className="btn-tricolor-white gap-2.5"
                    >
                      <span>{activeTab.actionText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="btn-disabled gap-2">
                      <PauseCircle className="w-4 h-4" />
                      <span>{activeTab.actionText}</span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectProduct(activeTab)}
                    className="btn-tricolor !py-3 !px-6 !text-xs uppercase tracking-wider"
                  >
                    Full Specs
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Complete India Application Directory Grid */}
        <div className="space-y-10 pt-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block mb-2">
                Complete India Directory
              </span>
              <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                Every application built for India, transparently tracked.
              </h3>
            </div>
            <span className="text-xs font-mono text-zinc-400">
              Click any card for technical specifications
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIRECTORY_APPS.map((app) => (
              <div
                key={app.id}
                id={app.id}
                className={`card-dark-hover p-7 flex flex-col justify-between space-y-6 ${
                  !app.isAvailable ? 'opacity-80' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-zinc-500">
                      [{app.num}] · {app.category}
                    </span>
                    <span
                      className={`text-[10.5px] font-mono px-2.5 py-1 rounded-full border shrink-0 ${
                        app.isAvailable
                          ? 'bg-emerald-500/12 border-emerald-500/30 text-emerald-300'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                      }`}
                    >
                      {app.status}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold text-white tracking-tight">
                      {app.name}
                    </h4>
                    <p className="text-xs text-[#FF9E6D] mt-1 font-medium">{app.tagline}</p>
                  </div>

                  <p className="text-sm text-zinc-400 leading-relaxed">{app.description}</p>

                  <ul className="space-y-2 pt-1">
                    {app.features.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-zinc-300">
                        {app.isAvailable ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : (
                          <PauseCircle className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                        )}
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(app)}
                    className="text-xs font-medium text-zinc-300 hover:text-white underline underline-offset-4 cursor-pointer transition-colors"
                  >
                    View Specs
                  </button>

                  {app.isAvailable ? (
                    <button
                      type="button"
                      onClick={() => onOpenContact(`Inquiry: ${app.name}`)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#FF9E6D] transition-colors cursor-pointer"
                    >
                      <span>{app.actionText}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <span className="text-[11px] font-mono text-zinc-500">{app.actionText}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
