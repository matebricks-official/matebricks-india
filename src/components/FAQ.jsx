import React, { useState } from 'react'
import { ChevronDown, ArrowUpRight, ArrowRight, Sparkles, Star } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function FAQ({ onOpenContact }) {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      q: 'Who is behind Matebricks India?',
      a: 'Matebricks India was founded in 2024 by Raza Abbas Rizvi as the dedicated Indian division of Matebricks International, focused on building affordable, privacy-first applications engineered specifically for India.',
    },
    {
      q: 'When does Matebricks HR launch in India and what does it cost?',
      a: 'Developed by Matebricks Softwares India, Matebricks HR is scheduled to launch in India on 10 December 2026. Pricing starts at Org Free (₹0 forever for up to 25 staff), followed by Org Plus (₹45/employee/month up to 300 staff) and Org Pro (₹65/employee/month for unlimited staff), with zero per-module add-on traps.',
    },
    {
      q: 'What is the current status of Covey Browser, LazyLink, and Matemeet?',
      a: 'We communicate availability transparently: Covey Browser support is temporarily paused until further notice, and LazyLink and Matemeet are currently unavailable while undergoing optimization. Meanwhile, Matebricks HR, Orion AI, CyAngel Vault, Matebricks Search, and People/Connect are our active core focus.',
    },
    {
      q: 'Where is user data stored and how does CyAngel protect it?',
      a: 'Matebricks uses trusted global cloud infrastructure paired with multi-layered cryptography. CyAngel signs API calls with HMAC-SHA256 and 180-second replay nonces, while CyAngel Vault encrypts sensitive documents client-side using WebCrypto AES-256-GCM before upload—aligned with Indian Government guidelines and the DPDP Act 2023.',
    },
    {
      q: 'How can I reach the Matebricks India team?',
      a: 'You can email us directly at support@matebricks.com or submit an inquiry through the Contact form on this website. Our team reviews and responds to every message within 24 hours.',
    },
  ]

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx)
  }

  return (
    <section id="faq" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-20">
        {/* Founder & Vision Spotlight Strip */}
        <div className="india-panel rounded-[32px] p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex items-center gap-5">
              <div className="w-20 h-20 rounded-full bg-tricolor-orb flex items-center justify-center text-xl font-bold text-[#090B10] shrink-0 shadow-lg">
                RAR
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#FF9E6D] mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Founder &amp; CEO</span>
                </div>
                <h3 className="text-xl font-semibold text-white">Raza Abbas Rizvi</h3>
                <p className="text-xs font-mono text-zinc-400 mt-0.5">
                  Founded Matebricks · 2024
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <blockquote className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                “Indians deserve fast, trustworthy applications at the lowest possible cost—and
                Indian businesses deserve to invest in research and their teams rather than
                overpriced software subscriptions.”
              </blockquote>
            </div>

            <div className="lg:col-span-3 flex lg:justify-end">
              <Link
                to="/about"
                className="btn-tricolor !py-3 !px-6 !text-xs gap-2"
              >
                <span>Read Founder’s Note</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono uppercase tracking-widest text-zinc-300">
              Common Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Clear, straightforward answers.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Everything you need to know about Matebricks India, our launch roadmap, and privacy.
            </p>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-[#0B0D13] border border-white/10 overflow-hidden transition-colors hover:border-white/20"
                >
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <span className="text-base sm:text-lg font-medium text-white">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-zinc-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm sm:text-base text-zinc-400 leading-relaxed border-t border-white/[0.06] pt-4 animate-fade-in">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Atmospheric Closing CTA Banner */}
        <div className="relative rounded-[32px] overflow-hidden border border-white/12 bg-[#080B12] p-8 sm:p-14 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.9)]">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute inset-0 bg-grid-dark opacity-35" />
            <div
              className="absolute -top-24 -right-20 w-80 h-80 rounded-full blur-[110px] opacity-35"
              style={{ background: 'radial-gradient(circle, rgba(255,103,31,0.55) 0%, transparent 70%)' }}
            />
            <div
              className="absolute -bottom-24 left-1/3 w-80 h-80 rounded-full blur-[110px] opacity-30"
              style={{ background: 'radial-gradient(circle, rgba(4,106,56,0.65) 0%, transparent 70%)' }}
            />
          </div>

          <div className="relative z-10 max-w-2xl space-y-5">
            <h2 className="text-3xl sm:text-[42px] font-semibold tracking-tight text-white leading-[1.14]">
              Software feels{' '}
              <span className="font-serif italic font-normal text-tricolor-glow">lighter</span>{' '}
              for India with Matebricks.
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Built so Indian teams and citizens can run payroll, collaborate, and work privately
              without financial strain or visual chaos.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenContact('Direct Inquiry · Matebricks India')}
                className="btn-tricolor-white gap-2.5"
              >
                <span>Connect with Matebricks Team</span>
                <span className="w-6 h-6 rounded-full bg-tricolor-orb text-[#090B10] inline-flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>

              <Link to="/about" className="btn-tricolor-ghost">
                Read Our Full Story
              </Link>
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-400 pt-1">
              <div className="flex items-center gap-0.5 text-[#FF9E6D]">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span>Privacy-first · Affordable · DPDP Act 2023 Aligned</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
