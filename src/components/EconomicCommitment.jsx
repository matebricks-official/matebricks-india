import React, { useState } from 'react'
import {
  Building2,
  Users2,
  Check,
  ArrowRight,
  ArrowUpRight,
  MessageSquarePlus,
  Calculator,
} from 'lucide-react'

export default function EconomicCommitment({ onOpenContact }) {
  const [teamSize, setTeamSize] = useState(75)

  const legacyMonthlyRate = 180
  const matebricksMonthlyRate = teamSize <= 25 ? 0 : 45
  const legacyAnnual = teamSize * legacyMonthlyRate * 12
  const matebricksAnnual = teamSize * matebricksMonthlyRate * 12
  const savedAnnual = legacyAnnual - matebricksAnnual
  const savingsPct = Math.round((savedAnnual / legacyAnnual) * 100)

  const formatINR = (val) => `₹${val.toLocaleString('en-IN')}`

  return (
    <section id="economics" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono uppercase tracking-widest text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Software Economics for India</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.14]">
            Affordable tools for businesses.{' '}
            <span className="font-serif italic font-normal text-tricolor-glow">
              High-speed software
            </span>{' '}
            for citizens.
          </h2>
          <p className="text-sm sm:text-lg text-zinc-400 leading-relaxed">
            Matebricks HR starts at ₹0 forever (Org Free up to 25 staff) and scales cleanly at
            ₹45/employee/month (Org Plus) and ₹65/employee/month (Org Pro)—keeping your capital
            for people, R&amp;D, and workspaces.
          </p>
        </div>

        {/* Dual Enterprise & Consumer Philosophy Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Enterprises */}
          <div className="card-dark-hover p-8 sm:p-11 flex flex-col justify-between space-y-7">
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-5 border-b border-white/[0.07]">
                <div className="w-11 h-11 rounded-2xl bg-[#FF671F]/15 border border-[#FF671F]/30 flex items-center justify-center text-[#FF9E6D]">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-300 bg-white/[0.05] px-3 py-1 rounded-full border border-white/10">
                  For Indian Enterprises
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-3">
                  Spend on R&amp;D &amp; Workspaces, Not Foreign Subscriptions
                </h3>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Indian companies shouldn’t lose capital to steep per-seat licenses and add-on traps.
                  Matebricks HR unifies payroll, biometrics, CyAngel Vault, Connect chat, People ATS,
                  and Hey Orion™ AI under transparent plans.
                </p>
              </div>

              <div className="space-y-3 pt-1">
                {[
                  'Org Free (₹0 up to 25 staff) · Org Plus (₹45/emp) · Org Pro (₹65/emp)',
                  'Full Indian statutory engine: EPF/ESIC ECR, PT, LWF, Sec 115BAC TDS & Form 16',
                  'Employee & Manager Portals with QR-verified payslips, OKRs & Connect chat',
                  'Direct India team support with 24-hour turnaround',
                ].map((pt) => (
                  <div key={pt} className="flex items-start gap-3 text-sm text-zinc-200">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-mono text-zinc-500">
                Enterprise Suite: <span className="text-zinc-200">Matebricks HR</span>
              </span>
              <button
                type="button"
                onClick={() => onOpenContact('Enterprise Inquiry: Matebricks HR')}
                className="btn-tricolor !py-3 !px-6 !text-xs uppercase tracking-wider gap-2"
              >
                <span>Talk to Enterprise Team</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 2: Citizens */}
          <div className="card-dark-hover p-8 sm:p-11 flex flex-col justify-between space-y-7">
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-5 border-b border-white/[0.07]">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300">
                  <Users2 className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-300 bg-white/[0.05] px-3 py-1 rounded-full border border-white/10">
                  For Everyday Citizens
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-3">
                  World-Class Performance Engineered for the Indian Reality
                </h3>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Whether checking QR-verified payslips in the Employee Portal, using Orion AI in
                  your mother tongue, or searching privately, every Matebricks tool stays gentle on
                  storage, battery, and mobile data.
                </p>
              </div>

              <div className="space-y-3 pt-1">
                {[
                  'Feather-light footprint designed for everyday Indian smartphones and desktops',
                  'Ephemeral AI privacy and zero search query logging by default',
                  'Clean native typography across all 22 scheduled Indian languages',
                  'Zero ad-tracking pixels, protected by CyAngel AES-256-GCM encryption',
                ].map((pt) => (
                  <div key={pt} className="flex items-start gap-3 text-sm text-zinc-200">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-mono text-zinc-500">
                Core Apps: <span className="text-zinc-200">Orion AI, Search &amp; Auth</span>
              </span>
              <a
                href="#suite"
                className="btn-tricolor !py-3 !px-6 !text-xs uppercase tracking-wider gap-2"
              >
                <span>Explore Suite Stage</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Live ROI Savings Calculator */}
        <div className="india-panel rounded-[32px] p-7 sm:p-11">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#FF9E6D]">
                    <Calculator className="w-3.5 h-3.5" />
                    <span>Live India ROI Savings Calculator</span>
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white mt-1.5">
                    See how much stays in your R&amp;D and team budget
                  </h3>
                </div>
                <div className="px-4 py-1.5 rounded-full bg-white text-sm font-semibold text-[#090B10] shadow-md shrink-0">
                  {teamSize} employees
                </div>
              </div>

              <div className="space-y-2">
                <input
                  type="range"
                  min={10}
                  max={500}
                  step={5}
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  aria-label="Team headcount"
                  className="w-full accent-[#FF671F] cursor-pointer h-2 rounded-full bg-white/15"
                />
                <div className="flex justify-between text-xs font-mono text-zinc-400">
                  <span>10 staff (Org Free ₹0)</span>
                  <span>250 staff</span>
                  <span>500 staff</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 pt-1">
                <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
                  Active Tier:{' '}
                  <strong className="text-white">
                    {teamSize <= 25 ? 'Org Free (₹0/mo)' : 'Org Plus (₹45/emp/mo)'}
                  </strong>
                </span>
                <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
                  Benchmark: Legacy Suites (₹180/seat/mo)
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[24px] bg-[#06080E] border border-white/12 p-6 space-y-4 shadow-2xl">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>Estimated annual savings</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-mono font-medium">
                    {savingsPct}% lower cost
                  </span>
                </div>

                <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  {formatINR(savedAnnual)}
                  <span className="text-sm font-normal text-zinc-400"> / year</span>
                </div>

                <div className="text-xs text-zinc-400 flex items-center justify-between pt-3 border-t border-white/[0.08]">
                  <span>
                    Matebricks HR: <strong className="text-white">{formatINR(matebricksAnnual)}/yr</strong>
                  </span>
                  <span className="line-through text-zinc-500">{formatINR(legacyAnnual)}/yr</span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenContact(
                      `Matebricks HR Plan (${teamSize} employees · ${
                        teamSize <= 25 ? 'Org Free ₹0' : 'Org Plus ₹45/emp'
                      })`
                    )
                  }
                  className="w-full btn-tricolor-white !py-3 !px-5 justify-between text-sm"
                >
                  <span>Request India Launch Plan</span>
                  <span className="w-7 h-7 rounded-full bg-tricolor-orb text-[#090B10] inline-flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Suggest an Application CTA */}
        <div className="p-8 sm:p-10 rounded-[28px] bg-white/[0.03] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left max-w-2xl">
            <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-mono text-[#FF9E6D] uppercase tracking-wider">
              <MessageSquarePlus className="w-4 h-4" />
              <span>Built Around What India Needs</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              Have a software idea or workflow you want engineered for India?
            </h4>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Tell our engineering team what applications would make your business or everyday
              digital life faster, safer, and simpler.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenContact('Application / Feature Suggestion for India')}
            className="btn-tricolor-white !py-3.5 !px-8 !text-xs uppercase tracking-wider shrink-0"
          >
            Suggest an Application
          </button>
        </div>
      </div>
    </section>
  )
}
