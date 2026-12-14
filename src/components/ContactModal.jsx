import React, { useState, useEffect } from 'react'
import { X, Check, Send } from 'lucide-react'

export default function ContactModal({ initialSubject, isOpen, onClose }) {
  const [subject, setSubject] = useState(initialSubject || 'Matebricks HR India Launch')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [org, setOrg] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#0B0D13] border border-white/12 rounded-[28px] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)] p-7 sm:p-10 my-8 overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-6 mb-7 border-b border-white/[0.08]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#FF9E6D] block mb-1">
              Direct India Channel
            </span>
            <h3 className="text-2xl font-semibold tracking-tight text-white">
              Connect With Matebricks India
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-12 h-12 bg-emerald-500/20 text-emerald-300 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-semibold text-white">Inquiry Received</h4>
            <p className="text-sm text-zinc-400 max-w-sm mx-auto leading-relaxed">
              Thank you, {name || 'friend'}. Our Matebricks India team will review your note on{' '}
              <span className="text-zinc-200">{subject}</span> and respond within 24 hours.
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={onClose}
                className="btn-tricolor !py-3 !px-8"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                Application / Subject
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-white/12 bg-[#06080E] text-white text-sm focus:outline-none focus:border-white/35"
              >
                {initialSubject && (
                  <option value={initialSubject}>{initialSubject}</option>
                )}
                <option value="Matebricks HR India Launch">Matebricks HR (Dec 10, 2026 Launch)</option>
                <option value="Orion AI & Hey Orion">Orion AI &amp; Hey Orion™</option>
                <option value="CyAngel Security & Vault">CyAngel Security &amp; Vault</option>
                <option value="Matebricks People & Connect">People ATS &amp; Connect</option>
                <option value="General Enterprise Access">General Enterprise Inquiry</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Aarav Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/12 bg-[#06080E] text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-white/35"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="aarav@company.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/12 bg-[#06080E] text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-white/35"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                Organization / Company *
              </label>
              <input
                type="text"
                required
                placeholder="Enterprise or Institution"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-white/12 bg-[#06080E] text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-white/35"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                Message / Deployment Scope
              </label>
              <textarea
                rows={3}
                placeholder="Tell us about your team size, requirements, or feedback..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-white/12 bg-[#06080E] text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-white/35"
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-4">
              <span className="text-[11px] font-mono text-zinc-500">
                Or email support@matebricks.com
              </span>
              <button
                type="submit"
                className="btn-tricolor-white !py-3.5 !px-8 text-sm gap-2"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
