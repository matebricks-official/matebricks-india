import React, { useEffect } from 'react'
import { X, Check, ArrowUpRight, ShieldCheck, PauseCircle } from 'lucide-react'

export default function ProductModal({ product, onClose, onOpenContact }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [onClose])

  if (!product) return null

  const statusText =
    product.status || product.statusBadge || (product.isAvailable ? 'Active in India' : 'Currently Unavailable')

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#0B0D13] border border-white/12 rounded-[28px] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)] p-7 sm:p-10 my-8 overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-start justify-between pb-6 mb-7 border-b border-white/[0.08]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="font-mono text-xs font-semibold text-zinc-500">
                [{product.num}]
              </span>
              <span className="px-3 py-0.5 rounded-full text-xs font-mono uppercase bg-white/[0.05] text-zinc-300 border border-white/10">
                {product.category}
              </span>
              {product.isAvailable ? (
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                  {statusText}
                </span>
              ) : (
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300/90 bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded-full">
                  {statusText}
                </span>
              )}
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              {product.name}
            </h3>
            <p className="text-xs sm:text-sm font-mono text-[#FF9E6D] mt-1">
              {product.tagline}
            </p>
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

        {/* Content Body */}
        <div className="space-y-6 text-sm">
          {!product.isAvailable && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center gap-3 text-amber-200 font-mono text-xs">
              <PauseCircle className="w-4 h-4 shrink-0 text-amber-300" />
              <span>
                Status: {product.name} is currently unavailable ({statusText.toLowerCase()}).
              </span>
            </div>
          )}

          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">
              Overview
            </h4>
            <p className="text-zinc-300 leading-relaxed text-base">{product.description}</p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">
              Key Capabilities
            </h4>
            <div className="space-y-2.5">
              {product.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-zinc-200"
                >
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Guarantee */}
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-zinc-200 font-mono text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="font-semibold uppercase">CyAngel &amp; DPDP 2023 Guarantee</span>
            </div>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Engineered by Matebricks India with zero ad-tracking, multi-layer encryption, and
              strict alignment with Indian Government data protection standards.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs font-mono text-zinc-500">
            {product.isAvailable ? 'Platforms:' : 'Status:'}{' '}
            <span className="text-zinc-300">{product.platforms}</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto btn-tricolor-ghost !py-3 !px-6"
            >
              Close
            </button>
            {product.isAvailable ? (
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onOpenContact(`Inquiry: ${product.name}`)
                }}
                className="w-full sm:w-auto btn-tricolor-white !py-3 !px-7 gap-2"
              >
                <span>{product.actionText || 'Get Started'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="w-full sm:w-auto btn-disabled !py-3 !px-6 !text-xs text-center">
                <span>{statusText}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
