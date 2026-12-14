import React, { useState, useEffect, useRef } from 'react'
import {
  Menu,
  X,
  ChevronDown,
  Globe,
  Building2,
  Sparkles,
  ShieldCheck,
  Share2,
  ArrowUpRight,
} from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Navbar({ onOpenContact, onJumpToSuite }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [appsDropdownOpen, setAppsDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)
  const closeTimerRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setAppsDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    }
  }, [])

  const isHome = location.pathname === '/'
  const isAboutPage = location.pathname === '/about'

  const handleAnchorScroll = (anchorId) => {
    setMobileMenuOpen(false)
    setAppsDropdownOpen(false)
    const scrollTarget = () => {
      const el = document.getElementById(anchorId)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    if (!isHome) {
      navigate('/')
      setTimeout(scrollTarget, 140)
    } else {
      scrollTarget()
    }
  }

  const handleAppSelect = (tabId) => {
    setAppsDropdownOpen(false)
    setMobileMenuOpen(false)
    if (onJumpToSuite) {
      if (!isHome) {
        navigate('/')
        setTimeout(() => onJumpToSuite(tabId), 140)
      } else {
        onJumpToSuite(tabId)
      }
    } else {
      handleAnchorScroll('suite')
    }
  }

  const openDropdown = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setAppsDropdownOpen(true)
  }

  const scheduleCloseDropdown = () => {
    closeTimerRef.current = setTimeout(() => setAppsDropdownOpen(false), 180)
  }

  const apps = [
    {
      tabId: 'matebricks-hr',
      name: 'Matebricks HR',
      category: 'Workforce & Payroll',
      status: 'Dec 10, 2026',
      statusTone: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30',
      desc: 'HOE Command Center, EPF/ESIC ECR & Org Free ₹0',
      icon: Building2,
    },
    {
      tabId: 'orion-ai',
      name: 'Orion AI & Hey Orion™',
      category: 'Voice & Neural AI',
      status: 'Active',
      statusTone: 'text-sky-300 bg-sky-500/15 border-sky-500/30',
      desc: 'Multilingual assistant with zero model training',
      icon: Sparkles,
    },
    {
      tabId: 'cyangel',
      name: 'CyAngel, Search & Auth',
      category: 'Zero-Trust Security',
      status: 'Core',
      statusTone: 'text-amber-200 bg-amber-500/15 border-amber-500/30',
      desc: 'Client-side AES-256-GCM Vault & zero-log search',
      icon: ShieldCheck,
    },
    {
      tabId: 'covey',
      name: 'Covey Browser',
      category: 'AI Web Browser',
      status: 'Paused',
      statusTone: 'text-zinc-400 bg-zinc-800/80 border-zinc-700',
      desc: 'Sandbox & Memory Anchors (temporarily paused)',
      icon: Globe,
    },
    {
      tabId: 'lazylink-matemeet',
      name: 'LazyLink & Matemeet',
      category: 'Transfer & Video',
      status: 'Unavailable',
      statusTone: 'text-zinc-400 bg-zinc-800/80 border-zinc-700',
      desc: 'Zero-data Wi-Fi transfer & low-bandwidth calls',
      icon: Share2,
    },
  ]

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 pt-3.5 sm:pt-4 px-4 pointer-events-none flex justify-center">
        <div
          className={`pointer-events-auto w-full max-w-6xl rounded-full transition-all duration-400 px-4 sm:px-6 py-2.5 flex items-center justify-between ${
            scrolled
              ? 'bg-[#0B0D13]/90 backdrop-blur-2xl border border-white/15 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.85)]'
              : 'bg-[#0B0D13]/72 backdrop-blur-xl border border-white/10 shadow-[0_14px_38px_-14px_rgba(0,0,0,0.65)]'
          }`}
        >
          {/* Left: Devanagari-Inspired Emblem + Brand */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Matebricks India Home"
          >
            <div className="w-9 h-9 flex items-center justify-center p-1.5 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-white/25 transition-all duration-300 group-hover:scale-105">
              <img
                src="/matebricks-emblem-white.png"
                alt="Matebricks India"
                className="w-full h-full object-contain brightness-125"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-tight text-white">
                Matebricks <span className="text-zinc-400 font-normal">India</span>
              </span>
              <span className="text-[10px] font-mono text-zinc-500 flex items-center gap-1.5 mt-0.5">
                <span className="inline-flex h-1.5 w-3 rounded-full bg-tricolor-line" />
                <span>Sovereign Division</span>
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.03] border border-white/[0.06] p-1 text-[13px] font-medium text-zinc-400">
            {/* Applications Dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                onClick={() => setAppsDropdownOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer focus:outline-none ${
                  appsDropdownOpen
                    ? 'bg-white/10 text-white'
                    : 'hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                <span>Applications</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    appsDropdownOpen ? 'rotate-180 text-white' : ''
                  }`}
                />
              </button>

              {appsDropdownOpen && (
                <div className="absolute top-full left-0 w-[340px] mt-3 p-2.5 rounded-3xl bg-[#0C0E15]/96 backdrop-blur-2xl border border-white/12 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.95)] animate-fade-in">
                  <div className="px-3 py-2 text-[10px] font-mono uppercase tracking-widest text-zinc-500 border-b border-white/[0.06] mb-1.5 flex items-center justify-between">
                    <span>Matebricks India Suite</span>
                    <span className="text-[#FF9E6D]">IN Division</span>
                  </div>
                  <div className="space-y-1">
                    {apps.map((app) => {
                      const Icon = app.icon
                      return (
                        <button
                          key={app.tabId}
                          type="button"
                          onClick={() => handleAppSelect(app.tabId)}
                          className="w-full text-left flex items-start gap-3 p-2.5 rounded-2xl hover:bg-white/[0.06] transition-colors group cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:border-white/25 transition-colors shrink-0 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-medium text-white truncate">
                                {app.name}
                              </span>
                              <span
                                className={`text-[9.5px] font-mono px-2 py-0.5 rounded-full border shrink-0 ${app.statusTone}`}
                              >
                                {app.status}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">{app.desc}</p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleAnchorScroll('thesis')}
              className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/[0.06] transition-all cursor-pointer"
            >
              Our Thesis
            </button>

            <button
              type="button"
              onClick={() => handleAnchorScroll('economics')}
              className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/[0.06] transition-all cursor-pointer"
            >
              Economics
            </button>

            <Link
              to="/about"
              className={`px-3.5 py-1.5 rounded-full transition-all ${
                isAboutPage
                  ? 'bg-white text-[#090B10] font-semibold'
                  : 'hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              About Us
            </Link>

            <button
              type="button"
              onClick={() => handleAnchorScroll('faq')}
              className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/[0.06] transition-all cursor-pointer"
            >
              FAQ
            </button>
          </nav>

          {/* Right: Action Pill + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenContact('Direct Inquiry · Matebricks India')}
              className="hidden sm:inline-flex btn-tricolor-white !py-2 !px-5 !text-xs font-semibold items-center gap-1.5"
            >
              <span>Contact Team</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 md:hidden rounded-full bg-white/[0.06] border border-white/10 text-zinc-300 hover:text-white focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#050608]/96 backdrop-blur-2xl pt-24 px-6 md:hidden flex flex-col justify-between pb-10 animate-fade-in overflow-y-auto">
          <div className="space-y-6 pt-2">
            <div className="pb-3 border-b border-white/10 flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                Matebricks India Navigation
              </span>
              <span className="inline-flex h-1.5 w-8 rounded-full bg-tricolor-line" />
            </div>

            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xl font-medium tracking-tight text-white"
            >
              Home
            </Link>

            <div className="space-y-2.5 pl-3 border-l border-white/10">
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                Applications Suite
              </span>
              {apps.map((app) => (
                <button
                  key={app.tabId}
                  type="button"
                  onClick={() => handleAppSelect(app.tabId)}
                  className="w-full text-left flex items-center justify-between text-sm text-zinc-300 hover:text-white py-1 cursor-pointer"
                >
                  <span>{app.name}</span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${app.statusTone}`}>
                    {app.status}
                  </span>
                </button>
              ))}
            </div>

            <div className="space-y-3 pt-1">
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-lg font-medium text-white"
              >
                About Us (Founder & Mission)
              </Link>
              <button
                type="button"
                onClick={() => handleAnchorScroll('thesis')}
                className="block text-lg font-medium text-white cursor-pointer"
              >
                India-First Thesis
              </button>
              <button
                type="button"
                onClick={() => handleAnchorScroll('economics')}
                className="block text-lg font-medium text-white cursor-pointer"
              >
                Economics & ROI Calculator
              </button>
              <button
                type="button"
                onClick={() => handleAnchorScroll('faq')}
                className="block text-lg font-medium text-white cursor-pointer"
              >
                Frequently Asked Questions
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenContact('Mobile Inquiry · Matebricks India')
              }}
              className="w-full btn-tricolor-white !py-3.5 !px-6 text-sm"
            >
              Contact Matebricks Team
            </button>
            <div className="text-center text-xs font-mono text-zinc-500">
              support@matebricks.com
            </div>
          </div>
        </div>
      )}
    </>
  )
}
