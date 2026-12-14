import React from 'react'
import { ArrowUpRight, Mail } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ onOpenContact }) {
  const location = useLocation()
  const navigate = useNavigate()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAnchor = (id) => {
    const scrollTarget = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(scrollTarget, 140)
    } else {
      scrollTarget()
    }
  }

  return (
    <footer className="bg-[#050608] border-t border-white/10 text-white relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-20 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/[0.08]">
          {/* Brand & Mandate */}
          <div className="md:col-span-6 space-y-6">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-11 h-11 flex items-center justify-center p-1.5 rounded-xl bg-white/[0.04] border border-white/10">
                <img
                  src="/matebricks-emblem-white.png"
                  alt="Matebricks India"
                  className="w-full h-full object-contain brightness-125"
                />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white tracking-tight">
                  Matebricks India
                </h4>
                <p className="text-[11px] font-mono tracking-wider uppercase text-zinc-500">
                  Indian Division of Matebricks International • Founded 2024
                </p>
              </div>
            </Link>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-md">
              We build sovereign, fast, and highly affordable software engineered exclusively for
              Indians and Indian enterprises.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenContact('Direct Inquiry · Matebricks India')}
                className="btn-tricolor !py-3 !px-6 !text-xs uppercase tracking-wider gap-2"
              >
                <span>Contact Matebricks Team</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <a
                href="mailto:support@matebricks.com"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-white/25 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>support@matebricks.com</span>
              </a>
            </div>
          </div>

          {/* Applications Links */}
          <div className="md:col-span-3 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block">
              Applications
            </span>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchor('suite')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Matebricks HR <span className="text-xs text-emerald-400">(Dec 10, 2026)</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchor('suite')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Orion AI &amp; Hey Orion™
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchor('suite')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  CyAngel Vault &amp; Search
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchor('covey')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Covey Browser <span className="text-xs text-zinc-600">(Paused)</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchor('lazylink-matemeet')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  LazyLink &amp; Matemeet <span className="text-xs text-zinc-600">(Unavailable)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Navigation & Legal Links */}
          <div className="md:col-span-3 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block">
              About &amp; Legal
            </span>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us &amp; Vision
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchor('thesis')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  The India-First Thesis
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchor('economics')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  ROI &amp; Software Economics
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchor('faq')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors text-zinc-300">
                  Privacy Policy (DPDP 2023)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-xs font-mono text-zinc-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2">
            <span>© {CURRENT_YEAR} Matebricks International. All rights reserved.</span>
            <span className="text-zinc-700">|</span>
            <Link to="/privacy" className="hover:text-white underline transition-colors">
              Privacy Policy
            </Link>
            <span className="text-zinc-700">|</span>
            <span>Support: support@matebricks.com</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-zinc-400">Engineered with Pride for India</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="text-zinc-400 hover:text-white underline transition-colors cursor-pointer"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>

      {/* Signature Tricolor Accent Bar (Saffron, White, Green) */}
      <div className="h-1 w-full flex">
        <div className="w-1/3 bg-[#FF671F]" />
        <div className="w-1/3 bg-white" />
        <div className="w-1/3 bg-[#046A38]" />
      </div>
    </footer>
  )
}
