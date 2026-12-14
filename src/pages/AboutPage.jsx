import React, { useEffect, useRef } from 'react'
import {
  ArrowUpRight,
  ArrowLeft,
  Building2,
  Users2,
  Lock,
  CheckCircle2,
  Mail,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'

export default function AboutPage({ onOpenContact }) {
  const pageRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out' }
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={pageRef} className="pt-32 pb-24 text-white min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
        {/* Back Link */}
        <div className="mb-10 about-reveal">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors uppercase tracking-wider group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Return to Home</span>
          </Link>
        </div>

        {/* Hero Header */}
        <div className="about-reveal max-w-4xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-zinc-300 mb-6 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Founded in 2024 • Matebricks India</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-white leading-[1.08] mb-6">
            Building for the most{' '}
            <span className="font-serif italic font-normal text-tricolor-glow">
              inspiring people
            </span>{' '}
            on the planet.
          </h1>

          <p className="text-base sm:text-xl text-zinc-400 leading-relaxed max-w-3xl">
            Matebricks India is the dedicated Indian division of Matebricks International,
            headquartered in India. Founded in 2024 by Raza Abbas Rizvi, our software operations run
            under Matebricks Softwares India—including the planned December 10, 2026 launch of
            Matebricks HR.
          </p>
        </div>

        {/* Founder & CEO Spotlight Card */}
        <div className="about-reveal india-panel rounded-[32px] p-8 sm:p-12 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 flex flex-col items-center sm:items-start text-center sm:text-left">
              <div className="w-full max-w-[250px] rounded-3xl bg-[#06080E] border border-white/12 p-7 flex flex-col items-center justify-center shadow-2xl">
                <div className="w-20 h-20 rounded-full bg-tricolor-orb flex items-center justify-center text-[#090B10] font-mono text-xl font-bold tracking-widest mb-4 shadow-lg">
                  RAR
                </div>
                <span className="text-base font-semibold text-white">Raza Abbas Rizvi</span>
                <span className="text-xs font-mono text-[#FF9E6D] uppercase tracking-wider mt-1">
                  Founder &amp; CEO
                </span>
                <span className="text-[11px] font-mono text-zinc-500 mt-1">
                  Matebricks International
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-zinc-300">
                <Sparkles className="w-3.5 h-3.5 text-[#FF9E6D]" />
                <span>Message from Founder &amp; CEO Raza Abbas Rizvi</span>
              </div>

              <blockquote className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                <p>
                  “Indians are among the most vibrant, talented, and resilient people on the planet,
                  and India is one of the most dynamic markets in the world. When we started
                  Matebricks in 2024, our objective was rooted in solving real economic friction.”
                </p>
                <p>
                  “For businesses and enterprises, companies should not be forced to spend excessive
                  capital on overpriced licensing tolls. Instead, they should invest in R&amp;D,
                  innovation, and better workspaces for their people. That is why Matebricks
                  Softwares India is launching Matebricks HR in India on 10 December 2026 starting
                  at Org Free (₹0 forever up to 25 staff).”
                </p>
                <p>
                  “For consumers, India deserves fast, lightweight, privacy-first software that
                  works effortlessly across all 22 scheduled languages and respects your data
                  completely.”
                </p>
              </blockquote>

              <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">Raza Abbas Rizvi</h3>
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider mt-0.5">
                    Founder &amp; CEO, Matebricks India
                  </p>
                </div>

                <a
                  href="https://www.linkedin.com/in/raza-abbas-rizvi-212719394/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tricolor !py-3 !px-6 !text-xs uppercase tracking-wider gap-2 self-start sm:self-auto"
                >
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Dual Mission Cards */}
        <div className="about-reveal grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="card-dark-hover p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-[#FF671F]/15 border border-[#FF671F]/30 flex items-center justify-center text-[#FF9E6D]">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block">
                Enterprise Philosophy
              </span>
              <h3 className="text-2xl font-semibold text-white">
                Affordable Software. More Capital for R&amp;D.
              </h3>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                With Org Free (₹0 up to 25 staff), Org Plus (₹45/emp/mo), and Org Pro (₹65/emp/mo),
                Indian companies redirect capital toward research, engineering, and employee welfare.
              </p>
            </div>
            <div className="pt-5 border-t border-white/[0.07] flex items-center gap-2 text-xs font-mono text-zinc-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Maximizing Business Efficiency in India</span>
            </div>
          </div>

          <div className="card-dark-hover p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300">
                <Users2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block">
                Consumer Philosophy
              </span>
              <h3 className="text-2xl font-semibold text-white">
                World-Class Quality at Democratic Prices.
              </h3>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                India deserves serene, high-speed software without ad-tracking or heavy storage bloat.
                From Orion AI to Matebricks Search and Authenticator, privacy comes standard.
              </p>
            </div>
            <div className="pt-5 border-t border-white/[0.07] flex items-center gap-2 text-xs font-mono text-zinc-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Dedicated to Everyday Indian Citizens</span>
            </div>
          </div>
        </div>

        {/* Data Protection Section */}
        <div className="about-reveal india-panel rounded-[32px] p-8 sm:p-12 mb-16">
          <div className="max-w-3xl space-y-3 mb-8">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-300 uppercase tracking-wider">
              <Lock className="w-4 h-4" />
              <span>CyAngel &amp; Transparent Data Stewardship</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-white">
              How we protect Indian citizen &amp; enterprise data.
            </h3>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Matebricks runs on resilient global cloud edge infrastructure hardened by CyAngel
              client-side encryption and HMAC-SHA256 request signing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01 / Alignment',
                title: 'DPDP Act 2023 & Gov Guidelines',
                body: 'All data handling aligns with Indian Government regulations and the Digital Personal Data Protection (DPDP) Act, 2023.',
              },
              {
                num: '02 / Encryption',
                title: 'CyAngel AES-256-GCM Vault',
                body: 'Files are encrypted directly inside your browser via WebCrypto AES-256-GCM before upload, guarded by HMAC-SHA256 nonces.',
              },
              {
                num: '03 / Respect',
                title: 'Zero Ad-Tracking or Training',
                body: 'We never monetize personal information, and Orion AI isolates prompts ephemerally with zero global model training.',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2"
              >
                <span className="text-xs font-mono text-zinc-500 uppercase block">{item.num}</span>
                <h4 className="text-base font-semibold text-white">{item.title}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="about-reveal text-center p-10 sm:p-14 rounded-[32px] bg-[#080A10] border border-white/12 space-y-6">
          <h3 className="text-2xl sm:text-3xl font-semibold text-white">
            Have questions for the Matebricks India team?
          </h3>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Reach out anytime at{' '}
            <a
              href="mailto:support@matebricks.com"
              className="text-white underline hover:text-[#FF9E6D] font-mono"
            >
              support@matebricks.com
            </a>{' '}
            or send a direct inquiry below.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:support@matebricks.com"
              className="btn-tricolor-white !py-3.5 !px-8 !text-sm gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>Email support@matebricks.com</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenContact('Direct Inquiry from About Page')}
              className="btn-tricolor !py-3.5 !px-8 !text-sm"
            >
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
