import React, { useEffect, useRef } from 'react'
import { ArrowLeft, Shield, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'

export default function PrivacyPolicyPage() {
  const pageRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    const ctx = gsap.context(() => {
      gsap.fromTo(
        pageRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={pageRef} className="pt-32 pb-24 text-white min-h-screen relative">
      <div className="absolute inset-0 bg-grid-dark opacity-25 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 sm:px-8">
        <div className="mb-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors uppercase tracking-wider group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Return to Home</span>
          </Link>
        </div>

        <div className="mb-14 pb-8 border-b border-white/10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-zinc-300 mb-4 uppercase tracking-widest">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>Website Privacy Policy</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white mb-4">
            Privacy Policy
          </h1>

          <p className="text-sm sm:text-base text-zinc-400">
            Effective Date: 2024 – 2026 • Matebricks India Website (DPDP Act 2023 Aligned)
          </p>
        </div>

        <div className="space-y-10 text-zinc-300 text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white tracking-tight flex items-center gap-2">
              <span className="font-mono text-xs text-zinc-500">[01]</span>
              <span>Scope &amp; Commitment</span>
            </h2>
            <p className="text-zinc-400">
              This Privacy Policy explains how Matebricks India ("we", "our", or "us") handles
              information collected through this website. The Matebricks India website is hosted and
              maintained by Matebricks International in accordance with Indian Government guidelines
              and the Digital Personal Data Protection (DPDP) Act, 2023.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white tracking-tight flex items-center gap-2">
              <span className="font-mono text-xs text-zinc-500">[02]</span>
              <span>Information We Collect</span>
            </h2>
            <p className="text-zinc-400">
              We collect only the information you voluntarily provide:
            </p>
            <ul className="space-y-2.5 pl-4 border-l border-white/15 text-zinc-400">
              <li>
                <strong className="text-white">Contact &amp; Inquiry Details:</strong> When you
                submit our Contact form or email{' '}
                <code className="text-zinc-200">support@matebricks.com</code>, we receive your name,
                email, organization, and message.
              </li>
              <li>
                <strong className="text-white">Zero Tracking Cookies:</strong> We do not deploy
                ad-tracking pixels, cross-site behavioral trackers, or third-party data brokers.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white tracking-tight flex items-center gap-2">
              <span className="font-mono text-xs text-zinc-500">[03]</span>
              <span>How We Use Your Information</span>
            </h2>
            <ul className="space-y-2 pl-4 border-l border-white/15 text-zinc-400">
              <li>To respond to inquiries, launch list requests, and enterprise support questions.</li>
              <li>To provide technical assistance regarding Matebricks India applications.</li>
              <li>
                We <strong className="text-white">never sell, rent, or trade</strong> your personal
                information.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white tracking-tight flex items-center gap-2">
              <span className="font-mono text-xs text-zinc-500">[04]</span>
              <span>Hosting &amp; CyAngel Multi-Layer Encryption</span>
            </h2>
            <p className="text-zinc-400">
              Deployed on global edge infrastructure with multi-layer encryption (TLS in transit,
              encryption at rest, and CyAngel WebCrypto AES-256-GCM architecture across core apps),
              aligned with Indian Government guidelines for safeguarding digital information.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white tracking-tight flex items-center gap-2">
              <span className="font-mono text-xs text-zinc-500">[05]</span>
              <span>Your Rights under the DPDP Act, 2023</span>
            </h2>
            <p className="text-zinc-400">
              You have the right to request access to, correction of, or permanent deletion of your
              inquiry records at any time.
            </p>
          </section>

          <section className="india-panel p-8 rounded-3xl space-y-4">
            <h2 className="text-xl font-semibold text-white tracking-tight flex items-center gap-2">
              <Mail className="w-5 h-5 text-emerald-400" />
              <span>Contact for Privacy Inquiries</span>
            </h2>
            <p className="text-zinc-400">
              To exercise your data rights or ask privacy questions, contact our team:
            </p>
            <div className="font-mono text-sm text-white">
              <a
                href="mailto:support@matebricks.com"
                className="underline hover:text-[#FF9E6D] transition-colors"
              >
                support@matebricks.com
              </a>
              <div className="text-xs text-zinc-500 mt-1">
                Matebricks India • Indian Division of Matebricks International
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
