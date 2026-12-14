import React from 'react'
import Hero from '../components/Hero'
import Products from '../components/Products'
import Manifesto from '../components/Manifesto'
import EconomicCommitment from '../components/EconomicCommitment'
import FAQ from '../components/FAQ'

export default function HomePage({
  activeSuiteTab,
  onChangeSuiteTab,
  onJumpToSuite,
  onSelectProduct,
  onOpenContact,
}) {
  return (
    <main className="relative overflow-hidden">
      {/* Subtle drifting ambient tricolor wisps across page */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="animate-aurora-drift absolute top-[20%] -left-[10%] h-[360px] w-[520px] rounded-full blur-3xl opacity-25"
          style={{
            background:
              'radial-gradient(closest-side, rgba(255,103,31,0.18), rgba(255,103,31,0.03), transparent)',
          }}
        />
        <div
          className="animate-aurora-drift absolute top-[55%] -right-[8%] h-[380px] w-[540px] rounded-full blur-3xl opacity-25"
          style={{
            background:
              'radial-gradient(closest-side, rgba(4,106,56,0.20), rgba(79,123,255,0.05), transparent)',
          }}
        />
      </div>

      <div className="relative z-10">
        <Hero onOpenContact={onOpenContact} onJumpToSuite={onJumpToSuite} />

        <Products
          activeTabId={activeSuiteTab}
          onChangeTab={onChangeSuiteTab}
          onSelectProduct={onSelectProduct}
          onOpenContact={onOpenContact}
        />

        <Manifesto onOpenContact={onOpenContact} />

        <EconomicCommitment onOpenContact={onOpenContact} />

        <FAQ onOpenContact={onOpenContact} />
      </div>
    </main>
  )
}
